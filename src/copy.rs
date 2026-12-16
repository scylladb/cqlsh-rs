//! COPY TO and COPY FROM implementation — exports/imports CSV data.
//!
//! Supports:
//!   `COPY [ks.]table [(col1, col2, ...)] TO 'filename'|STDOUT [WITH options...]`
//!   `COPY [ks.]table [(col1, col2, ...)] FROM 'filename'|STDIN [WITH options...]`

use std::io::Write;
use std::net::IpAddr;
use std::path::PathBuf;
use std::time::{Duration, Instant};

use anyhow::{bail, Context, Result};
use chrono::{DateTime, NaiveDate, NaiveTime, Utc};
use futures::StreamExt;

use crate::driver::types::{CqlValue, TIMESTAMP_FORMAT};
use crate::driver::PreparedId;
use crate::session::CqlSession;

/// Where to write/read the CSV data.
#[derive(Debug, Clone, PartialEq)]
pub enum CopyTarget {
    /// Write to / read from a file at the given path.
    File(PathBuf),
    /// Write to standard output.
    Stdout,
    /// Read from standard input.
    Stdin,
}

/// All options controlling CSV export behavior.
#[derive(Debug, Clone)]
pub struct CopyOptions {
    pub delimiter: char,
    pub quote: char,
    pub escape: char,
    pub header: bool,
    pub null_val: String,
    pub datetime_format: Option<String>,
    pub encoding: String,
    pub float_precision: usize,
    pub double_precision: usize,
    pub decimal_sep: char,
    pub thousands_sep: Option<char>,
    pub bool_style: (String, String),
    pub page_size: usize,
    pub max_output_size: Option<usize>,
    pub report_frequency: Option<usize>,
    pub begin_token: Option<i64>,
    pub end_token: Option<i64>,
}

impl Default for CopyOptions {
    fn default() -> Self {
        Self {
            delimiter: ',',
            quote: '"',
            escape: '\\',
            header: false,
            null_val: String::new(),
            datetime_format: None,
            encoding: "utf-8".to_string(),
            float_precision: 5,
            double_precision: 12,
            decimal_sep: '.',
            thousands_sep: None,
            bool_style: ("True".to_string(), "False".to_string()),
            page_size: 1000,
            max_output_size: None,
            report_frequency: None,
            begin_token: None,
            end_token: None,
        }
    }
}

/// A parsed COPY TO command.
#[derive(Debug, Clone)]
pub struct CopyToCommand {
    pub keyspace: Option<String>,
    pub table: String,
    pub columns: Option<Vec<String>>,
    pub filename: CopyTarget,
    pub options: CopyOptions,
}

/// Parse a `COPY ... TO ...` statement.
///
/// Format: `COPY [ks.]table [(col1, col2)] TO 'filename'|STDOUT [WITH opt=val AND ...]`
pub fn parse_copy_to(input: &str) -> Result<CopyToCommand> {
    let trimmed = input.trim().trim_end_matches(';').trim();

    // Must start with COPY (case-insensitive)
    let upper = trimmed.to_uppercase();
    if !upper.starts_with("COPY ") {
        bail!("not a COPY statement");
    }

    // Find the TO keyword (case-insensitive), but not inside parentheses
    let to_pos =
        find_keyword_outside_parens(trimmed, "TO").context("COPY statement missing TO keyword")?;

    let before_to = trimmed[4..to_pos].trim(); // skip "COPY"
    let after_to = trimmed[to_pos + 2..].trim(); // skip "TO"

    // Parse table spec (before TO): [ks.]table [(col1, col2)]
    let (keyspace, table, columns) = parse_table_spec(before_to)?;

    // Parse target and options (after TO): 'filename'|STDOUT [WITH ...]
    let (filename, options_str) = parse_target_and_options(after_to)?;

    let options = if let Some(opts) = options_str {
        parse_options(&opts)?
    } else {
        CopyOptions::default()
    };
    // The csv crate writer works on bytes; Python allows any 1-char string.
    if ![options.delimiter, options.quote, options.escape]
        .iter()
        .all(char::is_ascii)
    {
        bail!("COPY TO supports only ASCII DELIMITER, QUOTE and ESCAPE characters");
    }

    Ok(CopyToCommand {
        keyspace,
        table,
        columns,
        filename,
        options,
    })
}

/// Execute a COPY TO command, writing results as CSV.
pub async fn execute_copy_to(
    session: &CqlSession,
    cmd: &CopyToCommand,
    current_keyspace: Option<&str>,
) -> Result<()> {
    // Build SELECT query
    let col_spec = match &cmd.columns {
        Some(cols) => cols
            .iter()
            .map(|c| quote_identifier(c))
            .collect::<Vec<_>>()
            .join(", "),
        None => "*".to_string(),
    };

    let keyspace = cmd.keyspace.as_deref().or(current_keyspace);
    let table_spec = qualified_table(keyspace, &cmd.table);

    let mut query = format!("SELECT {} FROM {}", col_spec, table_spec);

    // BEGINTOKEN/ENDTOKEN: export only token(pk) in (begin, end], as Python cqlsh.
    let (begin, end) = (cmd.options.begin_token, cmd.options.end_token);
    if begin.is_some() || end.is_some() {
        if let (Some(b), Some(e)) = (begin, end) {
            if b > e {
                bail!("Begin token {b} must be smaller than end token {e}");
            }
        }
        let ks = keyspace.context("no keyspace specified and no current keyspace set")?;
        let pk_result = session
            .execute_query(&format!(
                "SELECT column_name, kind, position FROM system_schema.columns \
                 WHERE keyspace_name = '{}' AND table_name = '{}'",
                ks.replace('\'', "''"),
                cmd.table.replace('\'', "''")
            ))
            .await?;
        let mut pk: Vec<(i32, String)> = pk_result
            .rows
            .iter()
            .filter_map(|r| match r.values.as_slice() {
                [CqlValue::Text(n), CqlValue::Text(k), CqlValue::Int(p)]
                    if k == "partition_key" =>
                {
                    Some((*p, quote_identifier(n)))
                }
                _ => None,
            })
            .collect();
        if pk.is_empty() {
            bail!("could not determine partition key for table '{table_spec}'");
        }
        pk.sort();
        let token = format!(
            "token({})",
            pk.into_iter()
                .map(|(_, n)| n)
                .collect::<Vec<_>>()
                .join(", ")
        );
        let mut conds = Vec::new();
        if let Some(b) = begin {
            conds.push(format!("{token} > {b}"));
        }
        if let Some(e) = end {
            conds.push(format!("{token} <= {e}"));
        }
        query = format!("{query} WHERE {}", conds.join(" AND "));
    }

    let result = session.execute_query(&query).await?;

    // Set up CSV writer
    let mut row_count: usize = 0;

    match &cmd.filename {
        CopyTarget::File(path) => {
            let file = std::fs::File::create(path)
                .with_context(|| format!("failed to create file: {}", path.display()))?;
            let buf = std::io::BufWriter::new(file);
            let mut wtr = build_csv_writer(&cmd.options, buf);

            if cmd.options.header {
                let headers: Vec<String> = result.columns.iter().map(|c| c.name.clone()).collect();
                write_csv_record(&mut wtr, &headers, &cmd.options)?;
            }

            for row in &result.rows {
                if let Some(max) = cmd.options.max_output_size {
                    if row_count >= max {
                        break;
                    }
                }
                let fields: Vec<String> = row
                    .values
                    .iter()
                    .map(|v| format_value_for_csv(v, &cmd.options))
                    .collect();
                write_csv_record(&mut wtr, &fields, &cmd.options)?;
                row_count += 1;

                if let Some(freq) = cmd.options.report_frequency {
                    if freq > 0 && row_count.is_multiple_of(freq) {
                        eprintln!("Processed {} rows...", row_count);
                    }
                }
            }

            wtr.flush()?;
            println!("{} rows exported to '{}'.", row_count, path.display());
        }
        CopyTarget::Stdout => {
            let stdout = std::io::stdout();
            let handle = stdout.lock();
            let mut wtr = build_csv_writer(&cmd.options, handle);

            if cmd.options.header {
                let headers: Vec<String> = result.columns.iter().map(|c| c.name.clone()).collect();
                write_csv_record(&mut wtr, &headers, &cmd.options)?;
            }

            for row in &result.rows {
                if let Some(max) = cmd.options.max_output_size {
                    if row_count >= max {
                        break;
                    }
                }
                let fields: Vec<String> = row
                    .values
                    .iter()
                    .map(|v| format_value_for_csv(v, &cmd.options))
                    .collect();
                write_csv_record(&mut wtr, &fields, &cmd.options)?;
                row_count += 1;

                if let Some(freq) = cmd.options.report_frequency {
                    if freq > 0 && row_count.is_multiple_of(freq) {
                        eprintln!("Processed {} rows...", row_count);
                    }
                }
            }

            wtr.flush()?;
            eprintln!("{} rows exported to STDOUT.", row_count);
        }
        CopyTarget::Stdin => {
            bail!("COPY TO cannot write to STDIN");
        }
    }

    Ok(())
}

/// Format a single CQL value for CSV output according to the given options.
pub fn format_value_for_csv(value: &CqlValue, options: &CopyOptions) -> String {
    match value {
        CqlValue::Null | CqlValue::Unset => options.null_val.clone(),
        CqlValue::Text(s) | CqlValue::Ascii(s) => s.clone(),
        CqlValue::Boolean(b) => {
            if *b {
                options.bool_style.0.clone()
            } else {
                options.bool_style.1.clone()
            }
        }
        CqlValue::Int(v) => v.to_string(),
        CqlValue::BigInt(v) => v.to_string(),
        CqlValue::SmallInt(v) => v.to_string(),
        CqlValue::TinyInt(v) => v.to_string(),
        CqlValue::Counter(v) => v.to_string(),
        CqlValue::Varint(v) => v.to_string(),
        CqlValue::Float(v) => format_float(*v as f64, options.float_precision, options),
        CqlValue::Double(v) => format_float(*v, options.double_precision, options),
        CqlValue::Decimal(v) => {
            let s = v.to_string();
            if options.decimal_sep != '.' {
                s.replace('.', &options.decimal_sep.to_string())
            } else {
                s
            }
        }
        CqlValue::Timestamp(millis) => format_timestamp(*millis, options),
        CqlValue::Uuid(u) | CqlValue::TimeUuid(u) => u.to_string(),
        CqlValue::Blob(bytes) => {
            let mut s = String::with_capacity(2 + bytes.len() * 2);
            s.push_str("0x");
            for b in bytes {
                s.push_str(&format!("{b:02x}"));
            }
            s
        }
        CqlValue::Date(d) => d.to_string(),
        CqlValue::Time(t) => t.to_string(),
        CqlValue::Duration {
            months,
            days,
            nanoseconds,
        } => format!("{months}mo{days}d{nanoseconds}ns"),
        CqlValue::Inet(addr) => addr.to_string(),
        // Collection types: CQL literal format; everything nested gets
        // FLOATPRECISION, doubles included, and DECIMALSEP, as in Python cqlsh.
        CqlValue::List(_)
        | CqlValue::Set(_)
        | CqlValue::Map(_)
        | CqlValue::Tuple(_)
        | CqlValue::UserDefinedType { .. } => {
            crate::driver::types::format_nested(value, options.float_precision, options.decimal_sep)
        }
    }
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

/// Build a csv::Writer with the configured options.
fn build_csv_writer<W: Write>(options: &CopyOptions, writer: W) -> csv::Writer<W> {
    csv::WriterBuilder::new()
        .delimiter(options.delimiter as u8)
        .quote(options.quote as u8)
        .escape(options.escape as u8)
        .double_quote(false)
        .from_writer(writer)
}

/// Write one CSV record, escaping the escape character like Python's
/// `csv.writer(doublequote=False, escapechar=...)`. The csv crate only
/// escapes the quote character, so `ends with \` would end up as `"ends with \"`.
fn write_csv_record<W: Write>(
    wtr: &mut csv::Writer<W>,
    fields: &[String],
    options: &CopyOptions,
) -> csv::Result<()> {
    if options.escape == options.quote {
        return wtr.write_record(fields);
    }
    let esc = options.escape.to_string();
    let doubled = esc.repeat(2);
    wtr.write_record(fields.iter().map(|f| f.replace(&esc, &doubled)))
}

/// Read one CSV record the way Python's `csv.reader` does with cqlsh's
/// dialect: ESCAPE applies in unquoted fields too (`a\,b` -> `a,b`), which the
/// csv crate only honors inside quotes. ESCAPE == QUOTE means `doublequote`.
/// Blank lines are skipped. Returns `None` at EOF.
fn read_csv_record<R: std::io::BufRead>(
    r: &mut R,
    delim: char,
    quote: char,
    escape: char,
) -> std::io::Result<Option<Vec<String>>> {
    let esc = (escape != quote).then_some(escape);
    let mut line = String::new();
    loop {
        line.clear();
        if read_line_any_eol(r, &mut line)? == 0 {
            return Ok(None);
        }
        if !line.trim_end_matches(['\r', '\n']).is_empty() {
            break;
        }
    }
    let (mut fields, mut field) = (Vec::new(), String::new());
    // `start`: nothing read for this field yet. `closed`: a quoted part just ended.
    let (mut start, mut quoted, mut escaped, mut closed) = (true, false, false, false);
    loop {
        let mut continued = false;
        for c in line.chars() {
            if escaped {
                field.push(c);
                escaped = false;
                continued = c == '\n' || c == '\r';
            } else if quoted {
                if Some(c) == esc {
                    escaped = true;
                } else if c == quote {
                    quoted = false;
                    closed = true;
                } else {
                    field.push(c);
                }
            } else if c == '\n' || c == '\r' {
                fields.push(field);
                return Ok(Some(fields));
            } else if c == delim {
                fields.push(std::mem::take(&mut field));
                (start, closed) = (true, false);
            } else {
                if Some(c) == esc {
                    escaped = true;
                } else if c == quote && (start || (closed && esc.is_none())) {
                    // a field-opening quote, or `""` (doublequote) = literal quote
                    if !start {
                        field.push(c);
                    }
                    quoted = true;
                } else {
                    field.push(c);
                }
                (start, closed) = (false, false);
            }
        }
        // The record continues on the next line inside quotes or after ESCAPE.
        line.clear();
        if !(quoted || escaped || continued) || read_line_any_eol(r, &mut line)? == 0 {
            if escaped {
                field.push('\n'); // Python reads ESCAPE at EOF as an escaped newline
            }
            fields.push(field);
            return Ok(Some(fields));
        }
    }
}

/// Like `BufRead::read_line`, but a lone `\r` also ends the line, as with
/// Python's `newline=''`. `\r\n` stays one line ending.
fn read_line_any_eol<R: std::io::BufRead>(r: &mut R, line: &mut String) -> std::io::Result<usize> {
    let mut buf = Vec::new();
    loop {
        let avail = r.fill_buf()?;
        let Some(i) = avail.iter().position(|&b| b == b'\n' || b == b'\r') else {
            if avail.is_empty() {
                break;
            }
            let n = avail.len();
            buf.extend_from_slice(avail);
            r.consume(n);
            continue;
        };
        let cr = avail[i] == b'\r';
        buf.extend_from_slice(&avail[..=i]);
        r.consume(i + 1);
        if cr && r.fill_buf()?.first() == Some(&b'\n') {
            buf.push(b'\n');
            r.consume(1);
        }
        break;
    }
    let s = String::from_utf8(buf)
        .map_err(|e| std::io::Error::new(std::io::ErrorKind::InvalidData, e))?;
    line.push_str(&s);
    Ok(s.len())
}

/// Format a floating-point number like Python cqlsh's COPY TO: `precision`
/// significant digits (see `format_float_py`), then the decimal separator.
fn format_float(v: f64, precision: usize, options: &CopyOptions) -> String {
    let s = crate::driver::types::format_float_py(v, precision);
    if options.decimal_sep != '.' {
        s.replace('.', &options.decimal_sep.to_string())
    } else {
        s
    }
}

/// Format a timestamp (millis since epoch) using the configured format.
fn format_timestamp(millis: i64, options: &CopyOptions) -> String {
    match DateTime::from_timestamp_millis(millis) {
        Some(dt) => {
            let utc: DateTime<Utc> = dt;
            match &options.datetime_format {
                Some(fmt) => utc.format(fmt).to_string(),
                None => utc.format(TIMESTAMP_FORMAT).to_string(),
            }
        }
        None => format!("<invalid timestamp: {millis}>"),
    }
}

/// Find a keyword in the string that is not inside parentheses.
/// Returns the byte offset of the keyword start.
fn find_keyword_outside_parens(s: &str, keyword: &str) -> Option<usize> {
    let upper = s.to_uppercase();
    let kw_upper = keyword.to_uppercase();
    let kw_len = kw_upper.len();
    let mut depth: i32 = 0;
    let mut in_quote = false;
    let mut quote_char: char = '\'';
    let bytes = s.as_bytes();

    for (i, ch) in s.char_indices() {
        if in_quote {
            if ch == quote_char {
                in_quote = false;
            }
            continue;
        }
        match ch {
            '\'' | '"' => {
                in_quote = true;
                quote_char = ch;
            }
            '(' => depth += 1,
            ')' => depth -= 1,
            _ => {}
        }
        if depth == 0 && !in_quote {
            // Check if keyword matches at this position, surrounded by word boundaries
            if i + kw_len <= upper.len() && upper[i..i + kw_len] == *kw_upper {
                // Check word boundaries
                let before_ok =
                    i == 0 || !(bytes[i - 1].is_ascii_alphanumeric() || bytes[i - 1] == b'_');
                let after_ok = i + kw_len >= s.len()
                    || !(bytes[i + kw_len].is_ascii_alphanumeric() || bytes[i + kw_len] == b'_');
                if before_ok && after_ok {
                    return Some(i);
                }
            }
        }
    }
    None
}

/// Parse the table spec: `[ks.]table [(col1, col2, ...)]`.
///
/// Like Python cqlsh's `do_copy`, names are resolved here to their stored
/// form (`"Foo"` → `Foo`, `Foo` → `foo`) and quoted again when building CQL.
fn parse_table_spec(spec: &str) -> Result<(Option<String>, String, Option<Vec<String>>)> {
    let spec = spec.trim();

    // Split off column list if present
    let (table_part, columns) = match split_outside_quotes(spec, '(').as_slice() {
        [table_part] => (*table_part, None),
        [table_part, ..] => {
            let cols_str = spec[table_part.len() + 1..]
                .trim_end()
                .strip_suffix(')')
                .context("unmatched parenthesis in column list")?;
            let cols = split_outside_quotes(cols_str, ',')
                .into_iter()
                .filter(|c| !c.trim().is_empty())
                .map(|c| resolve_identifier(c, "column"))
                .collect::<Result<Vec<_>>>()?;
            (*table_part, Some(cols))
        }
        [] => unreachable!("split always yields at least one part"),
    };

    // Split keyspace.table
    let (keyspace, table) = match split_outside_quotes(table_part, '.').as_slice() {
        [table] => (None, resolve_identifier(table, "table")?),
        [ks, table] => (
            Some(resolve_identifier(ks, "keyspace")?),
            resolve_identifier(table, "table")?,
        ),
        _ => bail!(
            "invalid table name in COPY statement: {}",
            table_part.trim()
        ),
    };

    Ok((keyspace, table, columns))
}

/// Split `s` on `sep`, ignoring separators inside double-quoted identifiers.
/// A doubled `""` toggles the quote state twice, so it needs no special case.
fn split_outside_quotes(s: &str, sep: char) -> Vec<&str> {
    let mut parts = Vec::new();
    let mut in_quotes = false;
    let mut start = 0;
    for (i, c) in s.char_indices() {
        match c {
            '"' => in_quotes = !in_quotes,
            c if c == sep && !in_quotes => {
                parts.push(&s[start..i]);
                start = i + c.len_utf8();
            }
            _ => {}
        }
    }
    parts.push(&s[start..]);
    parts
}

/// Resolve one identifier from a COPY statement, rejecting empty names and
/// unterminated quotes (`COPY " TO ...`).
fn resolve_identifier(raw: &str, what: &str) -> Result<String> {
    let raw = raw.trim();
    if raw.is_empty() {
        bail!("missing {what} name in COPY statement");
    }
    if raw.starts_with('"') && (raw.len() < 2 || !raw.ends_with('"')) {
        bail!("unterminated quoted {what} name in COPY statement: {raw}");
    }
    Ok(dequote_identifier(raw))
}

/// Parse the target and WITH options after the TO keyword.
/// Returns `(CopyTarget, Option<options_string>)`.
fn parse_target_and_options(after_to: &str) -> Result<(CopyTarget, Option<String>)> {
    let after_to = after_to.trim();

    // Find WITH keyword (case-insensitive) outside of quotes
    let with_pos = find_keyword_outside_parens(after_to, "WITH");

    let (target_str, options_str) = match with_pos {
        Some(pos) => {
            let target = after_to[..pos].trim();
            let opts = after_to[pos + 4..].trim(); // skip "WITH"
            (target, Some(opts.to_string()))
        }
        None => (after_to, None),
    };

    let target_str = target_str.trim();

    let target = if target_str.eq_ignore_ascii_case("STDOUT") {
        CopyTarget::Stdout
    } else {
        // Strip surrounding quotes (single quotes)
        let path_str = if (target_str.starts_with('\'') && target_str.ends_with('\''))
            || (target_str.starts_with('"') && target_str.ends_with('"'))
        {
            &target_str[1..target_str.len() - 1]
        } else {
            target_str
        };
        CopyTarget::File(PathBuf::from(path_str))
    };

    Ok((target, options_str))
}

/// Parse `opt1=val1 AND opt2=val2 ...` pairs into `CopyOptions`.
fn parse_options(options_str: &str) -> Result<CopyOptions> {
    let mut opts = CopyOptions::default();

    // Split on AND (case-insensitive)
    let parts = split_on_and(options_str);

    for part in parts {
        let part = part.trim();
        if part.is_empty() {
            continue;
        }

        let eq_pos = part
            .find('=')
            .with_context(|| format!("invalid option (missing '='): {part}"))?;
        let key = part[..eq_pos].trim().to_uppercase();
        let val = unquote(part[eq_pos + 1..].trim());

        match key.as_str() {
            "DELIMITER" => {
                opts.delimiter = val
                    .chars()
                    .next()
                    .context("DELIMITER must be a single character")?;
            }
            "QUOTE" => {
                opts.quote = val
                    .chars()
                    .next()
                    .context("QUOTE must be a single character")?;
            }
            "ESCAPE" => {
                opts.escape = val
                    .chars()
                    .next()
                    .context("ESCAPE must be a single character")?;
            }
            "HEADER" => {
                opts.header = parse_bool_option(&val)?;
            }
            "NULL" | "NULLVAL" => {
                opts.null_val = val;
            }
            "DATETIMEFORMAT" => {
                opts.datetime_format = if val.is_empty() { None } else { Some(val) };
            }
            "ENCODING" => {
                opts.encoding = val;
            }
            "FLOATPRECISION" => {
                opts.float_precision = val.parse().context("FLOATPRECISION must be an integer")?;
            }
            "DOUBLEPRECISION" => {
                opts.double_precision =
                    val.parse().context("DOUBLEPRECISION must be an integer")?;
            }
            "DECIMALSEP" => {
                opts.decimal_sep = val
                    .chars()
                    .next()
                    .context("DECIMALSEP must be a single character")?;
            }
            "THOUSANDSSEP" => {
                opts.thousands_sep = val.chars().next();
            }
            "BOOLSTYLE" => {
                // Format: "True:False"
                let parts: Vec<&str> = val.splitn(2, ':').collect();
                if parts.len() == 2 {
                    opts.bool_style = (parts[0].to_string(), parts[1].to_string());
                } else {
                    bail!("BOOLSTYLE must be in format 'TrueVal:FalseVal'");
                }
            }
            "PAGESIZE" => {
                opts.page_size = val.parse().context("PAGESIZE must be an integer")?;
            }
            "MAXOUTPUTSIZE" => {
                let n: usize = val.parse().context("MAXOUTPUTSIZE must be an integer")?;
                opts.max_output_size = Some(n);
            }
            "REPORTFREQUENCY" => {
                let n: usize = val.parse().context("REPORTFREQUENCY must be an integer")?;
                opts.report_frequency = if n == 0 { None } else { Some(n) };
            }
            "BEGINTOKEN" | "ENDTOKEN" => {
                let token = if val.is_empty() {
                    None
                } else {
                    Some(
                        val.parse()
                            .with_context(|| format!("{key} must be an integer"))?,
                    )
                };
                if key == "BEGINTOKEN" {
                    opts.begin_token = token;
                } else {
                    opts.end_token = token;
                }
            }
            // Accepted for compatibility with Python cqlsh, where they tune its
            // multi-process exporter and write its rate statistics file. A
            // single export query has nothing for them to change.
            "MAXATTEMPTS" | "NUMPROCESSES" | "MAXREQUESTS" | "PAGETIMEOUT" | "RATEFILE" => {}
            other => {
                bail!("unknown COPY option: {other}");
            }
        }
    }

    Ok(opts)
}

/// Split a string on `AND` keywords (case-insensitive), not inside quotes.
fn split_on_and(s: &str) -> Vec<String> {
    let mut parts = Vec::new();
    let mut current = String::new();
    let upper = s.to_uppercase();
    let chars: Vec<char> = s.chars().collect();
    let upper_chars: Vec<char> = upper.chars().collect();
    let len = chars.len();
    let mut i = 0;
    let mut in_quote = false;
    let mut quote_char = '\'';

    while i < len {
        if in_quote {
            if chars[i] == quote_char {
                in_quote = false;
            }
            current.push(chars[i]);
            i += 1;
            continue;
        }

        if chars[i] == '\'' || chars[i] == '"' {
            in_quote = true;
            quote_char = chars[i];
            current.push(chars[i]);
            i += 1;
            continue;
        }

        // Check for " AND " pattern
        if i + 5 <= len
            && (i == 0 || chars[i].is_whitespace())
            && upper_chars[i..].iter().collect::<String>().starts_with(
                if chars[i].is_whitespace() {
                    " AND "
                } else {
                    "AND "
                },
            )
        {
            // More precise check
            let remaining: String = upper_chars[i..].iter().collect();
            if remaining.starts_with(" AND ") {
                parts.push(current.clone());
                current.clear();
                i += 5; // skip " AND "
                continue;
            }
        }

        current.push(chars[i]);
        i += 1;
    }

    if !current.is_empty() {
        parts.push(current);
    }

    parts
}

/// Remove surrounding single or double quotes from a value.
fn unquote(s: &str) -> String {
    let s = s.trim();
    if s.len() >= 2
        && ((s.starts_with('\'') && s.ends_with('\'')) || (s.starts_with('"') && s.ends_with('"')))
    {
        return s[1..s.len() - 1].to_string();
    }
    s.to_string()
}

/// Parse a boolean option value (true/false, yes/no, 1/0).
fn parse_bool_option(val: &str) -> Result<bool> {
    match val.to_lowercase().as_str() {
        "true" | "yes" | "1" => Ok(true),
        "false" | "no" | "0" => Ok(false),
        _ => bail!("invalid boolean value: {val}"),
    }
}

// ===========================================================================
// COPY FROM implementation — imports CSV data into a table.
// ===========================================================================

/// Options specific to COPY FROM (CSV import).
#[derive(Debug, Clone)]
pub struct CopyFromOptions {
    // Shared format options
    pub delimiter: char,
    pub quote: char,
    pub escape: char,
    pub header: bool,
    pub null_val: String,
    pub datetime_format: Option<String>,
    pub encoding: String,
    // COPY FROM specific
    pub chunk_size: usize,
    pub max_batch_size: usize,
    pub min_batch_size: usize,
    pub prepared_statements: bool,
    pub ttl: Option<u64>,
    pub max_attempts: usize,
    pub max_parse_errors: Option<usize>,
    pub max_insert_errors: Option<usize>,
    pub err_file: Option<PathBuf>,
    pub report_frequency: Option<usize>,
    pub ingest_rate: Option<usize>,
    pub num_processes: usize,
    /// Columns present in the CSV but not imported (`SKIPCOLS`).
    pub skip_cols: Vec<String>,
}

impl Default for CopyFromOptions {
    fn default() -> Self {
        Self {
            delimiter: ',',
            quote: '"',
            escape: '\\',
            header: false,
            null_val: String::new(),
            datetime_format: None,
            encoding: "utf-8".to_string(),
            chunk_size: 5000,
            max_batch_size: 20,
            min_batch_size: 2,
            prepared_statements: true,
            ttl: None,
            max_attempts: 5,
            max_parse_errors: None,
            max_insert_errors: None,
            err_file: None,
            report_frequency: None,
            ingest_rate: None,
            num_processes: 1,
            skip_cols: Vec::new(),
        }
    }
}

/// A parsed COPY FROM command.
#[derive(Debug, Clone)]
pub struct CopyFromCommand {
    pub keyspace: Option<String>,
    pub table: String,
    pub columns: Option<Vec<String>>,
    pub source: CopyTarget,
    pub options: CopyFromOptions,
}

/// Parse a `COPY ... FROM ...` statement.
///
/// Format: `COPY [ks.]table [(col1, col2)] FROM 'filename'|STDIN [WITH opt=val AND ...]`
pub fn parse_copy_from(input: &str) -> Result<CopyFromCommand> {
    let trimmed = input.trim().trim_end_matches(';').trim();

    let upper = trimmed.to_uppercase();
    if !upper.starts_with("COPY ") {
        bail!("not a COPY statement");
    }

    // Find the FROM keyword (case-insensitive), but not inside parentheses
    let from_pos = find_keyword_outside_parens(trimmed, "FROM")
        .context("COPY statement missing FROM keyword")?;

    let before_from = trimmed[4..from_pos].trim(); // skip "COPY"
    let after_from = trimmed[from_pos + 4..].trim(); // skip "FROM"

    // Parse table spec (before FROM): [ks.]table [(col1, col2)]
    let (keyspace, table, columns) = parse_table_spec(before_from)?;

    // Parse source and options (after FROM): 'filename'|STDIN [WITH ...]
    let (source, options_str) = parse_source_and_options(after_from)?;

    let options = if let Some(opts) = options_str {
        parse_copy_from_options(&opts)?
    } else {
        CopyFromOptions::default()
    };

    Ok(CopyFromCommand {
        keyspace,
        table,
        columns,
        source,
        options,
    })
}

/// Parse the source and WITH options after the FROM keyword.
/// Returns `(CopyTarget, Option<options_string>)`.
fn parse_source_and_options(after_from: &str) -> Result<(CopyTarget, Option<String>)> {
    let after_from = after_from.trim();

    let with_pos = find_keyword_outside_parens(after_from, "WITH");

    let (source_str, options_str) = match with_pos {
        Some(pos) => {
            let source = after_from[..pos].trim();
            let opts = after_from[pos + 4..].trim();
            (source, Some(opts.to_string()))
        }
        None => (after_from, None),
    };

    let source_str = source_str.trim();

    let source = if source_str.eq_ignore_ascii_case("STDIN") {
        CopyTarget::Stdin
    } else {
        let path_str = if (source_str.starts_with('\'') && source_str.ends_with('\''))
            || (source_str.starts_with('"') && source_str.ends_with('"'))
        {
            &source_str[1..source_str.len() - 1]
        } else {
            source_str
        };
        CopyTarget::File(PathBuf::from(path_str))
    };

    Ok((source, options_str))
}

/// Parse `opt1=val1 AND opt2=val2 ...` pairs into `CopyFromOptions`.
fn parse_copy_from_options(options_str: &str) -> Result<CopyFromOptions> {
    let mut opts = CopyFromOptions::default();

    let parts = split_on_and(options_str);

    for part in parts {
        let part = part.trim();
        if part.is_empty() {
            continue;
        }

        let eq_pos = part
            .find('=')
            .with_context(|| format!("invalid option (missing '='): {part}"))?;
        let key = part[..eq_pos].trim().to_uppercase();
        let val = unquote(part[eq_pos + 1..].trim());

        match key.as_str() {
            "DELIMITER" => {
                opts.delimiter = val
                    .chars()
                    .next()
                    .context("DELIMITER must be a single character")?;
            }
            "QUOTE" => {
                opts.quote = val
                    .chars()
                    .next()
                    .context("QUOTE must be a single character")?;
            }
            "ESCAPE" => {
                opts.escape = val
                    .chars()
                    .next()
                    .context("ESCAPE must be a single character")?;
            }
            "HEADER" => {
                opts.header = parse_bool_option(&val)?;
            }
            "NULL" | "NULLVAL" => {
                opts.null_val = val;
            }
            "DATETIMEFORMAT" => {
                opts.datetime_format = if val.is_empty() { None } else { Some(val) };
            }
            "ENCODING" => {
                opts.encoding = val;
            }
            "CHUNKSIZE" => {
                opts.chunk_size = val.parse().context("CHUNKSIZE must be an integer")?;
            }
            "MAXBATCHSIZE" => {
                opts.max_batch_size = val.parse().context("MAXBATCHSIZE must be an integer")?;
            }
            "MINBATCHSIZE" => {
                opts.min_batch_size = val.parse().context("MINBATCHSIZE must be an integer")?;
            }
            "PREPAREDSTATEMENTS" => {
                opts.prepared_statements = parse_bool_option(&val)?;
            }
            "TTL" => {
                let n: u64 = val.parse().context("TTL must be a positive integer")?;
                opts.ttl = Some(n);
            }
            // Python cqlsh writes import rate statistics here; accepted, no effect.
            "RATEFILE" => {}
            "MAXATTEMPTS" => {
                opts.max_attempts = val.parse().context("MAXATTEMPTS must be an integer")?;
            }
            "MAXPARSEERRORS" => {
                if val == "-1" {
                    opts.max_parse_errors = None;
                } else {
                    let n: usize = val.parse().context("MAXPARSEERRORS must be an integer")?;
                    opts.max_parse_errors = Some(n);
                }
            }
            "MAXINSERTERRORS" => {
                if val == "-1" {
                    opts.max_insert_errors = None;
                } else {
                    let n: usize = val.parse().context("MAXINSERTERRORS must be an integer")?;
                    opts.max_insert_errors = Some(n);
                }
            }
            "ERRFILE" | "ERRORSFILE" => {
                opts.err_file = if val.is_empty() {
                    None
                } else {
                    Some(PathBuf::from(val))
                };
            }
            "REPORTFREQUENCY" => {
                let n: usize = val.parse().context("REPORTFREQUENCY must be an integer")?;
                opts.report_frequency = if n == 0 { None } else { Some(n) };
            }
            "INGESTRATE" => {
                if val == "-1" || val == "0" {
                    opts.ingest_rate = None;
                } else {
                    let n: usize = val.parse().context("INGESTRATE must be an integer")?;
                    opts.ingest_rate = Some(n);
                }
            }
            "NUMPROCESSES" => {
                let n: usize = val.parse().context("NUMPROCESSES must be an integer")?;
                opts.num_processes = n.max(1);
            }
            "SKIPCOLS" => {
                opts.skip_cols = val
                    .split(',')
                    .map(|c| c.trim().to_string())
                    .filter(|c| !c.is_empty())
                    .collect();
            }
            other => {
                bail!("unknown COPY FROM option: {other}");
            }
        }
    }

    Ok(opts)
}

// ---------------------------------------------------------------------------
// Type-aware CSV ↔ CQL conversion
// ---------------------------------------------------------------------------

/// A CQL type as `system_schema` writes it, e.g. `frozen<map<text, list<int>>>`:
/// a name and its type arguments. A vector's dimension is its second argument.
#[derive(Debug, Clone, PartialEq)]
pub struct CqlType {
    /// Lowercase for unquoted names; a quoted UDT name keeps its quotes.
    name: String,
    args: Vec<CqlType>,
}

impl CqlType {
    pub fn parse(s: &str) -> CqlType {
        let s = s.trim();
        let name = |n: &str| match n.starts_with('"') {
            true => n.to_string(),
            false => n.to_lowercase(),
        };
        match s.find('<') {
            Some(i) if s.ends_with('>') => CqlType {
                name: name(s[..i].trim()),
                args: split_top_level(&s[i + 1..s.len() - 1], ',', "<", ">")
                    .into_iter()
                    .map(CqlType::parse)
                    .collect(),
            },
            _ => CqlType {
                name: name(s),
                args: Vec::new(),
            },
        }
    }
}

/// The user-defined types of the keyspace COPY FROM imports into: type name →
/// fields with their types, from `system_schema.types`.
#[derive(Debug, Default)]
pub struct UdtDefs {
    keyspace: String,
    types: std::collections::HashMap<String, Vec<(String, CqlType)>>,
}

const OPEN: &str = "[{(";
const CLOSE: &str = "]})";

/// Byte offsets of `sep` in `s` outside single quotes and brackets.
fn top_level(s: &str, sep: char, open: &str, close: &str) -> Vec<usize> {
    let (mut level, mut quoted, mut found) = (0i32, false, Vec::new());
    for (i, c) in s.char_indices() {
        if c == '\'' {
            quoted = !quoted;
        } else if quoted {
        } else if open.contains(c) {
            level += 1;
        } else if close.contains(c) {
            level -= 1;
        } else if c == sep && level == 0 {
            found.push(i);
        }
    }
    found
}

fn split_top_level<'a>(s: &'a str, sep: char, open: &str, close: &str) -> Vec<&'a str> {
    let mut parts = Vec::new();
    let mut start = 0;
    for i in top_level(s, sep, open, close) {
        parts.push(&s[start..i]);
        start = i + sep.len_utf8();
    }
    parts.push(&s[start..]);
    parts
}

/// The trimmed elements of a collection, tuple or UDT field: `[a, b]`,
/// `{a, b}` or `(a, b)`. Like Python cqlsh, any matching bracket pair is accepted.
fn composite_items(field: &str) -> Result<Vec<&str>> {
    let f = field.trim();
    let inner = match (f.chars().next(), f.chars().last()) {
        (Some('['), Some(']')) | (Some('{'), Some('}')) | (Some('('), Some(')')) if f.len() > 1 => {
            &f[1..f.len() - 1]
        }
        _ => bail!("invalid composite value, expected matching brackets: {field:?}"),
    };
    if inner.trim().is_empty() {
        return Ok(Vec::new());
    }
    Ok(split_top_level(inner, ',', OPEN, CLOSE)
        .into_iter()
        .map(str::trim)
        .collect())
}

/// Convert one element of a composite value. Text, timestamps and other
/// scalars may be quoted (`'it''s'`, as Python cqlsh writes them) or bare
/// (`2005-07-14 12:30:00.000000+0000`, as cqlsh-rs COPY TO writes them).
fn element(item: &str, typ: &CqlType, udts: &UdtDefs) -> Result<CqlValue> {
    match item.strip_prefix('\'').and_then(|s| s.strip_suffix('\'')) {
        Some(inner) => convert_field(&inner.replace("''", "'"), typ, udts),
        None => convert_field(item, typ, udts),
    }
}

/// A tuple or UDT element, which may be `null`.
fn nullable_element(item: &str, typ: &CqlType, udts: &UdtDefs) -> Result<Option<CqlValue>> {
    match item.eq_ignore_ascii_case("null") {
        true => Ok(None),
        false => element(item, typ, udts).map(Some),
    }
}

fn map_entry(
    item: &str,
    key: &CqlType,
    value: &CqlType,
    udts: &UdtDefs,
) -> Result<(CqlValue, CqlValue)> {
    // A bare timestamp or inet key holds colons itself, so take the first
    // top-level colon that splits the entry into a valid key and value.
    let mut err = None;
    for i in top_level(item, ':', OPEN, CLOSE) {
        let entry = element(item[..i].trim(), key, udts)
            .and_then(|k| Ok((k, element(item[i + 1..].trim(), value, udts)?)));
        match entry {
            Ok(kv) => return Ok(kv),
            Err(e) => err = Some(e),
        }
    }
    Err(err.unwrap_or_else(|| anyhow::anyhow!("invalid map entry, expected key: value: {item:?}")))
}

fn udt_value(
    field: &str,
    name: &str,
    fields: &[(String, CqlType)],
    udts: &UdtDefs,
) -> Result<CqlValue> {
    let mut values = Vec::new();
    for item in composite_items(field)? {
        let (n, v) = item
            .split_once(':')
            .with_context(|| format!("invalid UDT field, expected name: value: {item:?}"))?;
        let n = n.trim();
        let (fname, ftype) = fields
            .iter()
            .find(|(f, _)| f == n)
            .or_else(|| {
                let n = dequote_identifier(n);
                fields.iter().find(|(f, _)| *f == n)
            })
            .with_context(|| format!("unknown field {n:?} in type {name}"))?;
        values.push((fname.clone(), nullable_element(v.trim(), ftype, udts)?));
    }
    Ok(CqlValue::UserDefinedType {
        keyspace: udts.keyspace.clone(),
        type_name: name.to_string(),
        fields: values,
    })
}

/// Convert a CSV field to a typed `CqlValue` for a column of type `typ`, like
/// Python cqlsh's `ImportConversion`: collections, tuples, vectors and UDTs
/// are parsed element by element with their element types.
pub fn csv_str_to_cql_value(
    field: &str,
    typ: &CqlType,
    null_val: &str,
    udts: &UdtDefs,
) -> Result<CqlValue> {
    // Null check (exact match with configured null_val, or empty string when null_val is empty)
    if field == null_val || (null_val.is_empty() && field.is_empty()) {
        return Ok(CqlValue::Null);
    }
    convert_field(field, typ, udts)
}

fn convert_field(field: &str, typ: &CqlType, udts: &UdtDefs) -> Result<CqlValue> {
    let elements = |items: Vec<&str>, t: &CqlType| -> Result<Vec<CqlValue>> {
        items.into_iter().map(|i| element(i, t, udts)).collect()
    };
    match (typ.name.as_str(), typ.args.as_slice()) {
        ("frozen", [t]) => convert_field(field, t, udts),
        ("list", [t]) => Ok(CqlValue::List(elements(composite_items(field)?, t)?)),
        ("set", [t]) => Ok(CqlValue::Set(elements(composite_items(field)?, t)?)),
        // The driver binds a list to a vector column.
        ("vector", [t, dim]) => {
            let items = composite_items(field)?;
            let dim: usize = dim
                .name
                .parse()
                .with_context(|| format!("invalid vector dimension: {:?}", dim.name))?;
            if items.len() != dim {
                bail!(
                    "Invalid vector with {} elements, expected {dim} elements",
                    items.len()
                );
            }
            Ok(CqlValue::List(elements(items, t)?))
        }
        ("map", [k, v]) => composite_items(field)?
            .into_iter()
            .map(|item| map_entry(item, k, v, udts))
            .collect::<Result<_>>()
            .map(CqlValue::Map),
        ("tuple", types) => {
            let items = composite_items(field)?;
            if items.len() > types.len() {
                bail!(
                    "tuple with {} elements, expected at most {}",
                    items.len(),
                    types.len()
                );
            }
            items
                .into_iter()
                .zip(types)
                .map(|(i, t)| nullable_element(i, t, udts))
                .collect::<Result<_>>()
                .map(CqlValue::Tuple)
        }
        (name, []) => scalar_field(field, name, udts),
        _ => Ok(CqlValue::Text(field.to_string())),
    }
}

fn scalar_field(field: &str, type_name: &str, udts: &UdtDefs) -> Result<CqlValue> {
    match type_name {
        "ascii" => Ok(CqlValue::Ascii(field.to_string())),
        "text" | "varchar" => Ok(CqlValue::Text(field.to_string())),
        "boolean" => {
            let b = match field.to_lowercase().as_str() {
                "true" | "yes" | "on" | "1" => true,
                "false" | "no" | "off" | "0" => false,
                _ => bail!("invalid boolean value: {field:?}"),
            };
            Ok(CqlValue::Boolean(b))
        }
        "int" => Ok(CqlValue::Int(
            field
                .parse::<i32>()
                .with_context(|| format!("invalid int: {field:?}"))?,
        )),
        "bigint" => Ok(CqlValue::BigInt(
            field
                .parse::<i64>()
                .with_context(|| format!("invalid bigint: {field:?}"))?,
        )),
        "counter" => Ok(CqlValue::Counter(
            field
                .parse::<i64>()
                .with_context(|| format!("invalid counter: {field:?}"))?,
        )),
        "smallint" => Ok(CqlValue::SmallInt(
            field
                .parse::<i16>()
                .with_context(|| format!("invalid smallint: {field:?}"))?,
        )),
        "tinyint" => Ok(CqlValue::TinyInt(
            field
                .parse::<i8>()
                .with_context(|| format!("invalid tinyint: {field:?}"))?,
        )),
        "float" => Ok(CqlValue::Float(
            field
                .parse::<f32>()
                .with_context(|| format!("invalid float: {field:?}"))?,
        )),
        "double" => Ok(CqlValue::Double(
            field
                .parse::<f64>()
                .with_context(|| format!("invalid double: {field:?}"))?,
        )),
        "uuid" => {
            let u =
                uuid::Uuid::parse_str(field).with_context(|| format!("invalid uuid: {field:?}"))?;
            Ok(CqlValue::Uuid(u))
        }
        "timeuuid" => {
            let u = uuid::Uuid::parse_str(field)
                .with_context(|| format!("invalid timeuuid: {field:?}"))?;
            Ok(CqlValue::TimeUuid(u))
        }
        "timestamp" => {
            // Try RFC 3339 first (handles 'Z' and offset formats)
            if let Ok(dt) = chrono::DateTime::parse_from_rfc3339(field) {
                return Ok(CqlValue::Timestamp(dt.timestamp_millis()));
            }
            // Try space-separated ISO-8601 with numeric offset
            let formats = [
                "%Y-%m-%d %H:%M:%S%.f%z",
                "%Y-%m-%dT%H:%M:%S%.f%z",
                "%Y-%m-%dT%H:%M:%S%z",
                "%Y-%m-%d %H:%M:%S%z",
                "%Y-%m-%d %H:%M:%S%.3f+0000",
            ];
            for fmt in &formats {
                if let Ok(dt) = DateTime::parse_from_str(field, fmt) {
                    return Ok(CqlValue::Timestamp(dt.timestamp_millis()));
                }
            }
            // Try plain date (midnight UTC)
            if let Ok(d) = NaiveDate::parse_from_str(field, "%Y-%m-%d") {
                let dt = d.and_hms_opt(0, 0, 0).unwrap();
                return Ok(CqlValue::Timestamp(dt.and_utc().timestamp_millis()));
            }
            // Try milliseconds since epoch as a number
            if let Ok(ms) = field.parse::<i64>() {
                return Ok(CqlValue::Timestamp(ms));
            }
            bail!("invalid timestamp: {field:?}")
        }
        "date" => {
            let d = NaiveDate::parse_from_str(field, "%Y-%m-%d")
                .with_context(|| format!("invalid date (expected YYYY-MM-DD): {field:?}"))?;
            Ok(CqlValue::Date(d))
        }
        "time" => {
            // Accept HH:MM:SS, HH:MM:SS.nnn, HH:MM:SS.nnnnnnnnn
            let formats = ["%H:%M:%S%.f", "%H:%M:%S"];
            for fmt in &formats {
                if let Ok(t) = NaiveTime::parse_from_str(field, fmt) {
                    return Ok(CqlValue::Time(t));
                }
            }
            bail!("invalid time (expected HH:MM:SS[.nnn]): {field:?}")
        }
        "inet" => {
            let addr = field
                .parse::<IpAddr>()
                .with_context(|| format!("invalid inet: {field:?}"))?;
            Ok(CqlValue::Inet(addr))
        }
        "blob" => {
            // Accept "0x..." hex or plain hex
            let hex = field.strip_prefix("0x").unwrap_or(field);
            if !hex.len().is_multiple_of(2) {
                bail!("invalid blob (odd number of hex digits): {field:?}");
            }
            let bytes = (0..hex.len())
                .step_by(2)
                .map(|i| {
                    u8::from_str_radix(&hex[i..i + 2], 16)
                        .with_context(|| format!("invalid hex byte at offset {i}: {field:?}"))
                })
                .collect::<Result<Vec<u8>>>()?;
            Ok(CqlValue::Blob(bytes))
        }
        "varint" => {
            let n = field
                .parse::<num_bigint::BigInt>()
                .with_context(|| format!("invalid varint: {field:?}"))?;
            Ok(CqlValue::Varint(n))
        }
        "decimal" => {
            let d = field
                .parse::<bigdecimal::BigDecimal>()
                .with_context(|| format!("invalid decimal: {field:?}"))?;
            Ok(CqlValue::Decimal(d))
        }
        name => {
            let name = dequote_identifier(name);
            match udts.types.get(&name) {
                Some(fields) => udt_value(field, &name, fields, udts),
                // duration and unknown types: pass through as Text.
                None => Ok(CqlValue::Text(field.to_string())),
            }
        }
    }
}

/// Convert a `CqlValue` to a CQL insert literal string.
///
/// Used in the unprepared (string-based) INSERT path. Produces values that can
/// be embedded directly into a CQL statement without further quoting by the
/// caller.
fn cql_value_to_insert_literal(v: &CqlValue) -> String {
    match v {
        CqlValue::Null | CqlValue::Unset => "null".to_string(),
        CqlValue::Text(s) | CqlValue::Ascii(s) => {
            format!("'{}'", s.replace('\'', "''"))
        }
        CqlValue::Boolean(b) => if *b { "true" } else { "false" }.to_string(),
        CqlValue::Int(n) => n.to_string(),
        CqlValue::BigInt(n) | CqlValue::Counter(n) => n.to_string(),
        CqlValue::SmallInt(n) => n.to_string(),
        CqlValue::TinyInt(n) => n.to_string(),
        CqlValue::Float(f) => {
            if f.is_nan() {
                "NaN".to_string()
            } else if f.is_infinite() {
                if f.is_sign_positive() {
                    "Infinity".to_string()
                } else {
                    "-Infinity".to_string()
                }
            } else {
                f.to_string()
            }
        }
        CqlValue::Double(d) => {
            if d.is_nan() {
                "NaN".to_string()
            } else if d.is_infinite() {
                if d.is_sign_positive() {
                    "Infinity".to_string()
                } else {
                    "-Infinity".to_string()
                }
            } else {
                d.to_string()
            }
        }
        CqlValue::Varint(n) => n.to_string(),
        CqlValue::Decimal(d) => d.to_string(),
        CqlValue::Uuid(u) | CqlValue::TimeUuid(u) => u.to_string(),
        CqlValue::Timestamp(ms) => {
            // Format as ISO-8601 string, quoted
            match DateTime::from_timestamp_millis(*ms) {
                Some(dt) => {
                    let utc: DateTime<Utc> = dt;
                    format!("'{}'", utc.format("%Y-%m-%d %H:%M:%S%.3f+0000"))
                }
                None => format!("{ms}"),
            }
        }
        CqlValue::Date(d) => format!("'{d}'"),
        CqlValue::Time(t) => format!("'{t}'"),
        CqlValue::Inet(addr) => format!("'{addr}'"),
        CqlValue::Blob(bytes) => {
            let mut s = String::with_capacity(2 + bytes.len() * 2);
            s.push_str("0x");
            for b in bytes {
                s.push_str(&format!("{b:02x}"));
            }
            s
        }
        CqlValue::Duration {
            months,
            days,
            nanoseconds,
        } => {
            format!("{months}mo{days}d{nanoseconds}ns")
        }
        // Collections and UDTs: built from literals of their elements, so
        // timestamps and inets stay quoted and floats keep full precision.
        CqlValue::List(items) => format!("[{}]", join_literals(items.iter())),
        CqlValue::Set(items) => format!("{{{}}}", join_literals(items.iter())),
        CqlValue::Map(entries) => {
            let entries: Vec<String> = entries
                .iter()
                .map(|(k, v)| {
                    format!(
                        "{}: {}",
                        cql_value_to_insert_literal(k),
                        cql_value_to_insert_literal(v)
                    )
                })
                .collect();
            format!("{{{}}}", entries.join(", "))
        }
        CqlValue::Tuple(items) => format!(
            "({})",
            join_literals(items.iter().map(|v| v.as_ref().unwrap_or(&CqlValue::Null)))
        ),
        CqlValue::UserDefinedType { fields, .. } => {
            let fields: Vec<String> = fields
                .iter()
                .map(|(n, v)| {
                    let v = v.as_ref().unwrap_or(&CqlValue::Null);
                    format!(
                        "{}: {}",
                        quote_identifier(n),
                        cql_value_to_insert_literal(v)
                    )
                })
                .collect();
            format!("{{{}}}", fields.join(", "))
        }
    }
}

fn join_literals<'a>(items: impl Iterator<Item = &'a CqlValue>) -> String {
    items
        .map(cql_value_to_insert_literal)
        .collect::<Vec<_>>()
        .join(", ")
}

// ---------------------------------------------------------------------------
// Token bucket rate limiter for INGESTRATE
// ---------------------------------------------------------------------------

/// Simple token bucket for rate limiting row inserts.
struct TokenBucket {
    rate: f64,
    tokens: f64,
    last: Instant,
}

impl TokenBucket {
    fn new(rows_per_second: usize) -> Self {
        Self {
            rate: rows_per_second as f64,
            tokens: rows_per_second as f64,
            last: Instant::now(),
        }
    }

    async fn acquire(&mut self) {
        let now = Instant::now();
        let elapsed = now.duration_since(self.last).as_secs_f64();
        self.tokens = (self.tokens + elapsed * self.rate).min(self.rate);
        self.last = now;

        if self.tokens < 1.0 {
            let wait_secs = (1.0 - self.tokens) / self.rate;
            tokio::time::sleep(Duration::from_secs_f64(wait_secs)).await;
            self.tokens = 0.0;
        } else {
            self.tokens -= 1.0;
        }
    }
}

/// Execute a COPY FROM command, importing CSV data into a table.
pub async fn execute_copy_from(
    session: &CqlSession,
    cmd: &CopyFromCommand,
    current_keyspace: Option<&str>,
) -> Result<()> {
    let start = Instant::now();

    // Resolve keyspace and table spec
    let keyspace = cmd.keyspace.as_deref().or(current_keyspace);
    let table_spec = qualified_table(keyspace, &cmd.table);

    let source_name = match &cmd.source {
        CopyTarget::File(path) => format!("'{}'", path.display()),
        CopyTarget::Stdin => "STDIN".to_string(),
        CopyTarget::Stdout => unreachable!("COPY FROM cannot use STDOUT"),
    };

    let ttl_clause = match cmd.options.ttl {
        Some(ttl) => format!(" USING TTL {ttl}"),
        None => String::new(),
    };

    // Query schema for column metadata: (name, kind, position, type_name)
    let ks_for_schema = keyspace.context("no keyspace specified and no current keyspace set")?;
    let schema_query = format!(
        "SELECT column_name, kind, position, type FROM system_schema.columns \
         WHERE keyspace_name = '{}' AND table_name = '{}'",
        ks_for_schema.replace('\'', "''"),
        cmd.table.replace('\'', "''")
    );
    let schema_result = session.execute_query(&schema_query).await?;

    let udt_query = format!(
        "SELECT type_name, field_names, field_types FROM system_schema.types \
         WHERE keyspace_name = '{}'",
        ks_for_schema.replace('\'', "''")
    );
    let udts = UdtDefs {
        keyspace: ks_for_schema.to_string(),
        types: session
            .execute_query(&udt_query)
            .await?
            .rows
            .iter()
            .filter_map(|row| match row.values.as_slice() {
                [CqlValue::Text(name), CqlValue::List(names), CqlValue::List(types)] => {
                    let fields = names
                        .iter()
                        .zip(types)
                        .map(|(n, t)| (n.to_string(), CqlType::parse(&t.to_string())))
                        .collect();
                    Some((name.clone(), fields))
                }
                _ => None,
            })
            .collect(),
    };

    // Collect and sort into CREATE TABLE order
    let mut schema_cols: Vec<(String, String, i32, String)> = Vec::new();
    for row in &schema_result.rows {
        let name = match row.values.first() {
            Some(CqlValue::Text(n)) => n.clone(),
            _ => continue,
        };
        let kind = match row.values.get(1) {
            Some(CqlValue::Text(k)) => k.clone(),
            _ => "regular".to_string(),
        };
        let position = match row.values.get(2) {
            Some(CqlValue::Int(p)) => *p,
            _ => -1,
        };
        let type_name = match row.values.get(3) {
            Some(CqlValue::Text(t)) => t.clone(),
            _ => "text".to_string(),
        };
        schema_cols.push((name, kind, position, type_name));
    }
    if schema_cols.is_empty() {
        bail!(
            "could not determine columns for table '{}' — table may not exist",
            table_spec
        );
    }
    schema_cols.sort_by(|a, b| {
        let kind_order = |k: &str| -> i32 {
            match k {
                "partition_key" => 0,
                "clustering" => 1,
                "static" => 2,
                _ => 3,
            }
        };
        kind_order(&a.1)
            .cmp(&kind_order(&b.1))
            .then(a.2.cmp(&b.2))
            .then(a.0.cmp(&b.0))
    });

    // type lookup: column_name → type_name (for header-derived ordering)
    let type_map: std::collections::HashMap<String, String> = schema_cols
        .iter()
        .map(|(n, _, _, t)| (n.clone(), t.clone()))
        .collect();
    let primary_key: std::collections::HashSet<String> = schema_cols
        .iter()
        .filter(|(_, kind, _, _)| kind == "partition_key" || kind == "clustering")
        .map(|(n, _, _, _)| n.clone())
        .collect();

    // Preliminary column list: explicit columns or schema order
    let prelim_columns: Vec<(String, String)> = match &cmd.columns {
        Some(explicit) => explicit
            .iter()
            .map(|n| {
                // Already resolved to stored names by parse_table_spec.
                let t = type_map
                    .get(n)
                    .cloned()
                    .unwrap_or_else(|| "text".to_string());
                (n.clone(), t)
            })
            .collect(),
        None => schema_cols.into_iter().map(|(n, _, _, t)| (n, t)).collect(),
    };

    // Open CSV reader
    let mut reader: Box<dyn std::io::BufRead> = match &cmd.source {
        CopyTarget::File(path) => {
            let file = std::fs::File::open(path)
                .with_context(|| format!("failed to open file: {}", path.display()))?;
            Box::new(std::io::BufReader::new(file))
        }
        CopyTarget::Stdin => Box::new(std::io::stdin().lock()),
        CopyTarget::Stdout => bail!("COPY FROM cannot read from STDOUT"),
    };
    let o = &cmd.options;
    let header = if o.header {
        read_csv_record(&mut reader, o.delimiter, o.quote, o.escape)
            .context("failed to read CSV header row")?
            .unwrap_or_default()
    } else {
        Vec::new()
    };

    // When HEADER=true and no explicit columns, column order comes from CSV header
    let columns: Vec<(String, String)> = if cmd.options.header && cmd.columns.is_none() {
        header
            .iter()
            .map(|h| {
                // A header written by COPY TO holds stored names (`C0`); fall
                // back to the CQL rule for hand-written ones (`NAME`, `"Foo"`).
                // Match the untrimmed name first: a stored name may have spaces.
                let name = match (h.as_str(), h.trim()) {
                    (n, _) | (_, n) if type_map.contains_key(n) => n.to_string(),
                    (_, n) => dequote_identifier(n),
                };
                let t = type_map
                    .get(&name)
                    .cloned()
                    .unwrap_or_else(|| "text".to_string());
                (name, t)
            })
            .collect()
    } else {
        prelim_columns
    };

    // SKIPCOLS fields are still read from the CSV but not imported. Names
    // resolve like header names: a stored name as is, else the CQL rule.
    let skip_cols: Vec<String> = cmd
        .options
        .skip_cols
        .iter()
        .map(|s| match s.as_str() {
            n if type_map.contains_key(n) => n.to_string(),
            n => dequote_identifier(n),
        })
        .collect();
    let keep: Vec<bool> = columns
        .iter()
        .map(|(n, _)| !skip_cols.contains(n))
        .collect();
    let imported: Vec<&str> = columns
        .iter()
        .zip(&keep)
        .filter(|(_, k)| **k)
        .map(|((n, _), _)| n.as_str())
        .collect();
    let col_list: String = imported
        .iter()
        .map(|n| quote_identifier(n))
        .collect::<Vec<_>>()
        .join(", ");
    let col_type_names: Vec<String> = columns.iter().map(|(_, t)| t.clone()).collect();
    let col_types: Vec<CqlType> = col_type_names.iter().map(|t| CqlType::parse(t)).collect();

    // Counter columns cannot be INSERTed, only incremented. Like Python cqlsh,
    // write `UPDATE t SET c = c + ? WHERE pk = ?`, binding the counter values
    // first and the key values after them.
    let is_counter = columns
        .iter()
        .zip(&keep)
        .any(|((_, t), k)| *k && t == "counter");
    let (key_idx, counter_idx): (Vec<usize>, Vec<usize>) =
        (0..imported.len()).partition(|&i| primary_key.contains(imported[i]));
    if is_counter && key_idx.is_empty() {
        bail!("COPY FROM into a counter table must import the primary key columns");
    }
    let bind_order: Option<Vec<usize>> =
        is_counter.then(|| counter_idx.iter().chain(&key_idx).copied().collect());

    // Prepare the statement (done after finalizing column list). Counter
    // updates always go through a prepared statement.
    let prepared_id = if cmd.options.prepared_statements || is_counter {
        let template = if is_counter {
            let set: Vec<String> = counter_idx
                .iter()
                .map(|&i| format!("{0} = {0} + ?", quote_identifier(imported[i])))
                .collect();
            let key: Vec<String> = key_idx
                .iter()
                .map(|&i| format!("{} = ?", quote_identifier(imported[i])))
                .collect();
            format!(
                "UPDATE {table_spec} SET {} WHERE {}",
                set.join(", "),
                key.join(" AND ")
            )
        } else {
            let placeholders = vec!["?"; imported.len()].join(", ");
            format!("INSERT INTO {table_spec} ({col_list}) VALUES ({placeholders}){ttl_clause}")
        };
        Some(
            session
                .prepare(&template)
                .await
                .with_context(|| format!("failed to prepare: {template}"))?,
        )
    } else {
        None
    };

    // Open error file
    let mut err_writer: Option<std::io::BufWriter<std::fs::File>> = match &cmd.options.err_file {
        Some(path) => {
            let file = std::fs::File::create(path)
                .with_context(|| format!("failed to create error file: {}", path.display()))?;
            Some(std::io::BufWriter::new(file))
        }
        None => None,
    };

    let mut row_count: usize = 0;
    let mut parse_errors: usize = 0;
    let mut insert_errors: usize = 0;
    let mut rate_limiter = cmd.options.ingest_rate.map(TokenBucket::new);
    let num_processes = cmd.options.num_processes.max(1);
    let chunk_size = cmd.options.chunk_size.max(1);

    let max_attempts = cmd.options.max_attempts;
    let max_parse_errors = cmd.options.max_parse_errors;
    let max_insert_errors = cmd.options.max_insert_errors;
    let report_frequency = cmd.options.report_frequency;
    let null_val = &cmd.options.null_val;

    'outer: loop {
        // --- Parse phase: fill a chunk of CHUNKSIZE typed rows ---
        let mut chunk: Vec<Vec<CqlValue>> = Vec::with_capacity(chunk_size);

        'fill: loop {
            if chunk.len() >= chunk_size {
                break 'fill;
            }
            let record = match read_csv_record(&mut reader, o.delimiter, o.quote, o.escape) {
                Ok(None) => break 'fill,
                Err(e) if e.kind() != std::io::ErrorKind::InvalidData => {
                    return Err(e).context("failed to read CSV input");
                }
                Err(e) => {
                    parse_errors += 1;
                    let msg = format!("CSV parse error on row {}: {e}", row_count + parse_errors);
                    eprintln!("{msg}");
                    if let Some(ref mut w) = err_writer {
                        let _ = writeln!(w, "{msg}");
                    }
                    if let Some(max) = max_parse_errors {
                        if parse_errors > max {
                            bail!("Exceeded maximum parse errors ({max}). Aborting.");
                        }
                    }
                    continue 'fill;
                }
                Ok(Some(r)) => r,
            };

            if record.len() != col_type_names.len() {
                parse_errors += 1;
                let msg = format!(
                    "Row {}: expected {} columns but got {}",
                    row_count + parse_errors,
                    col_type_names.len(),
                    record.len()
                );
                eprintln!("{msg}");
                if let Some(ref mut w) = err_writer {
                    let _ = writeln!(w, "{msg}");
                }
                if let Some(max) = max_parse_errors {
                    if parse_errors > max {
                        bail!("Exceeded maximum number of parse errors ({max}). Aborting import.");
                    }
                }
                continue 'fill;
            }

            let mut row_values: Vec<CqlValue> = Vec::with_capacity(col_type_names.len());
            let mut row_ok = true;
            for (((field, type_name), typ), _) in record
                .iter()
                .zip(col_type_names.iter())
                .zip(&col_types)
                .zip(&keep)
                .filter(|(_, k)| **k)
            {
                match csv_str_to_cql_value(field, typ, null_val, &udts) {
                    // An empty counter field adds nothing, as in Python cqlsh.
                    Ok(CqlValue::Null) if type_name == "counter" => {
                        row_values.push(CqlValue::Counter(0));
                    }
                    Ok(v) => row_values.push(v),
                    Err(e) => {
                        parse_errors += 1;
                        let msg = format!(
                            "Row {}: type error for '{}': {e}",
                            row_count + parse_errors,
                            type_name
                        );
                        eprintln!("{msg}");
                        if let Some(ref mut w) = err_writer {
                            let _ = writeln!(w, "{msg}");
                        }
                        if let Some(max) = max_parse_errors {
                            if parse_errors > max {
                                bail!("Exceeded maximum parse errors ({max}). Aborting.");
                            }
                        }
                        row_ok = false;
                        break;
                    }
                }
            }
            if row_ok {
                if let Some(order) = &bind_order {
                    row_values = order.iter().map(|&i| row_values[i].clone()).collect();
                }
                chunk.push(row_values);
            }
        }

        if chunk.is_empty() {
            break 'outer;
        }

        // --- Rate limiting ---
        if let Some(ref mut bucket) = rate_limiter {
            for _ in 0..chunk.len() {
                bucket.acquire().await;
            }
        }

        // --- Insert phase: execute chunk concurrently ---
        let insert_results: Vec<Result<()>> = futures::stream::iter(chunk)
            .map(|values| {
                let ts = table_spec.as_str();
                let cl = col_list.as_str();
                let ttl = ttl_clause.as_str();
                let pid = prepared_id.as_ref();
                async move {
                    insert_row_with_retry(session, pid, ts, cl, ttl, &values, max_attempts).await
                }
            })
            .buffer_unordered(num_processes)
            .collect()
            .await;

        for result in insert_results {
            match result {
                Ok(()) => row_count += 1,
                Err(e) => {
                    insert_errors += 1;
                    let msg = format!("Insert error on row {}: {e:#}", row_count + insert_errors);
                    eprintln!("{msg}");
                    if let Some(ref mut w) = err_writer {
                        let _ = writeln!(w, "{msg}");
                    }
                    if let Some(max) = max_insert_errors {
                        if insert_errors > max {
                            bail!("Exceeded maximum number of insert errors ({max}). Aborting import.");
                        }
                    }
                }
            }
        }

        // --- Progress report ---
        if let Some(freq) = report_frequency {
            let total = row_count + insert_errors + parse_errors;
            if freq > 0 && total > 0 && total.is_multiple_of(freq) {
                eprintln!("Processed {} rows...", row_count);
            }
        }
    }

    if let Some(ref mut w) = err_writer {
        w.flush()?;
    }

    let elapsed = start.elapsed().as_secs_f64();
    println!("{row_count} rows imported from {source_name} in {elapsed:.3}s.");
    if parse_errors > 0 {
        eprintln!("{parse_errors} parse error(s) encountered.");
    }
    if insert_errors > 0 {
        eprintln!("{insert_errors} insert error(s) encountered.");
    }

    Ok(())
}

/// Resolve an identifier as written in a COPY statement to its stored name,
/// like Python cqlsh's `dequote_name`: `"Foo"` → `Foo`, `Foo` → `foo`.
fn dequote_identifier(name: &str) -> String {
    match name.strip_prefix('"').and_then(|n| n.strip_suffix('"')) {
        Some(inner) => inner.replace("\"\"", "\""),
        None => name.to_lowercase(),
    }
}

/// `"ks"."table"`, or just `"table"` when there is no keyspace.
fn qualified_table(keyspace: Option<&str>, table: &str) -> String {
    match keyspace {
        Some(ks) => format!("{}.{}", quote_identifier(ks), quote_identifier(table)),
        None => quote_identifier(table),
    }
}

/// Execute a single row INSERT with retry on failure.
///
/// When `prepared_id` is `Some`, uses the prepared statement path with typed
/// bound values. Otherwise builds a literal-value INSERT string.
async fn insert_row_with_retry(
    session: &CqlSession,
    prepared_id: Option<&PreparedId>,
    table_spec: &str,
    col_list: &str,
    ttl_clause: &str,
    values: &[CqlValue],
    max_attempts: usize,
) -> Result<()> {
    let max = max_attempts.max(1);
    let mut last_err = anyhow::anyhow!("no attempts made");

    for attempt in 1..=max {
        let result = if let Some(id) = prepared_id {
            session.execute_prepared(id, values).await
        } else {
            let literals: Vec<String> = values.iter().map(cql_value_to_insert_literal).collect();
            let insert = format!(
                "INSERT INTO {} ({}) VALUES ({}){};",
                table_spec,
                col_list,
                literals.join(", "),
                ttl_clause
            );
            session.execute_query(&insert).await
        };

        match result {
            Ok(_) => return Ok(()),
            Err(e) => {
                last_err = e;
                if attempt < max {
                    // Exponential backoff: 100ms * 2^(attempt-1), capped at 2s
                    let wait_ms = (100u64 * (1u64 << (attempt - 1).min(4))).min(2000);
                    tokio::time::sleep(Duration::from_millis(wait_ms)).await;
                }
            }
        }
    }

    Err(last_err)
}

/// Quote a stored column name for use in generated CQL. Always quoting is
/// valid for any name and covers mixed case and reserved words alike.
fn quote_identifier(name: &str) -> String {
    format!("\"{}\"", name.replace('"', "\"\""))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn csv_str_to_cql_value(field: &str, type_name: &str, null_val: &str) -> Result<CqlValue> {
        super::csv_str_to_cql_value(
            field,
            &CqlType::parse(type_name),
            null_val,
            &UdtDefs::default(),
        )
    }

    #[test]
    fn parse_copy_to_basic() {
        let cmd = parse_copy_to("COPY ks.table TO '/tmp/out.csv'").unwrap();
        assert_eq!(cmd.keyspace, Some("ks".to_string()));
        assert_eq!(cmd.table, "table");
        assert_eq!(cmd.columns, None);
        assert_eq!(
            cmd.filename,
            CopyTarget::File(PathBuf::from("/tmp/out.csv"))
        );
    }

    #[test]
    fn parse_copy_to_with_columns() {
        let cmd = parse_copy_to("COPY ks.table (col1, col2) TO '/tmp/out.csv'").unwrap();
        assert_eq!(cmd.keyspace, Some("ks".to_string()));
        assert_eq!(cmd.table, "table");
        assert_eq!(
            cmd.columns,
            Some(vec!["col1".to_string(), "col2".to_string()])
        );
        assert_eq!(
            cmd.filename,
            CopyTarget::File(PathBuf::from("/tmp/out.csv"))
        );
    }

    #[test]
    fn parse_copy_to_stdout() {
        let cmd = parse_copy_to("COPY ks.table TO STDOUT").unwrap();
        assert_eq!(cmd.filename, CopyTarget::Stdout);
    }

    #[test]
    fn parse_copy_to_with_options() {
        let cmd =
            parse_copy_to("COPY ks.table TO '/tmp/out.csv' WITH DELIMITER='|' AND HEADER=true")
                .unwrap();
        assert_eq!(cmd.options.delimiter, '|');
        assert!(cmd.options.header);
    }

    #[test]
    fn format_value_null() {
        let opts = CopyOptions::default();
        assert_eq!(format_value_for_csv(&CqlValue::Null, &opts), "");
    }

    #[test]
    fn format_value_text() {
        let opts = CopyOptions::default();
        assert_eq!(
            format_value_for_csv(&CqlValue::Text("hello".to_string()), &opts),
            "hello"
        );
    }

    #[test]
    fn format_value_boolean() {
        let opts = CopyOptions::default();
        assert_eq!(
            format_value_for_csv(&CqlValue::Boolean(true), &opts),
            "True"
        );
        assert_eq!(
            format_value_for_csv(&CqlValue::Boolean(false), &opts),
            "False"
        );
    }

    #[test]
    fn format_value_float_precision() {
        let opts = CopyOptions {
            float_precision: 3,
            ..Default::default()
        };
        assert_eq!(
            format_value_for_csv(&CqlValue::Float(1.23456), &opts),
            "1.235"
        );
    }

    #[test]
    fn format_value_nested_float_uses_floatprecision() {
        // Python cqlsh passes FLOATPRECISION to everything nested in a
        // collection/tuple/UDT, doubles included.
        let opts = CopyOptions {
            float_precision: 3,
            double_precision: 7,
            ..Default::default()
        };
        let list = CqlValue::List(vec![CqlValue::Float(1.23456), CqlValue::Double(1.23456)]);
        assert_eq!(format_value_for_csv(&list, &opts), "[1.235, 1.235]");
        let map = CqlValue::Map(vec![(
            CqlValue::Text("k".into()),
            CqlValue::Tuple(vec![Some(CqlValue::Double(9.87654321))]),
        )]);
        assert_eq!(format_value_for_csv(&map, &opts), "{'k': (9.877)}");
    }

    #[test]
    fn format_value_nested_uses_decimalsep() {
        // Python cqlsh passes DECIMALSEP to nested values too.
        use bigdecimal::BigDecimal;
        use std::str::FromStr;
        let opts = CopyOptions {
            decimal_sep: ',',
            ..Default::default()
        };
        let list = CqlValue::List(vec![CqlValue::Double(1.5), CqlValue::Double(2.25)]);
        assert_eq!(format_value_for_csv(&list, &opts), "[1,5, 2,25]");
        let map = CqlValue::Map(vec![(CqlValue::Text("a.b".into()), CqlValue::Float(1.5))]);
        assert_eq!(format_value_for_csv(&map, &opts), "{'a.b': 1,5}");
        let dec = CqlValue::Set(vec![CqlValue::Decimal(
            BigDecimal::from_str("1.5").unwrap(),
        )]);
        assert_eq!(format_value_for_csv(&dec, &opts), "{1,5}");
    }

    #[test]
    fn default_options() {
        let opts = CopyOptions::default();
        assert_eq!(opts.delimiter, ',');
        assert_eq!(opts.quote, '"');
        assert_eq!(opts.escape, '\\');
        assert!(!opts.header);
        assert_eq!(opts.null_val, "");
        assert_eq!(opts.datetime_format, None);
        assert_eq!(opts.encoding, "utf-8");
        assert_eq!(opts.float_precision, 5);
        assert_eq!(opts.double_precision, 12);
        assert_eq!(opts.decimal_sep, '.');
        assert_eq!(opts.thousands_sep, None);
        assert_eq!(opts.bool_style, ("True".to_string(), "False".to_string()));
        assert_eq!(opts.page_size, 1000);
        assert_eq!(opts.max_output_size, None);
        assert_eq!(opts.report_frequency, None);
    }

    // -----------------------------------------------------------------------
    // COPY FROM tests
    // -----------------------------------------------------------------------

    #[test]
    fn parse_copy_from_basic() {
        let cmd = parse_copy_from("COPY ks.table FROM '/tmp/in.csv'").unwrap();
        assert_eq!(cmd.keyspace, Some("ks".to_string()));
        assert_eq!(cmd.table, "table");
        assert_eq!(cmd.columns, None);
        assert_eq!(cmd.source, CopyTarget::File(PathBuf::from("/tmp/in.csv")));
    }

    #[test]
    fn parse_copy_from_with_columns() {
        let cmd = parse_copy_from("COPY ks.table (col1, col2) FROM '/tmp/in.csv'").unwrap();
        assert_eq!(cmd.keyspace, Some("ks".to_string()));
        assert_eq!(cmd.table, "table");
        assert_eq!(
            cmd.columns,
            Some(vec!["col1".to_string(), "col2".to_string()])
        );
    }

    #[test]
    fn parse_copy_from_stdin() {
        let cmd = parse_copy_from("COPY ks.table FROM STDIN").unwrap();
        assert_eq!(cmd.source, CopyTarget::Stdin);
    }

    #[test]
    fn parse_copy_from_stdin_case_insensitive() {
        let cmd = parse_copy_from("COPY ks.table FROM stdin").unwrap();
        assert_eq!(cmd.source, CopyTarget::Stdin);
    }

    #[test]
    fn parse_copy_from_no_keyspace() {
        let cmd = parse_copy_from("COPY mytable FROM '/data/file.csv'").unwrap();
        assert_eq!(cmd.keyspace, None);
        assert_eq!(cmd.table, "mytable");
    }

    #[test]
    fn parse_copy_from_with_options() {
        let cmd = parse_copy_from(
            "COPY ks.table FROM '/tmp/in.csv' WITH TTL=3600 AND HEADER=true AND CHUNKSIZE=1000 AND DELIMITER='|'",
        )
        .unwrap();
        assert_eq!(cmd.options.ttl, Some(3600));
        assert!(cmd.options.header);
        assert_eq!(cmd.options.chunk_size, 1000);
        assert_eq!(cmd.options.delimiter, '|');
    }

    #[test]
    fn parse_copy_from_with_error_options() {
        let cmd = parse_copy_from(
            "COPY ks.table FROM '/tmp/in.csv' WITH MAXPARSEERRORS=100 AND MAXINSERTERRORS=50 AND ERRFILE='/tmp/err.log'",
        )
        .unwrap();
        assert_eq!(cmd.options.max_parse_errors, Some(100));
        assert_eq!(cmd.options.max_insert_errors, Some(50));
        assert_eq!(cmd.options.err_file, Some(PathBuf::from("/tmp/err.log")));
    }

    #[test]
    fn parse_copy_from_with_batch_options() {
        let cmd = parse_copy_from(
            "COPY ks.table FROM '/tmp/in.csv' WITH MAXBATCHSIZE=50 AND MINBATCHSIZE=5 AND MAXATTEMPTS=10",
        )
        .unwrap();
        assert_eq!(cmd.options.max_batch_size, 50);
        assert_eq!(cmd.options.min_batch_size, 5);
        assert_eq!(cmd.options.max_attempts, 10);
    }

    #[test]
    fn parse_copy_from_semicolon() {
        let cmd = parse_copy_from("COPY ks.table FROM '/tmp/in.csv';").unwrap();
        assert_eq!(cmd.source, CopyTarget::File(PathBuf::from("/tmp/in.csv")));
    }

    #[test]
    fn default_copy_from_options() {
        let opts = CopyFromOptions::default();
        assert_eq!(opts.delimiter, ',');
        assert_eq!(opts.quote, '"');
        assert_eq!(opts.escape, '\\');
        assert!(!opts.header);
        assert_eq!(opts.null_val, "");
        assert_eq!(opts.datetime_format, None);
        assert_eq!(opts.encoding, "utf-8");
        assert_eq!(opts.chunk_size, 5000);
        assert_eq!(opts.max_batch_size, 20);
        assert_eq!(opts.min_batch_size, 2);
        assert!(opts.prepared_statements);
        assert_eq!(opts.ttl, None);
        assert_eq!(opts.max_attempts, 5);
        assert_eq!(opts.max_parse_errors, None);
        assert_eq!(opts.max_insert_errors, None);
        assert_eq!(opts.err_file, None);
        assert_eq!(opts.report_frequency, None);
        assert_eq!(opts.ingest_rate, None);
        assert_eq!(opts.num_processes, 1);
    }

    // -----------------------------------------------------------------------
    // csv_str_to_cql_value unit tests
    // -----------------------------------------------------------------------

    #[test]
    fn csv_to_cql_text_types() {
        let v = csv_str_to_cql_value("hello", "text", "").unwrap();
        assert_eq!(v, CqlValue::Text("hello".to_string()));

        let v = csv_str_to_cql_value("hi", "ascii", "").unwrap();
        assert_eq!(v, CqlValue::Ascii("hi".to_string()));

        let v = csv_str_to_cql_value("world", "varchar", "").unwrap();
        assert_eq!(v, CqlValue::Text("world".to_string())); // varchar → Text
    }

    #[test]
    fn csv_to_cql_int_types() {
        assert_eq!(
            csv_str_to_cql_value("42", "int", "").unwrap(),
            CqlValue::Int(42)
        );
        assert_eq!(
            csv_str_to_cql_value("-100", "bigint", "").unwrap(),
            CqlValue::BigInt(-100)
        );
        assert_eq!(
            csv_str_to_cql_value("1000", "counter", "").unwrap(),
            CqlValue::Counter(1000)
        );
        assert_eq!(
            csv_str_to_cql_value("32767", "smallint", "").unwrap(),
            CqlValue::SmallInt(32767)
        );
        assert_eq!(
            csv_str_to_cql_value("127", "tinyint", "").unwrap(),
            CqlValue::TinyInt(127)
        );
    }

    #[test]
    fn csv_to_cql_float_types() {
        match csv_str_to_cql_value("1.5", "float", "").unwrap() {
            CqlValue::Float(f) => assert!((f - 1.5f32).abs() < 1e-5),
            other => panic!("expected Float, got {other:?}"),
        }
        match csv_str_to_cql_value("1.5", "double", "").unwrap() {
            CqlValue::Double(d) => assert!((d - 1.5f64).abs() < 1e-9),
            other => panic!("expected Double, got {other:?}"),
        }
        // Scientific notation
        assert!(matches!(
            csv_str_to_cql_value("1e10", "double", "").unwrap(),
            CqlValue::Double(_)
        ));
    }

    #[test]
    fn csv_to_cql_boolean() {
        for t in &["true", "True", "TRUE", "yes", "YES", "on", "ON", "1"] {
            assert_eq!(
                csv_str_to_cql_value(t, "boolean", "").unwrap(),
                CqlValue::Boolean(true),
                "expected true for {t:?}"
            );
        }
        for f in &["false", "False", "FALSE", "no", "NO", "off", "OFF", "0"] {
            assert_eq!(
                csv_str_to_cql_value(f, "boolean", "").unwrap(),
                CqlValue::Boolean(false),
                "expected false for {f:?}"
            );
        }
    }

    #[test]
    fn csv_to_cql_uuid() {
        let uuid_str = "550e8400-e29b-41d4-a716-446655440000";
        assert!(matches!(
            csv_str_to_cql_value(uuid_str, "uuid", "").unwrap(),
            CqlValue::Uuid(_)
        ));
        assert!(matches!(
            csv_str_to_cql_value(uuid_str, "timeuuid", "").unwrap(),
            CqlValue::TimeUuid(_)
        ));
        // Invalid UUID
        assert!(csv_str_to_cql_value("not-a-uuid", "uuid", "").is_err());
    }

    #[test]
    fn csv_to_cql_timestamp() {
        // ISO-8601 with timezone
        let v = csv_str_to_cql_value("2024-01-15T12:34:56Z", "timestamp", "").unwrap();
        assert!(matches!(v, CqlValue::Timestamp(_)));

        // Milliseconds as integer
        let v = csv_str_to_cql_value("1705318496000", "timestamp", "").unwrap();
        assert_eq!(v, CqlValue::Timestamp(1705318496000));
    }

    #[test]
    fn csv_to_cql_date() {
        use chrono::NaiveDate;
        let v = csv_str_to_cql_value("2024-01-15", "date", "").unwrap();
        assert_eq!(
            v,
            CqlValue::Date(NaiveDate::from_ymd_opt(2024, 1, 15).unwrap())
        );

        assert!(csv_str_to_cql_value("not-a-date", "date", "").is_err());
    }

    #[test]
    fn csv_to_cql_time() {
        let v = csv_str_to_cql_value("12:34:56", "time", "").unwrap();
        assert!(matches!(v, CqlValue::Time(_)));

        let v = csv_str_to_cql_value("12:34:56.789", "time", "").unwrap();
        assert!(matches!(v, CqlValue::Time(_)));

        assert!(csv_str_to_cql_value("not-a-time", "time", "").is_err());
    }

    #[test]
    fn csv_to_cql_inet() {
        let v = csv_str_to_cql_value("127.0.0.1", "inet", "").unwrap();
        assert!(matches!(v, CqlValue::Inet(_)));

        let v = csv_str_to_cql_value("::1", "inet", "").unwrap();
        assert!(matches!(v, CqlValue::Inet(_)));

        assert!(csv_str_to_cql_value("not.an.ip", "inet", "").is_err());
    }

    #[test]
    fn csv_to_cql_blob() {
        let v = csv_str_to_cql_value("0xdeadbeef", "blob", "").unwrap();
        assert_eq!(v, CqlValue::Blob(vec![0xde, 0xad, 0xbe, 0xef]));

        // Without 0x prefix
        let v = csv_str_to_cql_value("deadbeef", "blob", "").unwrap();
        assert_eq!(v, CqlValue::Blob(vec![0xde, 0xad, 0xbe, 0xef]));

        // Invalid hex
        assert!(csv_str_to_cql_value("0xgg", "blob", "").is_err());
        // Odd number of digits
        assert!(csv_str_to_cql_value("0xabc", "blob", "").is_err());
    }

    #[test]
    fn csv_to_cql_null_handling() {
        // Empty field with empty null_val → Null
        assert_eq!(csv_str_to_cql_value("", "int", "").unwrap(), CqlValue::Null);
        assert_eq!(
            csv_str_to_cql_value("", "text", "").unwrap(),
            CqlValue::Null
        );
    }

    #[test]
    fn csv_to_cql_null_custom() {
        // Custom null_val
        assert_eq!(
            csv_str_to_cql_value("NULL", "int", "NULL").unwrap(),
            CqlValue::Null
        );
        assert_eq!(
            csv_str_to_cql_value("N/A", "text", "N/A").unwrap(),
            CqlValue::Null
        );
        // Non-null value with custom null_val
        assert!(matches!(
            csv_str_to_cql_value("42", "int", "NULL").unwrap(),
            CqlValue::Int(42)
        ));
    }

    #[test]
    fn csv_to_cql_unknown_type_fallback() {
        // Unknown types fall back to Text
        let v = csv_str_to_cql_value("hello", "customtype", "").unwrap();
        assert_eq!(v, CqlValue::Text("hello".to_string()));
    }

    #[test]
    fn csv_to_cql_collections() {
        use CqlValue::*;
        let ts = |s: &str| csv_str_to_cql_value(s, "timestamp", "").unwrap();
        let ip = |s: &str| Inet(s.parse().unwrap());
        assert_eq!(
            csv_str_to_cql_value("[1, 2, 3]", "list<int>", "").unwrap(),
            List(vec![Int(1), Int(2), Int(3)])
        );
        assert_eq!(
            csv_str_to_cql_value("[]", "list<int>", "").unwrap(),
            List(vec![])
        );
        // Bare timestamps as COPY TO writes them, quoted as Python cqlsh does.
        assert_eq!(
            csv_str_to_cql_value(
                "{2005-07-14 12:30:00.000000+0000: '1', '2005-07-14 13:30:00+0000': 'a, ''b'''}",
                "map<timestamp, text>",
                ""
            )
            .unwrap(),
            Map(vec![
                (ts("2005-07-14 12:30:00+0000"), Text("1".into())),
                (ts("2005-07-14 13:30:00+0000"), Text("a, 'b'".into())),
            ])
        );
        assert_eq!(
            csv_str_to_cql_value(
                "{{127.0.0.1}, {::1, '127.0.0.2'}}",
                "frozen<set<frozen<set<inet>>>>",
                ""
            )
            .unwrap(),
            Set(vec![
                Set(vec![ip("127.0.0.1")]),
                Set(vec![ip("::1"), ip("127.0.0.2")])
            ])
        );
        assert_eq!(
            csv_str_to_cql_value("{::1: 2}", "map<inet, int>", "").unwrap(),
            Map(vec![(ip("::1"), Int(2))])
        );
        assert_eq!(
            csv_str_to_cql_value(
                "{{1: 1, 2: 2}: {'1', '2'}}",
                "frozen<map<frozen<map<int, int>>, frozen<set<text>>>>",
                ""
            )
            .unwrap(),
            Map(vec![(
                Map(vec![(Int(1), Int(1)), (Int(2), Int(2))]),
                Set(vec![Text("1".into()), Text("2".into())])
            )])
        );
        assert_eq!(
            csv_str_to_cql_value("(1, '1', True)", "tuple<int, text, boolean>", "").unwrap(),
            Tuple(vec![
                Some(Int(1)),
                Some(Text("1".into())),
                Some(Boolean(true))
            ])
        );
        assert_eq!(
            csv_str_to_cql_value("(1, null)", "frozen<tuple<int, text>>", "").unwrap(),
            Tuple(vec![Some(Int(1)), None])
        );
        assert!(csv_str_to_cql_value("[1, x]", "list<int>", "").is_err());
        assert!(csv_str_to_cql_value("1, 2", "list<int>", "").is_err());
    }

    #[test]
    fn csv_to_cql_vector() {
        use CqlValue::*;
        assert_eq!(
            csv_str_to_cql_value("[1.5, -2, 3.25]", "vector<float, 3>", "").unwrap(),
            List(vec![Float(1.5), Float(-2.0), Float(3.25)])
        );
        assert_eq!(
            csv_str_to_cql_value("['a,b', 'it''s']", "vector<text, 2>", "").unwrap(),
            List(vec![Text("a,b".into()), Text("it's".into())])
        );
        let err = csv_str_to_cql_value("[1.5, -2]", "vector<float, 3>", "").unwrap_err();
        assert_eq!(
            err.to_string(),
            "Invalid vector with 2 elements, expected 3 elements"
        );
    }

    #[test]
    fn csv_to_cql_udt() {
        use CqlValue::*;
        let udts = UdtDefs {
            keyspace: "ks".into(),
            types: [
                (
                    "name_type".to_string(),
                    vec![
                        ("firstname".to_string(), CqlType::parse("text")),
                        ("Last".to_string(), CqlType::parse("text")),
                    ],
                ),
                (
                    "address_type".to_string(),
                    vec![
                        ("name".to_string(), CqlType::parse("frozen<name_type>")),
                        ("phones".to_string(), CqlType::parse("set<text>")),
                    ],
                ),
            ]
            .into(),
        };
        let v = super::csv_str_to_cql_value(
            "[{name: {firstname: 'a', \"Last\": null}, phones: {'1 2'}}]",
            &CqlType::parse("frozen<list<frozen<address_type>>>"),
            "",
            &udts,
        )
        .unwrap();
        let udt = |name: &str, fields: Vec<(&str, Option<CqlValue>)>| UserDefinedType {
            keyspace: "ks".into(),
            type_name: name.into(),
            fields: fields.into_iter().map(|(n, v)| (n.into(), v)).collect(),
        };
        assert_eq!(
            v,
            List(vec![udt(
                "address_type",
                vec![
                    (
                        "name",
                        Some(udt(
                            "name_type",
                            vec![("firstname", Some(Text("a".into()))), ("Last", None)]
                        ))
                    ),
                    ("phones", Some(Set(vec![Text("1 2".into())]))),
                ]
            )])
        );
        assert_eq!(
            cql_value_to_insert_literal(&v),
            r#"[{"name": {"firstname": 'a', "Last": null}, "phones": {'1 2'}}]"#
        );
    }

    #[test]
    fn insert_literal_collections() {
        use CqlValue::*;
        let v = csv_str_to_cql_value(
            "{2005-07-14 12:30:00.000000+0000: [127.0.0.1]}",
            "map<timestamp, frozen<list<inet>>>",
            "",
        )
        .unwrap();
        assert_eq!(
            cql_value_to_insert_literal(&v),
            "{'2005-07-14 12:30:00.000+0000': ['127.0.0.1']}"
        );
        assert_eq!(
            cql_value_to_insert_literal(&List(vec![Double(1.000000000000001)])),
            "[1.000000000000001]"
        );
        assert_eq!(
            cql_value_to_insert_literal(&Tuple(vec![Some(Int(1)), None])),
            "(1, null)"
        );
    }

    #[test]
    fn csv_to_cql_parse_error_int() {
        // Non-numeric for int type → error
        assert!(csv_str_to_cql_value("notanint", "int", "").is_err());
        assert!(csv_str_to_cql_value("3.14", "int", "").is_err());
        assert!(csv_str_to_cql_value("notanint", "bigint", "").is_err());
    }

    #[test]
    fn csv_to_cql_varint_and_decimal() {
        let v = csv_str_to_cql_value("123456789012345678901234567890", "varint", "").unwrap();
        assert!(matches!(v, CqlValue::Varint(_)));

        let v = csv_str_to_cql_value("3.141592653589793", "decimal", "").unwrap();
        assert!(matches!(v, CqlValue::Decimal(_)));
    }

    #[test]
    fn csv_to_cql_frozen_stripped() {
        let u = "c37d661d-7e61-49ea-96a5-68c34e83db3a";
        let v = csv_str_to_cql_value(&format!("{{{u}}}"), "frozen<set<uuid>>", "").unwrap();
        assert_eq!(v, CqlValue::Set(vec![CqlValue::Uuid(u.parse().unwrap())]));
    }

    #[test]
    fn parse_copy_from_numprocesses() {
        let cmd = parse_copy_from("COPY ks.table FROM '/tmp/in.csv' WITH NUMPROCESSES=4").unwrap();
        assert_eq!(cmd.options.num_processes, 4);
    }

    /// Option names from Python cqlsh (`cqlshlib/cqlshhandling.py`).
    const PY_COPY_COMMON_OPTIONS: &[&str] = &[
        "DELIMITER",
        "QUOTE",
        "ESCAPE",
        "HEADER",
        "NULL",
        "DATETIMEFORMAT",
        "MAXATTEMPTS",
        "REPORTFREQUENCY",
        "DECIMALSEP",
        "THOUSANDSSEP",
        "BOOLSTYLE",
        "NUMPROCESSES",
        "CONFIGFILE",
        "RATEFILE",
    ];
    const PY_COPY_TO_OPTIONS: &[&str] = &[
        "ENCODING",
        "PAGESIZE",
        "PAGETIMEOUT",
        "BEGINTOKEN",
        "ENDTOKEN",
        "MAXOUTPUTSIZE",
        "MAXREQUESTS",
        "FLOATPRECISION",
        "DOUBLEPRECISION",
    ];
    const PY_COPY_FROM_OPTIONS: &[&str] = &[
        "CHUNKSIZE",
        "INGESTRATE",
        "MAXBATCHSIZE",
        "MINBATCHSIZE",
        "MAXROWS",
        "SKIPROWS",
        "SKIPCOLS",
        "MAXPARSEERRORS",
        "MAXINSERTERRORS",
        "ERRFILE",
        "PREPAREDSTATEMENTS",
        "TTL",
    ];

    /// A value every option above accepts.
    fn sample_option_value(opt: &str) -> &'static str {
        match opt {
            "DELIMITER" | "QUOTE" | "ESCAPE" | "DECIMALSEP" | "THOUSANDSSEP" => ",",
            "HEADER" | "PREPAREDSTATEMENTS" => "true",
            "NULL" | "DATETIMEFORMAT" | "ENCODING" | "SKIPCOLS" => "x",
            "BOOLSTYLE" => "T:F",
            "CONFIGFILE" | "RATEFILE" | "ERRFILE" => "/tmp/copy-opt",
            _ => "3",
        }
    }

    #[test]
    fn copy_to_accepts_every_python_cqlsh_option() {
        // ponytail: CONFIGFILE (load options from a file) is not supported yet, see #214.
        let unsupported = ["CONFIGFILE"];
        for opt in PY_COPY_COMMON_OPTIONS.iter().chain(PY_COPY_TO_OPTIONS) {
            if unsupported.contains(opt) {
                continue;
            }
            let stmt = format!(
                "COPY ks.t TO '/tmp/out.csv' WITH {opt} = '{}'",
                sample_option_value(opt)
            );
            if let Err(e) = parse_copy_to(&stmt) {
                panic!("COPY TO rejected {opt}: {e:#}");
            }
        }
    }

    #[test]
    fn copy_from_accepts_every_python_cqlsh_option() {
        // ponytail: these change what is imported and still need implementing, see #214.
        let unsupported = [
            "CONFIGFILE",
            "DECIMALSEP",
            "THOUSANDSSEP",
            "BOOLSTYLE",
            "MAXROWS",
            "SKIPROWS",
            "SKIPCOLS",
        ];
        for opt in PY_COPY_COMMON_OPTIONS.iter().chain(PY_COPY_FROM_OPTIONS) {
            if unsupported.contains(opt) {
                continue;
            }
            let stmt = format!(
                "COPY ks.t FROM '/tmp/in.csv' WITH {opt} = '{}'",
                sample_option_value(opt)
            );
            if let Err(e) = parse_copy_from(&stmt) {
                panic!("COPY FROM rejected {opt}: {e:#}");
            }
        }
    }

    #[test]
    fn parse_copy_to_token_range() {
        let cmd = parse_copy_to(
            "COPY ks.t TO '/tmp/out.csv' WITH BEGINTOKEN = '-100' AND ENDTOKEN = '200'",
        )
        .unwrap();
        assert_eq!(cmd.options.begin_token, Some(-100));
        assert_eq!(cmd.options.end_token, Some(200));
        let cmd = parse_copy_to("COPY ks.t TO '/tmp/out.csv' WITH BEGINTOKEN = ''").unwrap();
        assert_eq!(cmd.options.begin_token, None);
        assert!(parse_copy_to("COPY ks.t TO '/tmp/out.csv' WITH ENDTOKEN = 'x'").is_err());
    }

    #[test]
    fn format_value_integers() {
        let opts = CopyOptions::default();
        assert_eq!(format_value_for_csv(&CqlValue::Int(42), &opts), "42");
        assert_eq!(format_value_for_csv(&CqlValue::BigInt(-100), &opts), "-100");
        assert_eq!(format_value_for_csv(&CqlValue::SmallInt(7), &opts), "7");
        assert_eq!(format_value_for_csv(&CqlValue::TinyInt(-1), &opts), "-1");
        assert_eq!(format_value_for_csv(&CqlValue::Counter(99), &opts), "99");
    }

    #[test]
    fn format_value_blob() {
        let opts = CopyOptions::default();
        assert_eq!(
            format_value_for_csv(&CqlValue::Blob(vec![0xca, 0xfe]), &opts),
            "0xcafe"
        );
    }

    #[test]
    fn format_value_uuid() {
        let opts = CopyOptions::default();
        let output = format_value_for_csv(&CqlValue::Uuid(uuid::Uuid::nil()), &opts);
        assert_eq!(output, "00000000-0000-0000-0000-000000000000");
    }

    #[test]
    fn format_value_inet() {
        let opts = CopyOptions::default();
        let output = format_value_for_csv(&CqlValue::Inet("127.0.0.1".parse().unwrap()), &opts);
        assert_eq!(output, "127.0.0.1");
    }

    #[test]
    fn format_value_duration() {
        let opts = CopyOptions::default();
        let dur = CqlValue::Duration {
            months: 1,
            days: 2,
            nanoseconds: 3,
        };
        assert_eq!(format_value_for_csv(&dur, &opts), "1mo2d3ns");
    }

    #[test]
    fn format_value_decimal_custom_sep() {
        use bigdecimal::BigDecimal;
        use std::str::FromStr;
        let opts = CopyOptions {
            decimal_sep: ',',
            ..Default::default()
        };
        let dec = CqlValue::Decimal(BigDecimal::from_str("3.14").unwrap());
        assert_eq!(format_value_for_csv(&dec, &opts), "3,14");
    }

    #[test]
    fn format_value_varint() {
        let opts = CopyOptions::default();
        let v = CqlValue::Varint(num_bigint::BigInt::from(12345));
        assert_eq!(format_value_for_csv(&v, &opts), "12345");
    }

    #[test]
    fn format_value_float_nan_inf() {
        let opts = CopyOptions::default();
        assert_eq!(
            format_value_for_csv(&CqlValue::Float(f32::NAN), &opts),
            "NaN"
        );
        assert_eq!(
            format_value_for_csv(&CqlValue::Float(f32::INFINITY), &opts),
            "Infinity"
        );
        assert_eq!(
            format_value_for_csv(&CqlValue::Float(f32::NEG_INFINITY), &opts),
            "-Infinity"
        );
    }

    #[test]
    fn format_value_double_precision() {
        let opts = CopyOptions {
            double_precision: 3,
            ..Default::default()
        };
        assert_eq!(
            format_value_for_csv(&CqlValue::Double(1.23456), &opts),
            "1.235"
        );
    }

    #[test]
    fn format_value_float_custom_decimal_sep() {
        let opts = CopyOptions {
            float_precision: 2,
            decimal_sep: ',',
            ..Default::default()
        };
        assert_eq!(format_value_for_csv(&CqlValue::Float(1.5), &opts), "1,5");
    }

    #[test]
    fn format_value_timestamp() {
        let opts = CopyOptions::default();
        let output = format_value_for_csv(&CqlValue::Timestamp(0), &opts);
        assert!(output.contains("1970-01-01"));
    }

    #[test]
    fn format_value_timestamp_custom_format() {
        let opts = CopyOptions {
            datetime_format: Some("%Y/%m/%d".to_string()),
            ..Default::default()
        };
        let output = format_value_for_csv(&CqlValue::Timestamp(0), &opts);
        assert_eq!(output, "1970/01/01");
    }

    #[test]
    fn format_value_collections() {
        let opts = CopyOptions::default();
        let list = CqlValue::List(vec![CqlValue::Int(1), CqlValue::Int(2)]);
        assert_eq!(format_value_for_csv(&list, &opts), "[1, 2]");

        let map = CqlValue::Map(vec![(CqlValue::Text("k".to_string()), CqlValue::Int(1))]);
        assert_eq!(format_value_for_csv(&map, &opts), "{'k': 1}");
    }

    #[test]
    fn format_value_unset() {
        let opts = CopyOptions::default();
        assert_eq!(format_value_for_csv(&CqlValue::Unset, &opts), "");
    }

    #[test]
    fn parse_copy_to_no_keyspace() {
        let cmd = parse_copy_to("COPY mytable TO '/tmp/out.csv'").unwrap();
        assert_eq!(cmd.keyspace, None);
        assert_eq!(cmd.table, "mytable");
    }

    #[test]
    fn parse_copy_to_case_insensitive() {
        let cmd = parse_copy_to("copy ks.table to STDOUT").unwrap();
        assert_eq!(cmd.filename, CopyTarget::Stdout);
    }

    #[test]
    fn parse_copy_to_underscore_in_names() {
        let cmd = parse_copy_to("COPY test_copy_to_f49405.copy_test TO '/tmp/out.csv'").unwrap();
        assert_eq!(cmd.keyspace.as_deref(), Some("test_copy_to_f49405"));
        assert_eq!(cmd.table, "copy_test");
    }

    #[test]
    fn parse_copy_from_underscore_in_names() {
        let cmd = parse_copy_from("COPY test_from_data.my_table FROM '/tmp/in.csv'").unwrap();
        assert_eq!(cmd.keyspace.as_deref(), Some("test_from_data"));
        assert_eq!(cmd.table, "my_table");
    }

    #[test]
    fn dequote_and_quote_identifiers() {
        assert_eq!(dequote_identifier("\"C0\""), "C0");
        assert_eq!(dequote_identifier("MyCol"), "mycol");
        assert_eq!(dequote_identifier("\"a\"\"b\""), "a\"b");
        assert_eq!(quote_identifier("C0"), "\"C0\"");
        assert_eq!(quote_identifier("select"), "\"select\"");
        assert_eq!(quote_identifier("a\"b"), "\"a\"\"b\"");
    }

    #[test]
    fn parse_copy_to_invalid_not_copy() {
        assert!(parse_copy_to("SELECT * FROM foo").is_err());
    }

    #[test]
    fn parse_copy_to_missing_to() {
        assert!(parse_copy_to("COPY ks.table '/tmp/out.csv'").is_err());
    }

    #[test]
    fn parse_copy_to_rejects_non_ascii_specials() {
        for opt in ["ESCAPE", "QUOTE", "DELIMITER"] {
            let cmd = format!("COPY ks.t TO STDOUT WITH {opt}='é'");
            let err = parse_copy_to(&cmd).unwrap_err().to_string();
            assert!(err.contains("ASCII"), "{opt}: {err}");
        }
        assert!(parse_copy_to("COPY ks.t TO STDOUT WITH ESCAPE='|'").is_ok());
    }

    #[test]
    fn parse_copy_from_invalid_not_copy() {
        assert!(parse_copy_from("SELECT * FROM foo").is_err());
    }

    #[test]
    fn write_csv_record_escapes_escape_char() {
        let opts = CopyOptions::default();
        let rows = [
            vec!["1".to_string(), r"back\slash".to_string()],
            vec!["2".to_string(), r"ends with \".to_string()],
            vec!["3".to_string(), r#"q"uote"#.to_string()],
            vec!["4".to_string(), "comma, here".to_string()],
        ];
        let mut wtr = build_csv_writer(&opts, Vec::new());
        for r in &rows {
            write_csv_record(&mut wtr, r, &opts).unwrap();
        }
        let out = String::from_utf8(wtr.into_inner().unwrap()).unwrap();
        assert_eq!(
            out,
            "1,\"back\\\\slash\"\n2,\"ends with \\\\\"\n3,\"q\\\"uote\"\n4,\"comma, here\"\n"
        );

        // The COPY FROM reader reads it back unchanged.
        assert_eq!(read_all_csv(&out, &opts), rows);

        // ESCAPE == QUOTE: Python uses doublequote=True, `\` stays as is.
        let opts = CopyOptions {
            escape: '"',
            ..CopyOptions::default()
        };
        let mut wtr = build_csv_writer(&opts, Vec::new());
        write_csv_record(&mut wtr, &rows[0], &opts).unwrap();
        write_csv_record(&mut wtr, &rows[2], &opts).unwrap();
        let out = String::from_utf8(wtr.into_inner().unwrap()).unwrap();
        assert_eq!(out, "1,back\\slash\n3,\"q\"\"uote\"\n");
        assert_eq!(
            read_all_csv(&out, &opts),
            [rows[0].clone(), rows[2].clone()]
        );
    }

    fn read_all_csv(input: &str, opts: &CopyOptions) -> Vec<Vec<String>> {
        let mut r = input.as_bytes();
        std::iter::from_fn(|| {
            read_csv_record(&mut r, opts.delimiter, opts.quote, opts.escape).unwrap()
        })
        .collect()
    }

    #[test]
    fn read_csv_record_matches_python_reader() {
        // Expected values come from python3 csv.reader with cqlsh's dialect
        // (quotechar='"', escapechar='\\', delimiter=',', doublequote=False).
        let opts = CopyOptions::default();
        let cases: &[(&str, &[&str])] = &[
            // unquoted fields as Python's csv.writer emits them
            (r"0,back\\slash", &["0", r"back\slash"]),
            (r"1,ends with \\", &["1", r"ends with \"]),
            (r#"2,q\"uote"#, &["2", r#"q"uote"#]),
            (r"6,\\N", &["6", r"\N"]),
            (r"a\,b,c", &["a,b", "c"]),
            (r"a\xb,1", &["axb", "1"]),
            (r"\N,1", &["N", "1"]),
            // quoted fields
            (r#""x\"y",z"#, &[r#"x"y"#, "z"]),
            (r#""a\\b",1"#, &[r"a\b", "1"]),
            ("\"comma, here\",1", &["comma, here", "1"]),
            ("\"ab\"cd,1", &["abcd", "1"]),
            ("ab\"cd,1", &["ab\"cd", "1"]),
            ("\"\",1", &["", "1"]),
            (",1", &["", "1"]),
            ("\"multi\nline\",2\r\n", &["multi\nline", "2"]),
        ];
        for (line, want) in cases {
            assert_eq!(read_all_csv(line, &opts), [want.to_vec()], "{line:?}");
        }
        // Blank lines are skipped; records split on \n and \r\n.
        assert_eq!(
            read_all_csv("\na,b\r\n\nc,d", &opts),
            [["a", "b"], ["c", "d"]]
        );
        // A lone \r ends a record too (Python opens the file with newline='').
        assert_eq!(read_all_csv("a,b\rc,d\r", &opts), [["a", "b"], ["c", "d"]]);
        assert_eq!(
            read_all_csv("a,b\r\nc,d\r\n", &opts),
            [["a", "b"], ["c", "d"]]
        );
        assert_eq!(read_all_csv("\r\ra,b\r", &opts), [["a", "b"]]);
        // ...but stays inside quotes, and an escaped \r continues the field.
        assert_eq!(
            read_all_csv("\"x\ry\",1\rz,2", &opts),
            [["x\ry", "1"], ["z", "2"]]
        );
        assert_eq!(read_all_csv("a\\\rb,1", &opts), [["a\rb", "1"]]);
        // ESCAPE at EOF reads as an escaped newline, like Python.
        assert_eq!(read_all_csv("a,b\\", &opts), [["a", "b\n"]]);

        // ESCAPE == QUOTE: doublequote, backslash is literal.
        let opts = CopyOptions {
            escape: '"',
            ..CopyOptions::default()
        };
        assert_eq!(
            read_all_csv("\"q\"\"uote\",a\\b\n", &opts),
            [["q\"uote", "a\\b"]]
        );
    }

    #[test]
    fn dequote_identifier_folds_unquoted_keeps_quoted() {
        assert_eq!(dequote_identifier("KS"), "ks");
        assert_eq!(dequote_identifier("\"MyTable\""), "MyTable");
        assert_eq!(dequote_identifier("\"a\"\"b\""), "a\"b");
    }

    #[test]
    fn parse_copy_from_skipcols() {
        let cmd = parse_copy_from("COPY ks.t FROM '/tmp/in.csv' WITH SKIPCOLS = 'c, d,e'").unwrap();
        assert_eq!(cmd.options.skip_cols, vec!["c", "d", "e"]);
    }

    #[test]
    fn qualified_table_quotes_both_parts() {
        assert_eq!(qualified_table(Some("Ks"), "T"), "\"Ks\".\"T\"");
        assert_eq!(qualified_table(None, "T"), "\"T\"");
    }

    #[test]
    fn parse_copy_folds_unquoted_identifiers() {
        let to = parse_copy_to("COPY Ks.Table (Col1, Col2) TO '/tmp/out.csv'").unwrap();
        let from = parse_copy_from("COPY Ks.Table (Col1, Col2) FROM '/tmp/in.csv'").unwrap();
        for (ks, table, cols) in [
            (to.keyspace, to.table, to.columns),
            (from.keyspace, from.table, from.columns),
        ] {
            assert_eq!(ks.as_deref(), Some("ks"));
            assert_eq!(table, "table");
            assert_eq!(cols, Some(vec!["col1".to_string(), "col2".to_string()]));
        }
    }

    #[test]
    fn parse_copy_keeps_quoted_identifiers() {
        let to = parse_copy_to(r#"COPY "Ks"."Table" ("Col1", "Col2") TO '/tmp/out.csv'"#).unwrap();
        let from =
            parse_copy_from(r#"COPY "Ks"."Table" ("Col1", "Col2") FROM '/tmp/in.csv'"#).unwrap();
        for (ks, table, cols) in [
            (to.keyspace, to.table, to.columns),
            (from.keyspace, from.table, from.columns),
        ] {
            assert_eq!(ks.as_deref(), Some("Ks"));
            assert_eq!(table, "Table");
            assert_eq!(cols, Some(vec!["Col1".to_string(), "Col2".to_string()]));
        }
    }

    #[test]
    fn parse_copy_punctuation_inside_quoted_identifiers() {
        let cmd = parse_copy_to(r#"COPY "k.s"."t(x)" ("a, b", "c""d", e) TO STDOUT"#).unwrap();
        assert_eq!(cmd.keyspace.as_deref(), Some("k.s"));
        assert_eq!(cmd.table, "t(x)");
        assert_eq!(
            cmd.columns,
            Some(vec![
                "a, b".to_string(),
                "c\"d".to_string(),
                "e".to_string()
            ])
        );
    }

    #[test]
    fn parse_copy_rejects_malformed_identifiers() {
        for stmt in [
            r#"COPY " TO STDOUT"#,
            r#"COPY "ks". TO STDOUT"#,
            "COPY .t TO STDOUT",
            "COPY a.b.c TO STDOUT",
        ] {
            assert!(parse_copy_to(stmt).is_err(), "{stmt} should not parse");
        }
    }
}
