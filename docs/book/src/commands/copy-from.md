# COPY FROM

Import CSV data into a table.

## Syntax

```
COPY [keyspace.]table [(column1, column2, ...)] FROM 'filename'|STDIN [WITH option = value [AND ...]]
```

## Options

| Option | Default | Description |
|--------|---------|-------------|
| `DELIMITER` | `,` | Field delimiter character |
| `QUOTE` | `"` | Quote character |
| `ESCAPE` | `\\` | Escape character |
| `HEADER` | `false` | First row contains column headers |
| `NULL` | (empty) | String representing NULL values |
| `CHUNKSIZE` | `1000` | Rows per insert batch |
| `INGESTRATE` | `100000` | Target rows per second |
| `MAXBATCHSIZE` | `20` | Maximum rows per batch statement |
| `MINBATCHSIZE` | `2` | Minimum rows per batch statement |
| `MAXPARSEERRORS` | `-1` | Max parse errors before abort (-1 = unlimited) |
| `MAXINSERTERRORS` | `-1` | Max insert errors before abort (-1 = unlimited) |
| `SKIPCOLS` | (empty) | Comma-separated list of CSV column names to skip (read but not imported) |
| `MAXROWS` | `-1` | Stop after reading this many rows, skipped rows included (-1 = all) |
| `SKIPROWS` | `0` | Number of data rows to skip at the start of the input (after the header) |
| `DECIMALSEP` | `.` | Decimal separator in `float`, `double` and `decimal` values |
| `THOUSANDSSEP` | (empty) | Thousands separator removed from integer, `varint`, `float`, `double` and `decimal` values |
| `BOOLSTYLE` | `True,False` | Strings read as true and false (case-insensitive), e.g. `'yes,no'` |
| `CONFIGFILE` | | Read options from a config file, see [below](#configfile) |
| `PREPAREDSTATEMENTS` | `true` | Use prepared statements |
| `TTL` | `-1` | TTL for inserted rows in seconds (-1 = no TTL) |

## Examples

```sql
-- Import from file
COPY users FROM '/tmp/users.csv';

-- Import with headers
COPY users FROM '/tmp/users.csv' WITH HEADER = true;

-- Import specific columns
COPY users (id, name) FROM '/tmp/users.csv' WITH HEADER = true;

-- Import from stdin
COPY users FROM STDIN;
```

## CONFIGFILE

`CONFIGFILE` reads options from an INI file, as Python cqlsh does. These
sections are read in order, each overriding the ones before it:

1. `[copy]`
2. `[copy-from]`
3. `[copy:keyspace.table]`
4. `[copy-from:keyspace.table]`

Options given in the `WITH` clause override the file. Options of the other
direction (such as `PAGESIZE` in `[copy]`) are ignored, and a missing file is
ignored.

```ini
[copy]
delimiter = |

[copy-from:ks.users]
maxrows = 1000
```

```sql
COPY ks.users FROM '/tmp/users.csv' WITH CONFIGFILE = '/tmp/copy.cfg' AND HEADER = true;
```

## Notes

- Disabled when `--no-file-io` is used (except `FROM STDIN`).
- See the [COPY Guide](../copy-guide.md) for detailed usage and performance tips.
