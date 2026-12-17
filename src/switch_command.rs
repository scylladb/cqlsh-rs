//! Shared ON/OFF handling for shell switch commands (`TRACING`, `EXPAND`).
//!
//! Port of Python cqlsh's `SwitchCommand.execute`, so both the interactive
//! REPL and the non-interactive executor print the same messages as Python.

/// Where a switch command's message is printed.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum SwitchStream {
    /// Normal confirmation or status message.
    Stdout,
    /// "already enabled" / "not enabled": Python prints these with `printerr`.
    Stderr,
}

/// Result of running a switch command.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SwitchOutcome {
    /// The state after the command.
    pub state: bool,
    /// The message to print.
    pub message: String,
    /// Where to print `message`.
    pub stream: SwitchStream,
}

/// Parse `<COMMAND>`, `<COMMAND> ON` or `<COMMAND> OFF`.
///
/// `upper` must already be trimmed, uppercased and stripped of its trailing `;`.
/// Returns `None` if `upper` is not this command, `Some(None)` for the bare
/// command and `Some(Some(on))` for `ON`/`OFF`.
pub fn parse_switch(upper: &str, command: &str) -> Option<Option<bool>> {
    let rest = upper.strip_prefix(command)?;
    if rest.is_empty() {
        return Some(None);
    }
    if !rest.starts_with(char::is_whitespace) {
        return None;
    }
    match rest.trim() {
        "ON" => Some(Some(true)),
        "OFF" => Some(Some(false)),
        _ => None,
    }
}

/// Apply a switch command to `state`, mirroring Python's `SwitchCommand.execute`.
///
/// `command` is the keyword (`"TRACING"`), `description` the human-readable name
/// (`"Tracing"`), and `requested` the parsed switch (`None` for the bare command).
pub fn execute_switch(
    command: &str,
    description: &str,
    state: bool,
    requested: Option<bool>,
) -> SwitchOutcome {
    let (state, message, stream) = match (requested, state) {
        // Python omits the trailing period on this one message.
        (None, true) => (
            true,
            format!("{description} is currently enabled. Use {command} OFF to disable"),
            SwitchStream::Stdout,
        ),
        (None, false) => (
            false,
            format!("{description} is currently disabled. Use {command} ON to enable."),
            SwitchStream::Stdout,
        ),
        (Some(true), true) => (
            true,
            format!("{description} is already enabled. Use {command} OFF to disable."),
            SwitchStream::Stderr,
        ),
        (Some(true), false) => (
            true,
            format!("Now {description} is enabled"),
            SwitchStream::Stdout,
        ),
        (Some(false), false) => (
            false,
            format!("{description} is not enabled."),
            SwitchStream::Stderr,
        ),
        (Some(false), true) => (
            false,
            format!("Disabled {description}."),
            SwitchStream::Stdout,
        ),
    };
    SwitchOutcome {
        state,
        message,
        stream,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn run(
        command: &str,
        description: &str,
        state: bool,
        requested: Option<bool>,
    ) -> SwitchOutcome {
        execute_switch(command, description, state, requested)
    }

    #[test]
    fn parse_bare_on_off() {
        assert_eq!(parse_switch("TRACING", "TRACING"), Some(None));
        assert_eq!(parse_switch("TRACING ON", "TRACING"), Some(Some(true)));
        assert_eq!(parse_switch("TRACING OFF", "TRACING"), Some(Some(false)));
        assert_eq!(parse_switch("EXPAND   ON", "EXPAND"), Some(Some(true)));
    }

    #[test]
    fn parse_rejects_other_input() {
        assert_eq!(parse_switch("EXPANDED", "EXPAND"), None);
        assert_eq!(parse_switch("TRACING MAYBE", "TRACING"), None);
        assert_eq!(parse_switch("SELECT 1", "TRACING"), None);
    }

    #[test]
    fn tracing_status_disabled_keeps_state() {
        let out = run("TRACING", "Tracing", false, None);
        assert!(!out.state);
        assert_eq!(
            out.message,
            "Tracing is currently disabled. Use TRACING ON to enable."
        );
        assert_eq!(out.stream, SwitchStream::Stdout);
    }

    #[test]
    fn tracing_status_enabled_keeps_state() {
        let out = run("TRACING", "Tracing", true, None);
        assert!(out.state);
        assert_eq!(
            out.message,
            "Tracing is currently enabled. Use TRACING OFF to disable"
        );
        assert_eq!(out.stream, SwitchStream::Stdout);
    }

    #[test]
    fn tracing_on() {
        let out = run("TRACING", "Tracing", false, Some(true));
        assert!(out.state);
        assert_eq!(out.message, "Now Tracing is enabled");
        assert_eq!(out.stream, SwitchStream::Stdout);
    }

    #[test]
    fn tracing_on_when_already_on() {
        let out = run("TRACING", "Tracing", true, Some(true));
        assert!(out.state);
        assert_eq!(
            out.message,
            "Tracing is already enabled. Use TRACING OFF to disable."
        );
        assert_eq!(out.stream, SwitchStream::Stderr);
    }

    #[test]
    fn tracing_off_when_on() {
        let out = run("TRACING", "Tracing", true, Some(false));
        assert!(!out.state);
        assert_eq!(out.message, "Disabled Tracing.");
        assert_eq!(out.stream, SwitchStream::Stdout);
    }

    #[test]
    fn tracing_off_when_off() {
        let out = run("TRACING", "Tracing", false, Some(false));
        assert!(!out.state);
        assert_eq!(out.message, "Tracing is not enabled.");
        assert_eq!(out.stream, SwitchStream::Stderr);
    }

    #[test]
    fn expand_messages() {
        let cases = [
            (
                false,
                None,
                false,
                "Expanded output is currently disabled. Use EXPAND ON to enable.",
                SwitchStream::Stdout,
            ),
            (
                true,
                None,
                true,
                "Expanded output is currently enabled. Use EXPAND OFF to disable",
                SwitchStream::Stdout,
            ),
            (
                false,
                Some(true),
                true,
                "Now Expanded output is enabled",
                SwitchStream::Stdout,
            ),
            (
                true,
                Some(true),
                true,
                "Expanded output is already enabled. Use EXPAND OFF to disable.",
                SwitchStream::Stderr,
            ),
            (
                true,
                Some(false),
                false,
                "Disabled Expanded output.",
                SwitchStream::Stdout,
            ),
            (
                false,
                Some(false),
                false,
                "Expanded output is not enabled.",
                SwitchStream::Stderr,
            ),
        ];
        for (state, requested, new_state, message, stream) in cases {
            let out = run("EXPAND", "Expanded output", state, requested);
            assert_eq!(out.state, new_state, "{state} {requested:?}");
            assert_eq!(out.message, message);
            assert_eq!(out.stream, stream);
        }
    }
}
