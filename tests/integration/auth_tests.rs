//! Integration tests against a ScyllaDB with `PasswordAuthenticator`
//! (and `CassandraAuthorizer`).
//!
//! The admin credentials come from `CQLSH_TEST_USERNAME` / `CQLSH_TEST_PASSWORD`
//! (default `cassandra` / `cassandra`). When `CQLSH_TEST_SSL_CA_PATH` is set the
//! instance also requires TLS, as in the CI "SSL + Auth" job.

use predicates::prelude::*;
use tempfile::TempDir;

use super::helpers::*;

fn admin_user() -> String {
    std::env::var("CQLSH_TEST_USERNAME").unwrap_or_else(|_| "cassandra".into())
}

fn admin_pass() -> String {
    std::env::var("CQLSH_TEST_PASSWORD").unwrap_or_else(|_| "cassandra".into())
}

/// Command with a cqlshrc holding `extra_rc` plus the `[ssl]` section when the
/// instance needs TLS. No credentials are added. Keep the `TempDir` alive
/// until the command has run.
fn cmd_with_rc(scylla: &ScyllaContainer, extra_rc: &str) -> (assert_cmd::Command, TempDir) {
    let dir = tempfile::tempdir().unwrap();
    let cqlshrc = dir.path().join("cqlshrc");
    let mut rc = extra_rc.to_string();
    let mut cmd = cqlsh_cmd(scylla);
    if let Ok(ca) = std::env::var("CQLSH_TEST_SSL_CA_PATH") {
        rc.push_str(&format!("\n[ssl]\ncertfile = {ca}\n"));
        cmd.arg("--ssl");
    }
    std::fs::write(&cqlshrc, rc).unwrap();
    cmd.args(["--cqlshrc", cqlshrc.to_str().unwrap()]);
    (cmd, dir)
}

/// Run `cql` as `user`/`pass` with `-e`.
fn run_as(
    scylla: &ScyllaContainer,
    user: &str,
    pass: &str,
    cql: &str,
) -> assert_cmd::assert::Assert {
    let (mut cmd, _dir) = cmd_with_rc(scylla, "");
    cmd.args(["-u", user, "-p", pass, "-e", cql]).assert()
}

fn admin_execute_cql(scylla: &ScyllaContainer, cql: &str) -> assert_cmd::assert::Assert {
    run_as(scylla, &admin_user(), &admin_pass(), cql)
}

/// Create a login role (idempotent) and return its name.
fn create_role(scylla: &ScyllaContainer, name: &str, pass: &str) -> String {
    admin_execute_cql(
        scylla,
        &format!("CREATE ROLE IF NOT EXISTS {name} WITH PASSWORD = '{pass}' AND LOGIN = true;"),
    )
    .success();
    admin_execute_cql(
        scylla,
        &format!("GRANT SELECT ON KEYSPACE system TO {name};"),
    )
    .success();
    name.to_string()
}

fn bad_credentials_error(scylla: &ScyllaContainer) -> String {
    let addr = format!("{}:{}", scylla.host, scylla.port);
    format!(
        "('Unable to connect to any servers', {{'{addr}': AuthenticationFailed('Failed to \
         authenticate to {addr}: Error from server: code=0100 [Bad credentials] \
         message=\"Username and/or password are incorrect\"')}})"
    )
}

#[test]
#[ignore = "requires Docker"]
fn connect_with_user_and_password_flags() {
    let scylla = get_scylla();
    let user = create_role(scylla, "flaguser", "flagpass");

    run_as(scylla, &user, "flagpass", "SELECT key FROM system.local;")
        .success()
        .stdout(predicate::str::contains("local"));
}

#[test]
#[ignore = "requires Docker"]
fn connect_with_cqlshrc_credentials() {
    let scylla = get_scylla();
    let user = create_role(scylla, "rcuser", "rcpass");

    let (mut cmd, _dir) = cmd_with_rc(
        scylla,
        &format!("[authentication]\nusername = {user}\npassword = rcpass\n"),
    );
    cmd.args(["-e", "SELECT key FROM system.local;"])
        .assert()
        .success()
        .stdout(predicate::str::contains("local"));
}

#[test]
#[ignore = "requires Docker"]
fn cli_password_overrides_cqlshrc() {
    let scylla = get_scylla();
    let user = create_role(scylla, "rcuser", "rcpass");

    let (mut cmd, _dir) = cmd_with_rc(
        scylla,
        &format!("[authentication]\nusername = {user}\npassword = stale\n"),
    );
    cmd.args(["-p", "rcpass", "-e", "SELECT key FROM system.local;"])
        .assert()
        .success()
        .stdout(predicate::str::contains("local"));
}

#[test]
#[ignore = "requires Docker"]
fn wrong_password_rejected() {
    let scylla = get_scylla();

    run_as(
        scylla,
        &admin_user(),
        "wrongpassword",
        "SELECT key FROM system.local;",
    )
    .failure()
    .stderr(predicate::str::contains(format!(
        "Connection error: {}",
        bad_credentials_error(scylla)
    )));
}

#[test]
#[ignore = "requires Docker"]
fn unknown_user_rejected() {
    let scylla = get_scylla();

    // Scylla does not tell an unknown user from a wrong password.
    run_as(
        scylla,
        "no_such_user_190",
        "whatever",
        "SELECT key FROM system.local;",
    )
    .failure()
    .stderr(predicate::str::contains(bad_credentials_error(scylla)));
}

#[test]
#[ignore = "requires Docker"]
fn missing_credentials_rejected() {
    let scylla = get_scylla();
    let addr = format!("{}:{}", scylla.host, scylla.port);

    let (mut cmd, _dir) = cmd_with_rc(scylla, "");
    cmd.args(["-e", "SELECT key FROM system.local;"])
        .assert()
        .failure()
        .stderr(predicate::str::contains(format!(
            "{{'{addr}': AuthenticationFailed('Remote end requires authentication')}}"
        )));
}

/// `-u` without `-p` asks `Password: ` like Python's getpass. Without a
/// terminal both read the answer from stdin, which makes it testable here.
/// The no-echo terminal path needs a real TTY and is not covered.
#[test]
#[ignore = "requires Docker"]
fn password_prompt_when_only_username_given() {
    let scylla = get_scylla();
    let user = create_role(scylla, "promptuser", "promptpass");

    let (mut cmd, _dir) = cmd_with_rc(scylla, "");
    cmd.args(["-u", &user, "-e", "SELECT key FROM system.local;"])
        .write_stdin("promptpass\n")
        .assert()
        .success()
        .stderr(predicate::str::contains("Password: "))
        .stdout(predicate::str::contains("local"));
}

#[test]
#[ignore = "requires Docker"]
fn password_prompt_for_cqlshrc_username_without_password() {
    let scylla = get_scylla();
    let user = create_role(scylla, "promptuser", "promptpass");

    let (mut cmd, _dir) = cmd_with_rc(scylla, &format!("[authentication]\nusername = {user}\n"));
    cmd.args(["-e", "SELECT key FROM system.local;"])
        .write_stdin("promptpass\n")
        .assert()
        .success()
        .stderr(predicate::str::contains("Password: "))
        .stdout(predicate::str::contains("local"));
}

#[test]
#[ignore = "requires Docker"]
fn non_admin_denied_without_grant() {
    let scylla = get_scylla();
    let user = create_role(scylla, "noperm", "noperm");

    run_as(
        scylla,
        &user,
        "noperm",
        "CREATE KEYSPACE denied_ks WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};",
    )
    .failure()
    .stderr(predicate::str::contains("Unauthorized"));
}

/// LOGIN really switches the user: the admin may create a keyspace, the
/// unprivileged user it logs in as may not.
#[test]
#[ignore = "requires Docker"]
fn login_switches_user() {
    let scylla = get_scylla();
    let user = create_role(scylla, "loginuser", "loginpass");

    admin_execute_cql(
        scylla,
        &format!(
            "LOGIN {user} 'loginpass'; \
             CREATE KEYSPACE login_denied_ks WITH replication = \
             {{'class': 'SimpleStrategy', 'replication_factor': 1}};"
        ),
    )
    .failure()
    .stderr(predicate::str::contains("Unauthorized"))
    .stderr(predicate::str::contains(user));
}

#[test]
#[ignore = "requires Docker"]
fn login_wrong_password_keeps_session() {
    let scylla = get_scylla();

    admin_execute_cql(
        scylla,
        &format!(
            "LOGIN {} 'wrongpassword'; SELECT key FROM system.local;",
            admin_user()
        ),
    )
    .failure()
    .stderr(predicate::str::contains(bad_credentials_error(scylla)))
    .stdout(predicate::str::contains("local"));
}

/// Interactive LOGIN (REPL path, forced with --tty) strips the quotes around
/// the password.
#[test]
#[ignore = "requires Docker"]
fn repl_login_with_quoted_password() {
    let scylla = get_scylla();
    let user = create_role(scylla, "repluser", "replpass");

    let (mut cmd, _dir) = cmd_with_rc(scylla, "");
    cmd.args([
        "-u",
        &admin_user(),
        "-p",
        &admin_pass(),
        "--tty",
        "--no-color",
    ])
    .write_stdin(format!(
        "LOGIN {user} 'replpass';\n\
             CREATE KEYSPACE repl_denied_ks WITH replication = \
             {{'class': 'SimpleStrategy', 'replication_factor': 1}};\n"
    ))
    .assert()
    .stderr(predicate::str::contains("AuthenticationFailed").not())
    .stderr(predicate::str::contains("Unauthorized"));
}

/// Interactive LOGIN without a password prompts for it.
#[test]
#[ignore = "requires Docker"]
fn repl_login_prompts_for_password() {
    let scylla = get_scylla();
    let user = create_role(scylla, "repluser", "replpass");

    let (mut cmd, _dir) = cmd_with_rc(scylla, "");
    cmd.args([
        "-u",
        &admin_user(),
        "-p",
        &admin_pass(),
        "--tty",
        "--no-color",
    ])
    .write_stdin(format!(
        "LOGIN {user};\nreplpass\n\
             CREATE KEYSPACE repl_denied_ks WITH replication = \
             {{'class': 'SimpleStrategy', 'replication_factor': 1}};\n"
    ))
    .assert()
    .stderr(predicate::str::contains("Password: "))
    .stderr(predicate::str::contains("AuthenticationFailed").not())
    .stderr(predicate::str::contains("Unauthorized"));
}
