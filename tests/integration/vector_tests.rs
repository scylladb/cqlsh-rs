//! `vector<T, N>` display in SELECT and COPY TO (issues #196, #197).
//!
//! Python cqlsh prints vectors like lists, `[0.1, 0.2, 0.3]`, with the
//! configured float precision, for any dimension. Vectors need ScyllaDB
//! 2025.4+ (or Cassandra 5); on older servers the tests skip.

use std::fs;

use super::helpers::*;

/// Create `{ks}.{table}` with the given column definitions. Returns `false`
/// (and the test should skip) when the server does not support vectors.
fn create_vector_table(scylla: &ScyllaContainer, ks: &str, table: &str, cols: &str) -> bool {
    let out = cqlsh_cmd(scylla)
        .args([
            "-e",
            &format!("CREATE TABLE {ks}.{table} (id int PRIMARY KEY, {cols});"),
        ])
        .output()
        .expect("run cqlsh-rs");
    if !out.status.success() {
        eprintln!(
            "SKIP: server does not support vector columns: {}",
            String::from_utf8_lossy(&out.stderr)
        );
    }
    out.status.success()
}

/// SELECT `col` for `id = 1` and return the value cell, trimmed.
fn select_value(scylla: &ScyllaContainer, ks: &str, table: &str, col: &str) -> String {
    let out = execute_cql_output_direct(
        scylla,
        &format!("SELECT {col} FROM {ks}.{table} WHERE id = 1"),
    );
    assert!(!out.contains("Vector("), "Debug output leaked: {out}");
    out.lines()
        .nth(3)
        .unwrap_or_else(|| panic!("no value line in output: {out:?}"))
        .trim()
        .to_string()
}

#[test]
#[ignore = "requires Docker"]
fn test_select_vector_dimensions() {
    let scylla = get_scylla();
    let ks = create_test_keyspace(scylla, "vec_dims");

    if !create_vector_table(
        scylla,
        &ks,
        "t",
        "f float, v1 vector<float, 1>, v2 vector<float, 2>, v3 vector<float, 3>, v5 vector<float, 5>",
    ) {
        drop_test_keyspace(scylla, &ks);
        return;
    }
    execute_cql(
        scylla,
        &format!(
            "INSERT INTO {ks}.t (id, f, v1, v2, v3, v5) VALUES (1, 1.234567, [0.5], [1.5, -2], \
             [0.1, 0.2, 0.3], [1, 2, 3.25, -4.5, 1.234567])"
        ),
    )
    .success();

    assert_eq!(select_value(scylla, &ks, "t", "v1"), "[0.5]");
    assert_eq!(select_value(scylla, &ks, "t", "v2"), "[1.5, -2]");
    assert_eq!(select_value(scylla, &ks, "t", "v3"), "[0.1, 0.2, 0.3]");
    // Vector elements use the same float precision as a scalar float column.
    let f = select_value(scylla, &ks, "t", "f");
    assert_eq!(
        select_value(scylla, &ks, "t", "v5"),
        format!("[1, 2, 3.25, -4.5, {f}]")
    );

    drop_test_keyspace(scylla, &ks);
}

#[test]
#[ignore = "requires Docker"]
fn test_select_nested_vectors() {
    let scylla = get_scylla();
    let ks = create_test_keyspace(scylla, "vec_nested");

    if !create_vector_table(
        scylla,
        &ks,
        "t",
        "lv list<frozen<vector<int, 3>>>, vl vector<list<int>, 3>",
    ) {
        drop_test_keyspace(scylla, &ks);
        return;
    }
    execute_cql(
        scylla,
        &format!(
            "INSERT INTO {ks}.t (id, lv, vl) VALUES (1, [[1, 2, 3], [4, 5, 6]], [[1], [2, 3], [4, 5, 6]])"
        ),
    )
    .success();

    assert_eq!(
        select_value(scylla, &ks, "t", "lv"),
        "[[1, 2, 3], [4, 5, 6]]"
    );
    assert_eq!(
        select_value(scylla, &ks, "t", "vl"),
        "[[1], [2, 3], [4, 5, 6]]"
    );

    drop_test_keyspace(scylla, &ks);
}

#[test]
#[ignore = "requires Docker"]
fn test_copy_to_vector() {
    let scylla = get_scylla();
    let ks = create_test_keyspace(scylla, "vec_copy");

    if !create_vector_table(scylla, &ks, "src", "v vector<float, 3>") {
        drop_test_keyspace(scylla, &ks);
        return;
    }
    execute_cql(
        scylla,
        &format!("INSERT INTO {ks}.src (id, v) VALUES (1, [0.1, 0.2, 0.3])"),
    )
    .success();
    execute_cql(
        scylla,
        &format!("INSERT INTO {ks}.src (id, v) VALUES (2, [1.5, -2, 3.25])"),
    )
    .success();

    let tmp = tempfile::NamedTempFile::new().expect("temp file");
    let csv_path = tmp.path().to_str().unwrap().to_string();
    cqlsh_cmd(scylla)
        .args(["-e", &format!("COPY {ks}.src (id, v) TO '{csv_path}'")])
        .assert()
        .success();

    let mut lines: Vec<String> = fs::read_to_string(&csv_path)
        .expect("read csv")
        .lines()
        .map(String::from)
        .collect();
    lines.sort();
    assert_eq!(
        lines,
        vec![
            "1,\"[0.1, 0.2, 0.3]\"".to_string(),
            "2,\"[1.5, -2, 3.25]\"".to_string(),
        ]
    );

    drop_test_keyspace(scylla, &ks);
}
