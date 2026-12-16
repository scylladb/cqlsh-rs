window.BENCHMARK_DATA = {
  "lastUpdate": 1797458098609,
  "repoUrl": "https://github.com/scylladb/cqlsh-rs",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "c4b474f33d9eb3e39a1e2904323ad78072ec882f",
          "message": "docs(plans): add SP17 — embedded AI assistant help plan\n\nAdd comprehensive plan for embedding Qwen2.5-Coder-0.5B into cqlsh-rs\nfor offline CQL error diagnostics via --ai-help flag. Covers model\nselection, inference engine (llama-cpp-2), distribution/caching strategy,\nprompt engineering, UX, resource management, and phased implementation.\n\nhttps://claude.ai/code/session_016AR2GzCPyLuko2smjcishH",
          "timestamp": "2026-03-15T01:32:16+02:00",
          "tree_id": "96fd860a5ec5e96ee1eb69e6098b26c1975d6c55",
          "url": "https://github.com/fruch/cqlsh-rs/commit/c4b474f33d9eb3e39a1e2904323ad78072ec882f"
        },
        "date": 1773531538254,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16673,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 18325,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 20223,
            "range": "± 559",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 19298,
            "range": "± 251",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 19001,
            "range": "± 597",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 34928,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2872,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6222,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44177,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5500,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12584,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 51961,
            "range": "± 942",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 94113,
            "range": "± 345",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 528,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 591,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1112,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1330,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14662,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 52925,
            "range": "± 180",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 21805,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 100495,
            "range": "± 635",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "81bfcab2b79848fc231896f34f82ea1afdd9f824",
          "message": "fix(driver): add debug logging for value conversion and remove redundant error context\n\n- Add tracing::debug! in row conversion loop to log each ScyllaCqlValue\n  variant before conversion, aiding diagnosis of empty column values\n- Add tracing::warn! for unhandled ScyllaCqlValue variants in catch-all\n- Remove redundant .context(\"executing CQL query\") from execute_unpaged\n  — the driver error from ScyllaDB is already descriptive\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-15T01:32:25+02:00",
          "tree_id": "643329880aa01fdae382e1540331d1de4100f050",
          "url": "https://github.com/fruch/cqlsh-rs/commit/81bfcab2b79848fc231896f34f82ea1afdd9f824"
        },
        "date": 1773531539622,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 14854,
            "range": "± 288",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 16940,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 18915,
            "range": "± 602",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 17326,
            "range": "± 294",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 17458,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 31390,
            "range": "± 220",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2772,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6082,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 43747,
            "range": "± 1328",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5108,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12847,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 51956,
            "range": "± 917",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 103126,
            "range": "± 898",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 291,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 341,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1104,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 519,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 9089,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 45937,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 18650,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 90539,
            "range": "± 308",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "4c6cfed451fb02e8175b37eb440044903e760819",
          "message": "fix(ci): save current ref before orphan checkout for gh-pages creation\n\ngit checkout - fails after --orphan because the previous branch ref is\nlost. Save HEAD before and checkout the commit SHA after pushing.\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-15T01:51:29+02:00",
          "tree_id": "f77d6921eebfe8ad03f5394d5f212e0658c8a960",
          "url": "https://github.com/fruch/cqlsh-rs/commit/4c6cfed451fb02e8175b37eb440044903e760819"
        },
        "date": 1773532671059,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 14828,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 16774,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 18823,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 17171,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 17320,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 33990,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2690,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 5840,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 41849,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5141,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12814,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 52247,
            "range": "± 247",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 97385,
            "range": "± 728",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 294,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 345,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1101,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 520,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 8932,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 45304,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 18414,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 89166,
            "range": "± 316",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "ad69387e832a5db060547c8758df443a64de964f",
          "message": "feat(hooks): add SessionStart hook to install gh CLI for Claude web\n\nAdds a Claude Code SessionStart hook that automatically installs the\nGitHub CLI (gh) when it's not available in the environment. This ensures\ngh commands work in Claude Code web sessions.\n\nhttps://claude.ai/code/session_01EmWYLFqv1L5jVYs9hu8RtU",
          "timestamp": "2026-03-15T22:05:13+02:00",
          "tree_id": "6ddd70b1de0e52a333b54d36d056cb9af6125942",
          "url": "https://github.com/fruch/cqlsh-rs/commit/ad69387e832a5db060547c8758df443a64de964f"
        },
        "date": 1773605508269,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16850,
            "range": "± 308",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 19873,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 20502,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 19403,
            "range": "± 245",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 19923,
            "range": "± 279",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 38339,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2859,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6087,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 43686,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5371,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12412,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 50595,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 93656,
            "range": "± 2418",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 524,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 583,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1107,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1326,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14522,
            "range": "± 241",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 52267,
            "range": "± 171",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 22571,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 98039,
            "range": "± 1087",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "d83e720ce15250ec46033eadffa740115ae753b5",
          "message": "fix(parser): address review findings — O(n) incremental scanning and missing tests\n\nRewrites the parser to fix all P0/P1 issues identified in code review:\n\nP0: O(n²) re-scanning → truly incremental via scan_offset tracking.\n  - State (LexState, block_comment_depth) is preserved across feed_line\n    calls instead of being reset and re-scanned from position 0.\n  - Total work is now O(n) over the parser's lifetime.\n\nP1: Eliminated buffer.clone() and Vec<char> allocations.\n  - Uses byte-offset scanning with decode_char_at() instead of\n    collecting into Vec<char> (4x memory inflation for ASCII).\n  - No buffer clone; scans in-place and compacts only on Complete.\n\nP1: strip_comments now handles nested block comments.\n  - Consistent with the main lexer's block_comment_depth tracking.\n\nAPI improvements:\n  - #[must_use] on ParseResult, InputKind, new(), is_empty(), is_shell_command\n  - #[default] on LexState::Normal, derive Default for StatementParser\n  - Added remaining() accessor (replaces direct buffer field access)\n  - classify_input delegates to is_shell_command (removes duplication)\n  - is_shell_command now handles trailing semicolons\n\nNew tests (14 added, 52 total):\n  - nested_block_comments, nested_block_comments_stripped\n  - block_comment_across_feed_lines\n  - line_comment_then_statement_across_lines\n  - reuse_after_complete, reuse_after_complete_multiline\n  - unterminated_string_blocks_semicolon\n  - unterminated_block_comment_blocks_semicolon\n  - backslash_in_string_is_literal\n  - empty_dollar_quote\n  - classify_shell_command_with_semicolon\n  - shell_command_with_semicolon\n  - parse_batch_only_comments\n  - incremental_scan_preserves_state_across_lines\n\nhttps://claude.ai/code/session_01Y7qFwwx57pSsc9FnZYvgnZ",
          "timestamp": "2026-03-15T23:27:32+02:00",
          "tree_id": "fc58e1bbdb21218aac80c5d0cbb7ebfb45964a27",
          "url": "https://github.com/fruch/cqlsh-rs/commit/d83e720ce15250ec46033eadffa740115ae753b5"
        },
        "date": 1773610424974,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16817,
            "range": "± 576",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 18714,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 20033,
            "range": "± 169",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 19224,
            "range": "± 365",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 19641,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 37928,
            "range": "± 338",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2887,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6077,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44332,
            "range": "± 426",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5447,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12555,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 51932,
            "range": "± 328",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 96660,
            "range": "± 1399",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 534,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 581,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1110,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1320,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14670,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 52534,
            "range": "± 358",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 21671,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 98712,
            "range": "± 612",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "67e0952d36b31a991c950a5866db1fc33734f9a8",
          "message": "fix: address all 9 bugs from PR22 manual testing\n\nBUG-1: DESCRIBE TABLES lists all keyspaces with grouped tables\nBUG-2: Tabular output with proper column widths and separators\nBUG-3: EXPAND ON/OFF with vertical format matching Python cqlsh\nBUG-4: SOURCE command dispatches shell commands correctly\nBUG-5: Multi-line paste splits lines before processing\nBUG-6: Error messages use category-aware formatting (SyntaxError, etc.)\nBUG-7: Inline comment after semicolon no longer enters continuation\nBUG-8: Bare ;; no longer enters continuation prompt loop\nBUG-9: Banner shows ScyllaDB version when connected to ScyllaDB\n\nAdds error module, ScyllaDB version detection in driver/session,\nand rewrites REPL output formatting. 35 new unit tests.\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-17T02:16:48+02:00",
          "tree_id": "6a822422f74569459c960e0c57ec3d34d66d51f1",
          "url": "https://github.com/fruch/cqlsh-rs/commit/67e0952d36b31a991c950a5866db1fc33734f9a8"
        },
        "date": 1773707033803,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16595,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 18884,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 19898,
            "range": "± 187",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 19100,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 19536,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 37747,
            "range": "± 330",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2782,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6157,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 43860,
            "range": "± 271",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5382,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12527,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 51002,
            "range": "± 260",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 95188,
            "range": "± 266",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 559,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 612,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1154,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1326,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14785,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 52796,
            "range": "± 309",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 22240,
            "range": "± 206",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 98995,
            "range": "± 621",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "e5a23cfbc4d451addd2083bb5054595d67aea2e3",
          "message": "chore: add .worktrees/ to .gitignore\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-25T17:28:32+02:00",
          "tree_id": "4dfba55ed64572e64963e56fd68e54425d5b4fbf",
          "url": "https://github.com/fruch/cqlsh-rs/commit/e5a23cfbc4d451addd2083bb5054595d67aea2e3"
        },
        "date": 1774452966028,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16514,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 18532,
            "range": "± 560",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 19621,
            "range": "± 368",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 18911,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 19294,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 37703,
            "range": "± 414",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2781,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6114,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44388,
            "range": "± 2502",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5382,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12623,
            "range": "± 391",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 51823,
            "range": "± 416",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 94796,
            "range": "± 685",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 543,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 602,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1124,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1331,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14544,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 53086,
            "range": "± 568",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 21556,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 97783,
            "range": "± 425",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "48891954bf323e6ff378844edc132cf01da76e93",
          "message": "feat(pager): replace MORE prompt with sapling-streampager\n\nReplace the simple ---MORE--- forward-only pagination with\nsapling-streampager, a pure-Rust pager using termwiz for ANSI-aware\nrendering. Features:\n- Vertical scrolling (up/down arrows)\n- Horizontal scrolling for wide tables (left/right arrows)\n- Regex search with /pattern\n- Correct ANSI color handling during scroll\n- Hybrid mode: prints directly if output fits the screen\n- Column names shown in pager title for context while scrolling\n- Max column width (40 chars) with cell wrapping for readability\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-25T23:33:58+02:00",
          "tree_id": "caf5987311d0955e63a6244e9340cd8775d5482b",
          "url": "https://github.com/fruch/cqlsh-rs/commit/48891954bf323e6ff378844edc132cf01da76e93"
        },
        "date": 1774474911112,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 14723,
            "range": "± 394",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 16903,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 18212,
            "range": "± 272",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 17226,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 17346,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 34372,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2659,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 5882,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 42477,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5146,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12902,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 51893,
            "range": "± 338",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 97371,
            "range": "± 1092",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 291,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 341,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1092,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 528,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 8955,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 45967,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 18502,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 90139,
            "range": "± 269",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "e9719b363afef84fff2aa5a2e160d56c7e7b6584",
          "message": "docs(progress): update progress tracking and integrate into development workflow\n\n- Update progress.json to reflect reality: Phase 1 (15/15), Phase 2\n  (22/22), Phase 3 (21/21) all completed — was stuck at Phase 1 (5/15)\n- Fix progress.yml GitHub Action: trigger on push to main instead of\n  PR merge, since this repo uses direct pushes (all PRs show merged=false)\n- Add Step 5b to development-process skill: mandatory progress.json\n  update after completing tasks, with detailed instructions\n- Add progress scope and tracking reminder to conventional-commit skill\n- Add progress tracking section to CLAUDE.md as a key convention\n- Add progress.json reminder to create-implementation-plan skill\n- Regenerate progress-roadmap.svg (now shows 54% complete)\n\nhttps://claude.ai/code/session_01Sks9pNgaYb8jBb8oNGbfee",
          "timestamp": "2026-03-25T23:51:45+02:00",
          "tree_id": "25297d5804f6978a2cd40a53813ae422b025b29f",
          "url": "https://github.com/fruch/cqlsh-rs/commit/e9719b363afef84fff2aa5a2e160d56c7e7b6584"
        },
        "date": 1774475977857,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16763,
            "range": "± 361",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 18613,
            "range": "± 433",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 20973,
            "range": "± 359",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 19093,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 19074,
            "range": "± 203",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 35942,
            "range": "± 314",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2859,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6317,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 42629,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5657,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12494,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 50710,
            "range": "± 839",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 94372,
            "range": "± 543",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 604,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 659,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1211,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1467,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 16316,
            "range": "± 231",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 53178,
            "range": "± 312",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 22173,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 93031,
            "range": "± 401",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "c4b474f33d9eb3e39a1e2904323ad78072ec882f",
          "message": "docs(plans): add SP17 — embedded AI assistant help plan\n\nAdd comprehensive plan for embedding Qwen2.5-Coder-0.5B into cqlsh-rs\nfor offline CQL error diagnostics via --ai-help flag. Covers model\nselection, inference engine (llama-cpp-2), distribution/caching strategy,\nprompt engineering, UX, resource management, and phased implementation.\n\nhttps://claude.ai/code/session_016AR2GzCPyLuko2smjcishH",
          "timestamp": "2026-03-15T01:32:16+02:00",
          "tree_id": "96fd860a5ec5e96ee1eb69e6098b26c1975d6c55",
          "url": "https://github.com/fruch/cqlsh-rs/commit/c4b474f33d9eb3e39a1e2904323ad78072ec882f"
        },
        "date": 1774476320740,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16980,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 18783,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 20318,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 18893,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 19157,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 37913,
            "range": "± 238",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2873,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6103,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 43926,
            "range": "± 208",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5319,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12343,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 51234,
            "range": "± 352",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 93478,
            "range": "± 1711",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 532,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 586,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1121,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1340,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14604,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 52234,
            "range": "± 530",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 21991,
            "range": "± 286",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 98411,
            "range": "± 762",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "651b1fde4a6a57a1654ced9e352e1b2da85fc7d0",
          "message": "docs: add benchmark links to GitHub Actions workflow in README\n\nAdd clickable links for benchmark workflow runs and Criterion report\nartifacts so users can easily navigate to CI benchmark results.\n\nhttps://claude.ai/code/session_01HwgGQJeLayBZbniRhAXKBB",
          "timestamp": "2026-03-26T00:09:54+02:00",
          "tree_id": "28d74436bdea8fd6243c1a7eb6ceeb077094f22d",
          "url": "https://github.com/fruch/cqlsh-rs/commit/651b1fde4a6a57a1654ced9e352e1b2da85fc7d0"
        },
        "date": 1774477073334,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 15995,
            "range": "± 410",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 17801,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 19410,
            "range": "± 277",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 18372,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 18178,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 37046,
            "range": "± 1030",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2778,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6189,
            "range": "± 173",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44901,
            "range": "± 260",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5545,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12705,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 51880,
            "range": "± 288",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 97116,
            "range": "± 697",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 555,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 607,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1146,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1327,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14718,
            "range": "± 257",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 53784,
            "range": "± 235",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 20963,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 100241,
            "range": "± 1423",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f8f2d8a38ae7a8f3e5c0168507f6e1973e223a84",
          "message": "feat(cli): integrate --tty, --encoding, --cqlversion, --protocol-version flags\n\n- --tty: forces TTY behavior (pager, color) even when stdout is piped\n- --encoding: displayed in UNICODE command, logged in debug mode\n- --cqlversion: logged in debug mode (scylla-rs auto-negotiates)\n- --protocol-version: logged in debug mode (scylla-rs auto-negotiates)\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-26T08:32:54+02:00",
          "tree_id": "ba30a191afcd4fad712592d5a7c4187cbb184561",
          "url": "https://github.com/fruch/cqlsh-rs/commit/f8f2d8a38ae7a8f3e5c0168507f6e1973e223a84"
        },
        "date": 1774507245634,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16203,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 18283,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 19516,
            "range": "± 363",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 18837,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 18797,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 37519,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2781,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6094,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44222,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5415,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12620,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 51579,
            "range": "± 1787",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 95465,
            "range": "± 510",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 494,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 547,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1086,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1317,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14738,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 52898,
            "range": "± 770",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 21429,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 98380,
            "range": "± 552",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "303eec32718f6cd0e1e09cba2eeaca17c7cb0361",
          "message": "docs(plan): add SP19 test gap analysis — Python cqlsh vs cqlsh-rs\n\nComprehensive comparison of Python cqlsh test suites (scylla-cqlsh\nunit tests + scylla-dtest integration tests) against cqlsh-rs coverage.\n\nKey findings:\n- 0 integration tests in cqlsh-rs (Python has 80+)\n- Missing: escape sequences (25 tests), Unicode (5), auth (17),\n  output comparison (25+), COPY integration (35+), LOGIN (4)\n- 8-phase implementation plan to close gaps (Phases 1-8)\n- Target: 500+ tests (from current 327)\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-26T13:24:24+02:00",
          "tree_id": "d2797d7bf03f5925f6bc846577aca5ca00690505",
          "url": "https://github.com/fruch/cqlsh-rs/commit/303eec32718f6cd0e1e09cba2eeaca17c7cb0361"
        },
        "date": 1774524744558,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16257,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 18522,
            "range": "± 396",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 19207,
            "range": "± 375",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 19104,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 18929,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 37653,
            "range": "± 237",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2896,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6094,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 45155,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5374,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12670,
            "range": "± 208",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 52276,
            "range": "± 201",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 96880,
            "range": "± 873",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 539,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 593,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1124,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1318,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14531,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 53280,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 21193,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 96943,
            "range": "± 552",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "139b8a09fd8e01f9b869955ecc7b6d372674ab82",
          "message": "test(SP19): add integration test infrastructure with testcontainers-rs\n\nSet up SP19 Phase 1-2: integration test infrastructure using\ntestcontainers-rs with ScyllaDB and 19 core integration tests covering\nCRUD, DDL, BATCH, USE, UUID, TRUNCATE, data types, collections,\nnull/empty values, SHOW commands, and --no-color flag verification.\n\n- Add testcontainers (blocking) dev-dependency\n- Create tests/integration/ with shared helpers (container singleton,\n  cqlsh command execution, keyspace management)\n- Add 19 integration tests (all #[ignore = \"requires Docker\"])\n- Add integration test CI job to GitHub Actions\n- Update progress.json for Phase 5 start\n\nhttps://claude.ai/code/session_01FuJ98bXntPXqoZqyTanq4c",
          "timestamp": "2026-03-26T13:46:49+02:00",
          "tree_id": "9b99cf8796e19887cb61d9f0f922f67049132aa6",
          "url": "https://github.com/fruch/cqlsh-rs/commit/139b8a09fd8e01f9b869955ecc7b6d372674ab82"
        },
        "date": 1774526161491,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16444,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 18272,
            "range": "± 240",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 20543,
            "range": "± 358",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 19194,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 19011,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 37678,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2787,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6134,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 45027,
            "range": "± 393",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5403,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12625,
            "range": "± 364",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 52600,
            "range": "± 295",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 97785,
            "range": "± 644",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 528,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 582,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1117,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1084,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 12879,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 51636,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 21661,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 96726,
            "range": "± 1123",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "b2d4fbd282764815bcea7468111269e119ff09b8",
          "message": "feat(copy): COPY TO/FROM with CSV export and import\n\nCOPY TO: export table data to CSV file or STDOUT with 15 options\n(delimiter, quote, escape, header, null, datetime format, precision,\nbool style, page size, max output, progress reporting).\n\nCOPY FROM: import CSV data with 14 options (chunk size, batch size,\nprepared statements, TTL, max attempts, error limits, error file,\ningest rate, progress reporting, STDIN mode).\n\nAlso fix colorizer: don't highlight words after dot as keywords\n(e.g., test_ks.users no longer highlights 'users' as keyword).\n\n24 unit tests for COPY parsing and value formatting.\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-26T13:47:44+02:00",
          "tree_id": "b070a6d45fdb550bfb2e3deddbdee35ff38402fd",
          "url": "https://github.com/fruch/cqlsh-rs/commit/b2d4fbd282764815bcea7468111269e119ff09b8"
        },
        "date": 1774526235644,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 15993,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 17854,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 20394,
            "range": "± 1339",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 18560,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 19291,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 36843,
            "range": "± 247",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2779,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6207,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44493,
            "range": "± 156",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5459,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12776,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 51149,
            "range": "± 779",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 95863,
            "range": "± 663",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 545,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 596,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1130,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1339,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14650,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 53347,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 22000,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 99515,
            "range": "± 599",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude",
            "username": "claude"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "1fc728166ba46c158815a33b3a5eb04c3be5fbd3",
          "message": "docs: update inline status markers across all SP01-SP19 plan documents\n\n- SP1-SP4: Change \"IN PROGRESS\" → \"COMPLETED\" with completion context\n- SP5-SP6: Add missing status lines, mark as COMPLETED\n- SP7: Add \"PARTIALLY COMPLETE\" status (19/25+ commands done)\n- SP8: Add \"PARTIALLY COMPLETE\" status (COPY TO done, COPY FROM pending)\n- SP9: Add \"COMPLETED\" status, check off all acceptance criteria\n- SP10: Add \"IN PROGRESS\" status (327 tests, infra pending)\n- SP11: Add \"IN PROGRESS\" status (startup benchmarks done)\n- SP12: Add \"NOT STARTED\" status\n- SP14-SP15: Add \"NOT STARTED\" status\n- SP16: Add \"COMPLETED\" status (fixes incorporated)\n- SP17-SP18: Add \"NOT STARTED\" status (post-v1)\n- SP19: Add \"IN PROGRESS\" status (analysis done, execution pending)\n- Check off completed acceptance criteria and research deliverables\n\nhttps://claude.ai/code/session_01QhVfCKDR6KRjKPdsJdEoxm",
          "timestamp": "2026-03-26T19:38:40+02:00",
          "tree_id": "9bf23f34e71d9da89a800d24a1c6ea0de20e15b0",
          "url": "https://github.com/fruch/cqlsh-rs/commit/1fc728166ba46c158815a33b3a5eb04c3be5fbd3"
        },
        "date": 1774547325344,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 15940,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 17965,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 20165,
            "range": "± 460",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 19462,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 18917,
            "range": "± 351",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 37873,
            "range": "± 174",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2807,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6115,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44856,
            "range": "± 187",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5434,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12416,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 50857,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 94628,
            "range": "± 442",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 511,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 576,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1100,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1340,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14592,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 53627,
            "range": "± 911",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 21329,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 99546,
            "range": "± 8259",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "254ffc632b606b591819e1c6bbe4587f14b04f79",
          "message": "fix(clippy): fix Rust 1.94 clippy warnings in copy.rs\n\n- Use .is_multiple_of() instead of manual % == 0 checks\n- Remove needless & in slice comparison\n- Collapse nested if statements\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-26T20:03:14+02:00",
          "tree_id": "34afe2b46fe3e27d746b34aa05c0c8a37589ba20",
          "url": "https://github.com/fruch/cqlsh-rs/commit/254ffc632b606b591819e1c6bbe4587f14b04f79"
        },
        "date": 1774548787808,
        "tool": "cargo",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 15985,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_only",
            "value": 18078,
            "range": "± 264",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/host_and_port",
            "value": 19515,
            "range": "± 597",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/execute_mode",
            "value": 18370,
            "range": "± 320",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/file_mode",
            "value": 18606,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "cli_parse_args/full_connection",
            "value": 37500,
            "range": "± 199",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cli_validate/valid_minimal",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2790,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6156,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 45443,
            "range": "± 249",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/0",
            "value": 5494,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/10",
            "value": 12876,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/50",
            "value": 53342,
            "range": "± 323",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_parse_scaling/certfiles/100",
            "value": 99214,
            "range": "± 322",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/all_defaults",
            "value": 532,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/cli_overrides_only",
            "value": 586,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1114,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/nonexistent_file",
            "value": 1340,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/minimal_file",
            "value": 14812,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "cqlshrc_load_file/full_file",
            "value": 54914,
            "range": "± 275",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/minimal",
            "value": 21962,
            "range": "± 441",
            "unit": "ns/iter"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 100636,
            "range": "± 382",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "5913bfc3006a1f3db24dd8cd34b0189ee895badf",
          "message": "fix(ci): remove unsupported --output-format bencher flag\n\nCriterion 0.5 doesn't support --output-format bencher. Run cargo bench\nwithout format flags and update the summary script to parse both bencher\nand Criterion's default output format.\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-28T23:43:19+03:00",
          "tree_id": "dff02b0662efbf0ab344c5379924745c2b9d9200",
          "url": "https://github.com/fruch/cqlsh-rs/commit/5913bfc3006a1f3db24dd8cd34b0189ee895badf"
        },
        "date": 1774731848117,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 52830,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 510300,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5090300,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 6698,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 3854,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 16187,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2848,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6117,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44339,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1103,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 97638,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "db826b3601a7019366593c0ec12738518103e3dd",
          "message": "feat(shell): Phase 4.1 non-interactive mode & shell improvements\n\n- Add stdin pipe/redirect detection: when stdin is not a TTY and --tty\n  is not set, skip the REPL and read CQL statements line-by-line\n- --tty flag now forces interactive REPL even when stdin is piped\n- Fix connection error exit code: 1 → 2 (distinct from CQL error = 1)\n- Suppress connection banner in stdin pipe mode\n- Extract execute_cql_reader<R: BufRead> generic, shared by -f and stdin\n- Add DEBUG/UNICODE handlers to non-interactive execution path so they\n  work correctly in -e, -f, and piped-stdin modes\n- Add 4 no-Docker CLI tests (exit code 2, --tty, stdin pipe)\n- Add 8 Docker integration tests for DEBUG, UNICODE, and stdin pipe mode\n- Update docs/progress.json: Phase 4 in_progress, 5 tasks completed\n\nCloses tasks 4.1.3, 4.1.4, 4.1.8, 4.1.9, 4.1.10\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-29T21:24:57+03:00",
          "tree_id": "144ff4c8d46ad37d8db6b435a53a4b0d6a0ea70a",
          "url": "https://github.com/fruch/cqlsh-rs/commit/db826b3601a7019366593c0ec12738518103e3dd"
        },
        "date": 1774809953859,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 51831,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 501280,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5027600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 6667,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 3786,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 16497,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2797,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6025,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 43810,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1104,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 97567,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "a3f35e6d11eba2304d1d1d5aed43630de6604c2a",
          "message": "docs(SP11): update benchmarking plan with actual CI results and optimization roadmap\n\nReplace approximate formatter/completion baseline values with actual CI measurements\n(criterion 0.5, GitHub Actions ubuntu-latest). Add Performance Analysis & Optimization\nRoadmap section with summary table and P1–P5 proposals. Mark 200× startup improvement\nacceptance criterion as confirmed.\n\nKey findings:\n- format_table/rows/100: 510 µs ✅ (under 1 ms target)\n- format_table_colored/rows/100: 1.215 ms ❌ (P1: fix color overhead)\n- Parser O(n) confirmed: 630–660 ns/stmt across 10–500 statements\n- All completion ops <40 µs ✅ (P3: phf/trie opportunity)\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-29T23:08:19+03:00",
          "tree_id": "ee79388c77df36cf1b0a8c9c18bf79baf8085b2f",
          "url": "https://github.com/fruch/cqlsh-rs/commit/a3f35e6d11eba2304d1d1d5aed43630de6604c2a"
        },
        "date": 1774816215904,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 47037,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 479100,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 4880700,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 6000,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 34442,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 347440,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 3618400,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 25643,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 25007,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 59213,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 2737,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 4,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 14784,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2725,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 5900,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 42355,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1104,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 90188,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "ccbc5c0f45a7a6c7a524d0c202cf24bf255b45e8",
          "message": "ci: fix integration tests by disabling Docker userland-proxy\n\nDocker's userland-proxy binds a host port via listen() to forward\ntraffic into the container. On GitHub Actions runners this port is\noften already in use, causing container startup to fail with\n\"address already in use\".\n\nDisabling the userland-proxy makes Docker use kernel NAT (iptables)\ninstead, eliminating the bind conflict. Also switches from nextest\nto cargo test with --test-threads=1 to guarantee the OnceLock\nsingleton container is used correctly (nextest's parallel runner\nwould spin up multiple containers).\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-29T23:53:31+03:00",
          "tree_id": "17fe2436cd21d5fbcd79cf38d5ac7c9948b7db06",
          "url": "https://github.com/fruch/cqlsh-rs/commit/ccbc5c0f45a7a6c7a524d0c202cf24bf255b45e8"
        },
        "date": 1774818926003,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 52263,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 509600,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5004900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 6832,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 38382,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 360940,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 3672300,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 29805,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 26797,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 63433,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 3731,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 16303,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2848,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6277,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 45074,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1124,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 96533,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "cfbc051d5a36f16eecd0af1b8c5d9916567f743d",
          "message": "fix(test): cache container start failure in OnceLock to prevent retry storms\n\nOnceLock::get_or_init does not cache a panic — if the init closure\npanics, the lock stays uninitialized and the next test retries from\nscratch. With --test-threads=1 this caused every one of the 63 tests\nto attempt its own container start in sequence, each leaving partial\niptables rules that blocked the next attempt with \"address already\nin use\".\n\nSwitching to OnceLock<Result<…>> ensures the error is stored on the\nfirst failure, so all subsequent tests see the cached Err immediately\nwithout touching Docker again.\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-29T23:58:48+03:00",
          "tree_id": "c777239acdedb4daa418991e99c6bca48f1d5923",
          "url": "https://github.com/fruch/cqlsh-rs/commit/cfbc051d5a36f16eecd0af1b8c5d9916567f743d"
        },
        "date": 1774819249592,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 52064,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 506660,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5049100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 6834,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 38092,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 367410,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 3686800,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 28413,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 26915,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 63873,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 3690,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 16190,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2794,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6108,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44387,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1145,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 98421,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f0774c5c18de49a0553224cc1c9ebdd435e3bbb3",
          "message": "ci(integration): work around testcontainers Docker networking failure\n\ntestcontainers-rs fails on GitHub Actions (Ubuntu 24.04 / Docker 27)\nwith \"address already in use\" when Docker's networking driver tries\nto program external connectivity, even with userland-proxy disabled.\nRoot cause not yet identified.\n\nTemporary workaround: start ScyllaDB via plain docker run in CI and\npass SCYLLA_TEST_HOST/PORT env vars; helpers.rs bypasses testcontainers\nwhen those vars are set, falling back to testcontainers for local dev.\n\nTODO: restore testcontainers-managed lifecycle once the Docker\nnetworking issue on GHA runners is understood and fixed.\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-30T00:12:44+03:00",
          "tree_id": "140e9c33a88305c434eb894d267e78ce7c961a29",
          "url": "https://github.com/fruch/cqlsh-rs/commit/f0774c5c18de49a0553224cc1c9ebdd435e3bbb3"
        },
        "date": 1774820092798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 53177,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 516240,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5070800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 6911,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 37913,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 369780,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 3727500,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 29211,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 26859,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 62885,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 3774,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 16224,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2774,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6051,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44881,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1120,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 97159,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "7815b75cb482aa5da98ab4d1ef53a7fba69cc70d",
          "message": "fix(ci): fix integration test failures and CI infrastructure\n\nCode fixes:\n- src/main.rs: print banner in -e/-f mode (Python cqlsh compat); add\n  trailing semicolon to -e input so parse_batch doesn't silently drop it\n- src/parser.rs: track BEGIN BATCH…APPLY BATCH blocks so internal\n  semicolons don't split the statement\n\nIntegration test fixes:\n- tests/integration/helpers.rs: add with_semicolon() helper so all\n  execute_cql calls normalise input; change OnceLock<ScyllaContainer> to\n  OnceLock<Result<…,String>> so a failed container start is cached and\n  never retried (prevents Docker networking storm on subsequent tests)\n- tests/integration/unicode_tests.rs: escape apostrophe as '' in CQL;\n  add graceful skip when ScyllaDB rejects non-ASCII table names\n- tests/integration/output_tests.rs: new banner and stdin-pipe tests\n- tests/integration/escape_tests.rs: minor fixes\n\nCI infrastructure:\n- .github/workflows/ci.yml: switch integration job from nextest to\n  cargo test (shared OnceLock across all tests); add --test-threads=1\n  to serialise tests; disable Docker userland-proxy to fix \"address\n  already in use\" port-forwarding errors on ubuntu-latest runners\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-30T00:19:28+03:00",
          "tree_id": "999b8b51bc804966ecea9045a2ffff0322983203",
          "url": "https://github.com/fruch/cqlsh-rs/commit/7815b75cb482aa5da98ab4d1ef53a7fba69cc70d"
        },
        "date": 1774820500130,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 54335,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 527690,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5186700,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 6966,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 38871,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 364200,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 3721400,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 27914,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 28039,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 63809,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 4192,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 4,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 16186,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2797,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6076,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44047,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1148,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 96046,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "940f113d8da90e2cd372b28e903e67051eaa5091",
          "message": "test(SP19): add DESCRIBE, COPY TO/FROM, and SSL integration tests (Phase 6)\n\nExtends the integration test suite with three new test modules:\n\n- describe_tests.rs — 18 tests covering DESCRIBE KEYSPACE(S), TABLE(S),\n  INDEX, TYPE(S), CLUSTER, SCHEMA, FULL SCHEMA, MATERIALIZED VIEW, FUNCTION,\n  AGGREGATE, not-found errors, and tables with keyword column names.\n  Merged with main's Phase 4 describe tests; duplicate test_describe_index\n  renamed to test_describe_index_on_non_pk_column.\n\n- copy_tests.rs — 7 tests for COPY TO, COPY FROM, round-trip, HEADER,\n  NULL indicator, collection types, and wrong column count. Each test probes\n  whether COPY is dispatched in -e mode (Phase 4); skips gracefully with\n  eprintln! when the server returns SyntaxException.\n\n- ssl_tests.rs — 4 tests verifying --ssl fails gracefully on a non-TLS\n  server, plain connection baseline, --ssl + auth no-panic, and\n  connect-timeout bounded.\n\nAlso updates docs/progress.json (Phase 5: 6 → 9 completed tasks).\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-30T00:34:20+03:00",
          "tree_id": "013a8e0fae1031b5700a0ef9c0b70084132412f1",
          "url": "https://github.com/fruch/cqlsh-rs/commit/940f113d8da90e2cd372b28e903e67051eaa5091"
        },
        "date": 1774821402014,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 52844,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 519760,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5169100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 7000,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 38938,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 370060,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 3744700,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 28182,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 28059,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 63740,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 4087,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 16552,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2810,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6068,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 44577,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1146,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 97069,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "e29ddd0d74995db4c3104dc7b66ec7fdddd06b33",
          "message": "feat(copy): implement COPY FROM with full type conversion and advanced options\n\nImplements Phase 1 (core) and Phase 2 (advanced) of COPY FROM:\n\n- csv_str_to_cql_value(): type-aware CSV→CQL conversion for all 25 CQL\n  types (ascii, text, varchar, int, bigint, smallint, tinyint, float,\n  double, boolean, uuid, timeuuid, timestamp, date, time, inet, blob,\n  varint, decimal, duration; collections fall back to Text passthrough)\n- cql_value_to_insert_literal(): proper CQL literal formatting for the\n  unprepared INSERT string path\n- Dual execution path: PREPAREDSTATEMENTS=true (default) uses prepared\n  statements with Vec<Option<ScyllaCqlValue>> binding; false uses string\n  INSERT\n- insert_row_with_retry(): exponential backoff up to MAXATTEMPTS\n- NUMPROCESSES: parallel inserts via futures::StreamExt::buffer_unordered\n  (no Arc/threading needed — futures borrow &CqlSession cooperatively)\n- INGESTRATE: TokenBucket rate limiter with async tokio::time::sleep\n- CHUNKSIZE buffering, TTL clause on INSERT, elapsed timing in output\n- MAXPARSEERRORS / MAXINSERTERRORS counting, ERRFILE option parsed\n- Fix ScyllaDriver::execute_prepared to actually bind values (was a stub)\n  via internal_to_scylla_cql() reverse mapping for all 25 types\n- Expose CqlSession::execute_prepared delegation\n- 41 unit tests covering csv_str_to_cql_value, option parsing, types\n- 10 integration test stubs in tests/integration/copy_from_tests.rs\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-30T00:42:59+03:00",
          "tree_id": "71e195fd0eb0e8e699747f24d4b4d4d2dff29391",
          "url": "https://github.com/fruch/cqlsh-rs/commit/e29ddd0d74995db4c3104dc7b66ec7fdddd06b33"
        },
        "date": 1774821908109,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 53481,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 520990,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5158700,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 7085,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 38260,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 362590,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 3680600,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 28634,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 26593,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 63653,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 4028,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 4,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 16315,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2806,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6084,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 43901,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1143,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 96660,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "ee928b4e53701b96a57c3a8ed2f4090e612abc56",
          "message": "fix(ci): restore customSmallerIsBetter tool for benchmark action\n\nThe Node.js 24 upgrade commit (3728dc6) regressed the benchmark-action\ntool from 'customSmallerIsBetter' back to 'criterion', which is no\nlonger a valid value in github-action-benchmark@v1.\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-31T00:11:18+03:00",
          "tree_id": "78d16d2587c5bdf0f4d07b82ed81c8b9bc6a09ce",
          "url": "https://github.com/fruch/cqlsh-rs/commit/ee928b4e53701b96a57c3a8ed2f4090e612abc56"
        },
        "date": 1774906404547,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 83749,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 797700,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7946500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9982,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 60226,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 565950,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 5751700,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 38152,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 36431,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 98889,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 10238,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 28925,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3546,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9257,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64556,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1218,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153560,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "00a464f6159b2200737161334fffb3ac2e88a76e",
          "message": "ci: remove beta toolchain from test and build matrices\n\nDrop the Rust beta toolchain from the CI matrix, keeping only stable.\nThis halves the test and build job count (6 → 3 each) without losing\nmeaningful coverage for this project.\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-31T00:20:25+03:00",
          "tree_id": "a189c7987794944537548281fa97af109d38ff03",
          "url": "https://github.com/fruch/cqlsh-rs/commit/00a464f6159b2200737161334fffb3ac2e88a76e"
        },
        "date": 1774906951321,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 83738,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 800840,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7957200,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10032,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 60236,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 558920,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 5690000,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 37262,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 36423,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 99649,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 10255,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 28861,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3664,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9412,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65223,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1234,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154080,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "5376116c548aaa7cfa8df21aeb3598b215720e11",
          "message": "fix(ci): update macOS runner from macos-13 to macos-14\n\nThe macos-13 runner has been deprecated by GitHub, causing the\nx86_64-apple-darwin release build to fail. macOS 14 runners support\ncross-compilation to x86_64 via Rosetta 2.\n\nFixes: https://github.com/fruch/cqlsh-rs/actions/runs/23767706685\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-31T00:50:37+03:00",
          "tree_id": "6369d39b0a11425d313d807c087d36dc2f791d4d",
          "url": "https://github.com/fruch/cqlsh-rs/commit/5376116c548aaa7cfa8df21aeb3598b215720e11"
        },
        "date": 1774908700076,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 85297,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 790910,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7896700,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9818,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 60208,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 563450,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 5750200,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 38116,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 36287,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 99737,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 10219,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 28915,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3580,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9220,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64952,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1207,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 151260,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "02ba3ab95fdafeea1e1a384c04a9807027e0246f",
          "message": "docs: facelift README with community-standard style\n\nAdd badges (CI, crates.io, license, Docker), feature highlights,\nquickstart section, and structured installation methods (Homebrew,\nCargo, Docker, pre-built binaries, from source). Update project\nstructure to reflect current 19-file layout. Collapse benchmarks\nand testing into details sections. Add contributing section.\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-31T00:52:40+03:00",
          "tree_id": "4e83d6d19919cbdfbf0fc95ec7dda0e7fd8c5fa6",
          "url": "https://github.com/fruch/cqlsh-rs/commit/02ba3ab95fdafeea1e1a384c04a9807027e0246f"
        },
        "date": 1774908805125,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 72594,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 704560,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7085400,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8336,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 54069,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 520179,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 5359300,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 33370,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 35118,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 89355,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7233,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 26430,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3623,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9071,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 60793,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1186,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 134500,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f400147df83d08d68cfc1ca259e1f8043e1a3cc3",
          "message": "fix(docs): fix link checker failures in CI\n\n- Rename README.md to index.md in commands/ and configuration/ dirs\n  (mdBook renders README.md as index.html, causing broken README.html links)\n- Update all internal references to use index.md\n- Remove site-url from book.toml to avoid root-relative link in 404.html\n- Exclude 404.html, font license files, and adobe.com from lychee checks\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-31T01:06:45+03:00",
          "tree_id": "11a47a6046b7f51b0ad77cd983e84611ee02f4ea",
          "url": "https://github.com/fruch/cqlsh-rs/commit/f400147df83d08d68cfc1ca259e1f8043e1a3cc3"
        },
        "date": 1774909688887,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 83506,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 788260,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7890800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9932,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 59950,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 562700,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 5741300,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 38025,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 35987,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 98158,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 10244,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 28978,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3684,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9388,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65345,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1215,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154470,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "52f4382c6d9dfe856cd62aecb6ddb20fe2131484",
          "message": "ci: configure Renovate for Rust and GitHub Actions dependency updates\n\nAdds renovate.json with:\n- Grouped automerge for Rust minor/patch updates\n- Separate PRs (no automerge) for Rust major updates\n- Grouped automerge for GitHub Actions updates\n- Lock file maintenance enabled\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-31T01:15:14+03:00",
          "tree_id": "32d392dd9f38a5bd7d782d2b6b3fbebec433f0e7",
          "url": "https://github.com/fruch/cqlsh-rs/commit/52f4382c6d9dfe856cd62aecb6ddb20fe2131484"
        },
        "date": 1774910170523,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 83671,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 791190,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7912300,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9808,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 59877,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 564500,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 5751900,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 37322,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 35153,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 98491,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 10216,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 29121,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3605,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9359,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65041,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1208,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153500,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "4194ad9c1a43e179cfec1198343ecee128db33ae",
          "message": "chore(deps): update dependency python to 3.14",
          "timestamp": "2026-03-31T08:46:12+03:00",
          "tree_id": "f2475f4f8a190fd3b0ad8ffb64ebc0bd5d4611e9",
          "url": "https://github.com/fruch/cqlsh-rs/commit/4194ad9c1a43e179cfec1198343ecee128db33ae"
        },
        "date": 1774937232111,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 84580,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 785620,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7866600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10093,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 59477,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 557600,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 5709700,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 38810,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 35532,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 98139,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 10215,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 28643,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3621,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9375,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65122,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1175,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154300,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "3ed7ab1c123d84000930b78add09bf0219cb342c",
          "message": "chore(deps): update alpine docker tag to v3.23",
          "timestamp": "2026-03-31T08:46:28+03:00",
          "tree_id": "6d095ab2232f1278923e51b7080d80059a9a1673",
          "url": "https://github.com/fruch/cqlsh-rs/commit/3ed7ab1c123d84000930b78add09bf0219cb342c"
        },
        "date": 1774937243452,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 72262,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 711620,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7094200,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8315,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 53965,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 519080,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 5355200,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 33256,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 35156,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 89474,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7041,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 26431,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3368,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8654,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 60389,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1163,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 133420,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "e732569f03115b8009e241127e4fa053cf02c0e3",
          "message": "fix(deps): update rust crate rustyline to v18",
          "timestamp": "2026-03-31T08:46:47+03:00",
          "tree_id": "6ca0197dca7248802ea11093f48f03e052a08357",
          "url": "https://github.com/fruch/cqlsh-rs/commit/e732569f03115b8009e241127e4fa053cf02c0e3"
        },
        "date": 1774937348774,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 85800,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 806760,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 8023999,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10072,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 59634,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 552310,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 5636500,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 37153,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37146,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 95836,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 9861,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 28860,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 4,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3584,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9177,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63615,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1219,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154650,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "dba42d17f05d0eb8cdc37ae98869fb4fc12e6c72",
          "message": "fix(ci): fix GitHub Pages docs deployment conflicts\n\nThe docs site at https://fruch.github.io/cqlsh-rs/ wasn't working because\nbench.yml had a competing deploy-pages job that overwrote the mdBook\ndeployment with just benchmark data.\n\nChanges:\n- Remove deploy-pages job from bench.yml (benchmarks still push to\n  gh-pages via auto-push; the docs workflow handles Pages deployment)\n- Add benchmark dashboard merge step to docs.yml so /dev/bench/ is\n  included in the deployed site alongside mdBook and rustdoc\n- Trigger docs.yml on src/** and Cargo.toml changes (for rustdoc updates)\n  and on workflow_dispatch (for manual re-deploy)\n- Add documentation links to README (docs site, API reference, benchmarks)\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-31T14:42:36+03:00",
          "tree_id": "031feb2d1c47f561c398d63defe9b8aa4f7d607b",
          "url": "https://github.com/fruch/cqlsh-rs/commit/dba42d17f05d0eb8cdc37ae98869fb4fc12e6c72"
        },
        "date": 1774958718561,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "format_table/rows/10",
            "value": 83566,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 789230,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7887800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10123,
            "unit": "ns"
          },
          {
            "name": "format_table/10",
            "value": 60674,
            "unit": "ns"
          },
          {
            "name": "format_table/100",
            "value": 567030,
            "unit": "ns"
          },
          {
            "name": "format_table/1000",
            "value": 5727000,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 37438,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37385,
            "unit": "ns"
          },
          {
            "name": "format_each_type",
            "value": 98009,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 9864,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "cli_parse_args/no_args",
            "value": 28995,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3605,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9196,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63235,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1195,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 152820,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "00c0cd16a3d829651e7f3e864ba1425ca31d9737",
          "message": "perf(ci): reduce benchmark CI time by lowering criterion warmup/measurement\n\n- Pass --warm-up-time 1 --measurement-time 1 --sample-size 20 to\n  criterion in CI, reducing per-benchmark time from ~10s to ~2s\n  (83 benchmarks: ~14min → ~3min)\n- Remove unused CRITERION_PROFILE env var (no config existed for it)\n- Replace deprecated criterion::black_box with std::hint::black_box\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-31T19:17:45+03:00",
          "tree_id": "400cebd0337a8511caa6669976b7fd874963b539",
          "url": "https://github.com/fruch/cqlsh-rs/commit/00c0cd16a3d829651e7f3e864ba1425ca31d9737"
        },
        "date": 1774974406042,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29077,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3685,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9162,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 62856,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 860,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 147640,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 9733,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 81679,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 734860,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7330400,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9972,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 50524,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38932,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "b469875c787251c263f928812f5a5b5e4d11b01b",
          "message": "fix(ci): exclude benchmark dashboard URL from link checker\n\nThe benchmark dashboard at scylladb.github.io/cqlsh-rs/dev/bench/ is\ndeployed separately by the benchmark workflow and may not exist until\nthat workflow runs on main. Exclude it from lychee link checking to\nprevent false 404 failures.\n\nAgent-Logs-Url: https://github.com/scylladb/cqlsh-rs/sessions/8f4ddcab-f2a3-4270-bc8a-5af5827d66e1\n\nCo-authored-by: fruch <340979+fruch@users.noreply.github.com>",
          "timestamp": "2026-04-16T22:43:00+03:00",
          "tree_id": "fc71201dd421da5f11c591fa38ce9f1e5341ea35",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/b469875c787251c263f928812f5a5b5e4d11b01b"
        },
        "date": 1776369191945,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29057,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 4556,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 10110,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63839,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 971,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153520,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 9808,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 7,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85957,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 793350,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7884200,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9585,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47009,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39647,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "d72fc9e6a524db6a84d2df5d01dbed1a56eb1dcd",
          "message": "fix: remove unnecessary .into_iter() calls to fix clippy warnings\n\nRemove redundant .into_iter() calls that trigger clippy::useless_conversion\nlint errors on Rust 1.95.0:\n- src/copy.rs:1433 - futures::stream::iter() accepts IntoIterator directly\n- src/describe.rs:591 - Iterator::zip() accepts IntoIterator directly\n\nAgent-Logs-Url: https://github.com/scylladb/cqlsh-rs/sessions/e302ef36-eb5c-4061-9320-f9ae7bacb9e4\n\nCo-authored-by: fruch <340979+fruch@users.noreply.github.com>",
          "timestamp": "2026-04-19T09:44:14+03:00",
          "tree_id": "31e764502f1b9947d82a8c44cb91bbb2266d9e0b",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/d72fc9e6a524db6a84d2df5d01dbed1a56eb1dcd"
        },
        "date": 1776581614753,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28950,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3590,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9029,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63741,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 833,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 146460,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 9860,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 82643,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 740780,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7450900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9533,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46020,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37690,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "6e3bc131cf0511d22503d33d0cf063a13df0af5b",
          "message": "perf(cql_lexer): replace tokenize-based strip_comments with zero-alloc scanner\n\nThe previous strip_comments delegated to tokenize(), which allocates a\nVec<Token> with String copies per token. The parse_multiline/6_lines\nbenchmark regressed from ~10µs to ~25µs (2.4x) as a result.\n\nReplace with a dedicated single-pass scanner that copies input slices\ndirectly into the result String with no intermediate allocations.\nFixes the perf regression while keeping the logic in cql_lexer.\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-04-19T10:03:13+03:00",
          "tree_id": "bce673a2228c1c6cb5cad72825866b311f32cab0",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/6e3bc131cf0511d22503d33d0cf063a13df0af5b"
        },
        "date": 1776582754773,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29377,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3458,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9012,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63029,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 860,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154200,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6761,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 7,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83207,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 763140,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7607800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9800,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45899,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38589,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f902ff4a1862aeb14dfd77c8ec6078cc86f9bbe0",
          "message": "fix: use microsecond precision (6 digits) for timestamp formatting\n\nAligns timestamp output with Python cqlsh by using 6-digit microsecond\nprecision. Also fixes clippy useless_conversion warnings in copy.rs and\ndescribe.rs.",
          "timestamp": "2026-04-19T12:02:53+03:00",
          "tree_id": "d48ab7dae75bc18885ec5d8b5b16a5d2579c6917",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/f902ff4a1862aeb14dfd77c8ec6078cc86f9bbe0"
        },
        "date": 1776589896110,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 22799,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2785,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 7308,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 49662,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 678,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 112200,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5425,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 6,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 63140,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 571040,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5722000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 7706,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 36184,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 29799,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "1380f7aca3fa8563902544a5e07f4be875229798",
          "message": "fix: print connect/request timeout and ssl in --debug mode\n\nDisplay connection timeout, request timeout, and SSL status in the\ndebug output when --debug flag is passed, matching Python cqlsh behavior.\n\nCloses #65",
          "timestamp": "2026-04-19T12:03:09+03:00",
          "tree_id": "b7bb310d6f6f95b1c2a791b45f568a79ef18f9db",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/1380f7aca3fa8563902544a5e07f4be875229798"
        },
        "date": 1776589941598,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29712,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3421,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9038,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63320,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 851,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 152890,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6752,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 7,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83460,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 760280,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7591700,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9660,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 44043,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38863,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "adc9af0cdda50bf58bb87c3bc7b53a3d35ee3be8",
          "message": "fix: emit ANSI clear sequences for CLEAR/CLS in non-interactive mode\n\nCLEAR/CLS was silently ignored in non-interactive mode, but Python cqlsh\nemits ANSI escape sequences (\\x1B[2J\\x1B[1;1H) which dtests assert on.\nMove CLEAR/CLS handling before the ignore block to match Python behavior.\n\nCloses #66",
          "timestamp": "2026-04-19T12:03:23+03:00",
          "tree_id": "cd9f34192397b054b9432e3ac0a6881e479137b9",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/adc9af0cdda50bf58bb87c3bc7b53a3d35ee3be8"
        },
        "date": 1776589961707,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28613,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3595,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9339,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64799,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 843,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 144660,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6833,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83709,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 739780,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7460100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9646,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46907,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37880,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "3eff998e18b6f2e723efe20cbc669c8b575e438f",
          "message": "fix: display null values as blank and trim trailing whitespace\n\nMatches Python cqlsh behavior where null column values display as\nempty cells rather than the literal text 'null'. Also trims trailing\nwhitespace from tabular output lines.\n\nCloses #71",
          "timestamp": "2026-04-19T13:40:53+03:00",
          "tree_id": "a665dc559125c2ce96252b6541b57f1836d216fb",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/3eff998e18b6f2e723efe20cbc669c8b575e438f"
        },
        "date": 1776595812523,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28158,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3572,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9160,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63412,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 834,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 144910,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7257,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83585,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 748820,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7453500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10495,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49566,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38347,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "47e5295767aae56dcadeaac2cf54ba7fafc2aa80",
          "message": "fix: include tables and indexes in DESCRIBE KEYSPACE output\n\nDESCRIBE KEYSPACE previously only returned the CREATE KEYSPACE statement.\nNow it also outputs CREATE TABLE and CREATE INDEX statements for all\nobjects within the keyspace, matching Python cqlsh behavior.\n\nAlso updates DESCRIBE SCHEMA / DESCRIBE FULL SCHEMA to include indexes\nafter each table definition.\n\nCloses #63",
          "timestamp": "2026-04-19T13:41:31+03:00",
          "tree_id": "61caa1bf621be73a4e12b686398e110249f01d9f",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/47e5295767aae56dcadeaac2cf54ba7fafc2aa80"
        },
        "date": 1776595855631,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28548,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3724,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9443,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63316,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 841,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 152560,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7210,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 82752,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 743510,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7599900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10200,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48570,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37795,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "925db352f77f711f8c679351e70c40fec1f04478",
          "message": "fix: suppress tracing output for queries against system_traces\n\nSkip tracing for queries targeting the system_traces keyspace to avoid\nrecursive trace queries, matching Python cqlsh behavior.\n\nCloses #72",
          "timestamp": "2026-04-19T14:01:20+03:00",
          "tree_id": "66e92426d7bf40d7d790720958b0ec197053348d",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/925db352f77f711f8c679351e70c40fec1f04478"
        },
        "date": 1776597036973,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28784,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3483,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9076,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 62631,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 826,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153740,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6909,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 7,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84748,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 773050,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7699100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10556,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46527,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39211,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "256dd92291564ea9a2be89b6bfd1faa65e601c71",
          "message": "test: implement COPY FROM integration test stubs with real test logic",
          "timestamp": "2026-04-19T14:01:55+03:00",
          "tree_id": "af5cdf5f858d785ee0f3f241edbc57bb6bdbde6e",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/256dd92291564ea9a2be89b6bfd1faa65e601c71"
        },
        "date": 1776597071079,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29375,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3573,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9272,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63365,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 820,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 144650,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7249,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83969,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 745230,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7489100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10108,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48402,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38875,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "762b13689c541c33ec972e442194eefa431d831a",
          "message": "test: add integration tests for all remaining CLI flags\n\nAdd 22 new integration tests covering every previously untested CLI flag:\n--ssl, --no-file-io, --coverage, -k, -u, -p, --request-timeout,\n--encoding, --cqlversion, --protocol-version, --consistency-level,\n--serial-consistency-level, --no_compact, --disable-history, -b,\n--browser, --generate-man, -C, --no-color, -e, -f, and\nprotocol version out-of-range validation.\n\nTotal CLI integration tests: 22 → 44.",
          "timestamp": "2026-04-19T14:02:08+03:00",
          "tree_id": "c48c86ac9e3e61f06b60b6a9745e17eb85344066",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/762b13689c541c33ec972e442194eefa431d831a"
        },
        "date": 1776597086080,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28716,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3660,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9473,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65281,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 825,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154320,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7415,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 82796,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 744390,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7483900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10055,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49402,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37750,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "ca57214fb07881711c030554d7dd703337ecd5aa",
          "message": "fix(ci): address code review feedback on release pipeline\n\n- Remove CARGO_REGISTRY_TOKEN from release-pr step (only needed for\n  the release/publish step)\n- Add explicit permissions: contents: read to build-release-binaries\n  and generate-release-assets jobs\n\nAgent-Logs-Url: https://github.com/scylladb/cqlsh-rs/sessions/bad47fa5-7ecb-4300-ae35-7f65791d62d8\n\nCo-authored-by: fruch <340979+fruch@users.noreply.github.com>",
          "timestamp": "2026-04-19T14:29:37+03:00",
          "tree_id": "58f7b263b6b1fb8b64d4e77497368a49d0a0f60c",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/ca57214fb07881711c030554d7dd703337ecd5aa"
        },
        "date": 1776598769523,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 25621,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3246,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8513,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 58155,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 987,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 133210,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5406,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 78624,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 704480,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7099600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8414,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 39354,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 34091,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "851673ee4f3e2bf1cf98c258558d006aff5fc20c",
          "message": "feat: add --cqlversion and --protocol-version compatibility warnings\n\nThe scylla-rust-driver auto-negotiates protocol version and hardcodes\nCQL_VERSION=4.0.0 in the STARTUP frame. Both flags are accepted for CLI\ncompatibility with Python cqlsh but emit warnings explaining the driver\nlimitations.\n\n- --cqlversion: warns when requested version differs from server's CQL spec\n- --protocol-version: warns that the driver auto-negotiates\n- Add CLI tests for both flags\n- Add integration-output.log to .gitignore",
          "timestamp": "2026-04-19T14:29:53+03:00",
          "tree_id": "dd04d6a4c027bd3c670f132373d2a6c0cbc67210",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/851673ee4f3e2bf1cf98c258558d006aff5fc20c"
        },
        "date": 1776598791538,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29322,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3477,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9109,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 62437,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 824,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 152350,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7011,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 7,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85082,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 772990,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7737300,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10578,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46811,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39762,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f4b376f62bb4c46831c17f2c5c6125502e95ddf6",
          "message": "fix: gracefully skip SSL tests when TLS container fails to start",
          "timestamp": "2026-04-19T14:30:17+03:00",
          "tree_id": "c1913676c7a016ba951d08104f510998e8c968c0",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/f4b376f62bb4c46831c17f2c5c6125502e95ddf6"
        },
        "date": 1776598822885,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29706,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3404,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9294,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63049,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 823,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153690,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7061,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 7,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85104,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 783580,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7745700,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10037,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46512,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39581,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "438b6caeaa553c2763860907cbde52740b1012fe",
          "message": "fix(deps): update rust dependencies",
          "timestamp": "2026-04-19T14:30:42+03:00",
          "tree_id": "b784fdcf3bcf1839978b7d957d739882226f5b5b",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/438b6caeaa553c2763860907cbde52740b1012fe"
        },
        "date": 1776598846711,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29118,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3731,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9407,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63781,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 816,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 145120,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7187,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84076,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 755030,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7627100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10392,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48645,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39594,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "4e8904aef89940a52884e5a01ed99d745db57707",
          "message": "fix: correct debug output assertion for encoding in ui_encoding_from_cqlshrc test",
          "timestamp": "2026-04-19T14:30:54+03:00",
          "tree_id": "af6945a0ad9ec903ed33efd4d8e5e8b2341dc02f",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/4e8904aef89940a52884e5a01ed99d745db57707"
        },
        "date": 1776598847579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 26992,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3322,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8572,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 58118,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1001,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 132220,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5398,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 79564,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 716150,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7213600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8335,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 39700,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 36677,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "8503f56e381a8a42b7e2d06d37634b5b5d4be253",
          "message": "fix: handle SOURCE command client-side in non-interactive mode\n\nProcess SOURCE commands locally by reading and executing the referenced\nCQL file, instead of sending SOURCE as a CQL query to the server.\n\nCloses #67",
          "timestamp": "2026-04-19T14:31:04+03:00",
          "tree_id": "a65c3c5f69f4a06e94ed36be40f5f453540e9e41",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/8503f56e381a8a42b7e2d06d37634b5b5d4be253"
        },
        "date": 1776598866888,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29245,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3710,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9524,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65461,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 851,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 145040,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7173,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 91230,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 760960,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7518200,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10112,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47268,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39203,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "6fd6efbe567bef9631f586709c13523a86aefa0f",
          "message": "fix: correct DESCRIBE TABLE column ordering, add WITH clause, and include materialized views in DESCRIBE KEYSPACE\n\n- Fix column ordering in DESCRIBE TABLE output to match schema definition\n  order (partition keys → clustering keys → regular columns) instead of\n  alphabetical order (#89)\n- Add WITH clause to DESCRIBE TABLE including CLUSTERING ORDER BY and\n  table properties (compaction, compression, gc_grace_seconds, etc.) (#90)\n- Add materialized view definitions to DESCRIBE KEYSPACE output by\n  querying system_schema.views (#91)\n\nCloses #89, closes #90, closes #91",
          "timestamp": "2026-04-19T15:18:00+03:00",
          "tree_id": "897b76f2609e754a968fe46ed23425d10548d15c",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/6fd6efbe567bef9631f586709c13523a86aefa0f"
        },
        "date": 1776601604417,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29357,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3659,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9250,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64288,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 836,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 149020,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7135,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 82546,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 745010,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7456700,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9790,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45427,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37730,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "defec268b1f36be972f219d142e14562d6807b51",
          "message": "fix(ci): use RELEASE_PLZ_TOKEN for release-pr step\n\nThe default GITHUB_TOKEN is not permitted to create PRs in this\nrepo (HTTP 403). Instead of removing the release-pr step (which\nwould break CHANGELOG.md auto-updates), use a dedicated PAT\nstored as the RELEASE_PLZ_TOKEN secret.\n\nSetup required:\n  1. Create a fine-grained PAT with Contents + Pull Requests\n     read/write scopes for scylladb/cqlsh-rs\n  2. Add it as a repository secret named RELEASE_PLZ_TOKEN\n\nAgent-Logs-Url: https://github.com/scylladb/cqlsh-rs/sessions/2416f025-e3cf-49d5-81ae-3b9ad67e8c01\n\nCo-authored-by: fruch <340979+fruch@users.noreply.github.com>",
          "timestamp": "2026-04-19T17:45:16+03:00",
          "tree_id": "cf94ba69cd07b91d2e473ceb2789eaad44331265",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/defec268b1f36be972f219d142e14562d6807b51"
        },
        "date": 1776610444356,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29320,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3634,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9234,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64247,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 827,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 147050,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7011,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 82875,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 744020,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7455800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9837,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45830,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37913,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "d4a38fbb162f6f5009b111b117967d99f86c5a87",
          "message": "chore: release v0.2.0",
          "timestamp": "2026-04-19T18:01:00+03:00",
          "tree_id": "a0918193deb3ea6f4c6cb842d2347cff12879d68",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/d4a38fbb162f6f5009b111b117967d99f86c5a87"
        },
        "date": 1776611389182,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 30326,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3448,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9139,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63631,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 836,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154800,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6770,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85931,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 787610,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 8078400,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10024,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 44575,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40022,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f0d4947383c8b8be2bf1c7fc6062e0311ff2995d",
          "message": "fix: add WITH clause to DESCRIBE MATERIALIZED VIEW output\n\nAdd CLUSTERING ORDER BY and table properties (bloom_filter_fp_chance,\ncaching, compaction, compression, etc.) to DESCRIBE MATERIALIZED VIEW\noutput, matching Python cqlsh behavior.\n\n- Add properties field to MvDdlParts struct\n- Fetch properties from system_schema.views\n- Always emit CLUSTERING ORDER BY for MVs (matching Python cqlsh)\n- Add format_create_mv_ddl_with_properties test\n\nCloses #90",
          "timestamp": "2026-04-20T14:43:54+03:00",
          "tree_id": "b04eac112c4a7446ffecf4eb3174c24ef47764a2",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/f0d4947383c8b8be2bf1c7fc6062e0311ff2995d"
        },
        "date": 1776685960923,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 30053,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3449,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9131,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63458,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 839,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155720,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6466,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85639,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 778080,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7810900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9828,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48832,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40332,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "9751a4c9c780c0a1187a32493d76b6a6e4a1dae5",
          "message": "fix(describe): restore accidentally deleted format_property_value function\n\nThe function was removed in 4703a88 as collateral damage from an\nunrelated COPY TO/FROM fix, breaking compilation on main.",
          "timestamp": "2026-04-20T14:56:44+03:00",
          "tree_id": "00519f66f799d92ee9f0d2465c805f728f844a01",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/9751a4c9c780c0a1187a32493d76b6a6e4a1dae5"
        },
        "date": 1776686730724,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29503,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3458,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9268,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65917,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 823,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 165760,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6316,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86105,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 785640,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7834500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10215,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46541,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40017,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "9b001dcc40fe6ebc64f534d67400dabebccc152a",
          "message": "chore: release v0.3.0",
          "timestamp": "2026-04-20T15:07:40+03:00",
          "tree_id": "4c236133f2d7386173447bcea2592275c803b6c7",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/9b001dcc40fe6ebc64f534d67400dabebccc152a"
        },
        "date": 1776687397494,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29777,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3420,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9150,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64896,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 827,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155150,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6591,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86841,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 798750,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7957000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9758,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45609,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40656,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "0690fc25951b223f05b00a0298a6e2b1b4040056",
          "message": "ci(release): require integration tests to pass before creating release PRs\n\nAdd `integration` to the `needs` array of the `release` job in ci.yml.\nPreviously, release-plz could create release PRs even when integration\ntests were failing, since only fmt, clippy, test (unit), and build were\nrequired. This ensures ALL CI checks must pass before version bumps.\n\nCloses the gap identified in PR #99 where a release PR was created\nwhile the main branch had a broken build.\n\nAgent-Logs-Url: https://github.com/scylladb/cqlsh-rs/sessions/0e9ba6c0-d624-4036-8e56-8e7a1ebd2fc4\n\nCo-authored-by: fruch <340979+fruch@users.noreply.github.com>",
          "timestamp": "2026-04-20T16:46:58+03:00",
          "tree_id": "ca8d45f693190673651440088fe3a81f2597e1cd",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/0690fc25951b223f05b00a0298a6e2b1b4040056"
        },
        "date": 1776693342065,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29099,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3619,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9208,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64081,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 828,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 144850,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6422,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 14,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84561,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 752590,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7548600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10120,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47020,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38063,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "2e9b5533610e67ab033db44fadb0f95e4211271f",
          "message": "feat(cli): include git SHA in --version output\n\nAdd build.rs to embed the git commit hash at compile time. The version\nstring now shows 'cqlsh-rs 0.2.0 (abc1234)' or 'cqlsh-rs 0.2.0 (abc1234-dirty)'\nwhen there are uncommitted changes. Tracks HEAD and git index for\naccurate rebuild triggers.",
          "timestamp": "2026-04-20T18:09:51+03:00",
          "tree_id": "02e90988a7f0302f2311b0e30bb72c58a98d6cce",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/2e9b5533610e67ab033db44fadb0f95e4211271f"
        },
        "date": 1776698312864,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29647,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3465,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9186,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64370,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 844,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155270,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6625,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84555,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 776680,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7778800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9778,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45738,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 41042,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f97f99bb46d004bd637fb6deb75e3be935b3d8e5",
          "message": "fix: handle BATCH statements without inner semicolons via stdin/pipe\n\nWhen BATCH statements have no semicolons after inner DML statements\n(only APPLY BATCH; has one), the parser entered batch mode on the only\nsemicolon but never emitted the statement. Now detects when a single\nsemicolon both starts and ends a batch, emitting immediately.\n\nCloses #106",
          "timestamp": "2026-04-20T18:44:44+03:00",
          "tree_id": "344ce1e6578a15d2707f54ed8d80f6a18cc5b022",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/f97f99bb46d004bd637fb6deb75e3be935b3d8e5"
        },
        "date": 1776700408911,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29603,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3505,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9065,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63130,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 850,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153220,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6969,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86823,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 788830,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7926800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9862,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46516,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40774,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f5122508ad43d75c97bdf7d98af8e51f96db8d1f",
          "message": "fix: match Python cqlsh error output format with source prefix and error codes\n\nAdd 'Error from server: code=NNNN [category] message=\"...\"' wrapper to\nserver error messages, matching the Python cassandra-driver's error format.\n\nAdd '<source>:N:' line number prefix to errors in batch/file mode (stdin\npipe, -f flag, SOURCE command), matching Python cqlsh's show_line_nums\nbehavior.\n\nCloses #109",
          "timestamp": "2026-04-20T22:35:40+03:00",
          "tree_id": "5c4f5a7a7fc8b9942185f5ba14486e56a899bc0d",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/f5122508ad43d75c97bdf7d98af8e51f96db8d1f"
        },
        "date": 1776714255212,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29954,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 4,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3487,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9166,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63643,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 842,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155710,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6961,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86314,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 787020,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7888100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9866,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46608,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40963,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "e6cbe189deeb1e52498744855fdef7d79d7264a3",
          "message": "chore: release v0.3.2",
          "timestamp": "2026-04-20T22:46:45+03:00",
          "tree_id": "18adda4d6c10fb527b8420a75550035a23f697aa",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/e6cbe189deeb1e52498744855fdef7d79d7264a3"
        },
        "date": 1776714931425,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 30060,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3477,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9089,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63348,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 853,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153640,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6958,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85789,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 790840,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7923100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9925,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49642,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40573,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "7fb4eff5dee82bfde54429071a16dd83c30fb822",
          "message": "feat: warn on schema version mismatch after connect\n\nQuery system.local and system.peers for schema_version after connecting.\nIf nodes disagree, emit a warning to stderr matching Python cqlsh behavior.\n\nCloses #110",
          "timestamp": "2026-04-20T22:52:12+03:00",
          "tree_id": "e5b4fc76053a51c71cdb520edeed6bd9a995ace7",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/7fb4eff5dee82bfde54429071a16dd83c30fb822"
        },
        "date": 1776715278804,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29976,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3730,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9485,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65340,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 826,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 147140,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7280,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 14,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85710,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 766040,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7715100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10076,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49665,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39195,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "90e671cd58e3fcee6840be467386f896f0d60eea",
          "message": "fix: handle LOGIN command in non-interactive mode\n\nPreviously LOGIN was silently ignored in non-interactive/batch mode,\ncausing dtests that send LOGIN via stdin to fail with no error output.\n\nNow LOGIN reconnects with new credentials (matching interactive behavior)\nand outputs auth errors to stderr using the standard error formatter.\n\nCloses #108",
          "timestamp": "2026-04-20T22:52:48+03:00",
          "tree_id": "b1b677ed3c46340c83c38da8a0e3696e405cdbcd",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/90e671cd58e3fcee6840be467386f896f0d60eea"
        },
        "date": 1776715294087,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29725,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3546,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9074,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64025,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 847,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153990,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6871,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 87417,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 803050,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 8000700,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9697,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46755,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40346,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "1c9a7a8422a94560748b23e6bbbb3873f39ec014",
          "message": "ci(coverage): collect coverage from all integration test variants\n\nAdd tarpaulin instrumentation to all integration test matrix variants\nand upload to Codecov with per-variant flags. The dedicated coverage job\nnow only runs unit tests (--lib --bins), avoiding test duplication.\n\nCodecov auto-merges all uploads (1 unit + 4 integration), giving a\ncomplete coverage picture without redundant test execution.",
          "timestamp": "2026-04-20T23:05:25+03:00",
          "tree_id": "0eb1007f4254401208d90cb3ca7df2a655c6ddd0",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/1c9a7a8422a94560748b23e6bbbb3873f39ec014"
        },
        "date": 1776716040861,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 30238,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3564,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9198,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64283,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 863,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153430,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6741,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 87984,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 796930,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7990300,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10261,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47392,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40425,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "9bcea05c6ac0ffe5d61805f63dc0d1312f156c39",
          "message": "chore: release v0.3.3",
          "timestamp": "2026-04-20T23:12:20+03:00",
          "tree_id": "97a33c5d31afdb550dbf3f5c07184a6acd276c8f",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/9bcea05c6ac0ffe5d61805f63dc0d1312f156c39"
        },
        "date": 1776716468387,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29740,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3563,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9152,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63308,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 849,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154500,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6897,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86303,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 793440,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7947200,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10353,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47585,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40149,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "a60d7694edf3179212c631802203ba5bf043457c",
          "message": "test: port 34 Python cqlsh dtest integration tests\n\nPort integration tests from scylla-dtest cqlsh_tests.py and\ncqlsh_copy_tests.py that had no counterparts in this repo.\n\nNew files:\n- dtest_cqlsh_tests.rs: 16 tests covering timestamps, unicode,\n  tracing, UDTs, float/int formatting, DESCRIBE round-trip,\n  comments, materialized views, and more\n- dtest_copy_tests.rs: 18 tests covering COPY TO/FROM with\n  custom delimiters, null indicators, timeformats, column\n  ordering, quoted column names, invalid data handling, and\n  counter tables\n\nAll 150 integration tests pass against ScyllaDB 2025.2.",
          "timestamp": "2026-04-20T23:51:15+03:00",
          "tree_id": "cebca2e0467e70e4073636bdf820255f317e6a9a",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/a60d7694edf3179212c631802203ba5bf043457c"
        },
        "date": 1776718800583,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29575,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3598,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9093,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63667,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 848,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 157810,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6756,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86507,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 793500,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7898500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10433,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47517,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39954,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "5e5b8f37530deb9aa07d31c78eedcaef3731c457",
          "message": "feat: add Docker Hub publishing for releases and main branch builds\n\nAdd Docker Hub (docker.io/scylladb/cqlsh-rs) as a push target alongside\nGHCR for multi-arch Docker images (linux/amd64 + linux/arm64).\n\nChanges:\n- ci.yml: Add Docker Hub login + image to docker-release job\n- ci.yml: Add build-docker-binaries job (linux musl binaries on main push)\n- ci.yml: Add docker-main job (pushes 'main' tag on every main push)\n- release.yml: Add Docker Hub login + image to manual docker job\n- release.yml: Update release notes to feature Docker Hub as primary pull\n\nRequired secrets: DOCKERHUB_USERNAME, DOCKERHUB_TOKEN\n\nAgent-Logs-Url: https://github.com/scylladb/cqlsh-rs/sessions/eb4ac793-ec18-4344-b935-f0e906a0fad0\n\nCo-authored-by: fruch <340979+fruch@users.noreply.github.com>",
          "timestamp": "2026-04-21T00:22:37+03:00",
          "tree_id": "9e085f33001a237dcbdffbedcc7e76335606ef97",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/5e5b8f37530deb9aa07d31c78eedcaef3731c457"
        },
        "date": 1776720678829,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29470,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3600,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9269,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64315,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 850,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 152730,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6909,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 87133,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 793370,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7998400,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10063,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45722,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39890,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "d5b2011c6863b9eee8d0cb5bd742b49cd4862f07",
          "message": "fix(ci): restore RELEASE_PLZ_TOKEN for release-pr step\n\nThe Docker Hub publishing commit (5e5b8f3) rewrote the release section\nand accidentally reverted the Release PR step from RELEASE_PLZ_TOKEN\n(PAT) back to GITHUB_TOKEN, which is blocked by repo settings (403).\n\nRestore the PAT reference and Token setup documentation from defec26.\n\nAgent-Logs-Url: https://github.com/scylladb/cqlsh-rs/sessions/4c697460-366c-4fd6-a645-8c595262aca0\n\nCo-authored-by: fruch <340979+fruch@users.noreply.github.com>",
          "timestamp": "2026-04-21T08:25:39+03:00",
          "tree_id": "d20650e1530779ea188288c1ce9e2955af020859",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/d5b2011c6863b9eee8d0cb5bd742b49cd4862f07"
        },
        "date": 1776749653984,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29174,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3540,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9100,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63235,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 846,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153260,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6773,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85466,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 783360,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7872000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10097,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48895,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40673,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "4e2a224c8f253021d02a2386a51d9ce39de68675",
          "message": "chore: release v0.4.1",
          "timestamp": "2026-04-21T09:05:48+03:00",
          "tree_id": "a9f67eb58ccef4dcd9e1cd45b7f58da1f12b9ea6",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/4e2a224c8f253021d02a2386a51d9ce39de68675"
        },
        "date": 1776752074247,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29598,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3551,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9091,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63565,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 859,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 157130,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6791,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85758,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 785350,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7966200,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10246,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47227,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40613,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "1a3dee656d804cc7dbccaa14dfbbbbc10426faa2",
          "message": "fix: resolve clippy and rustfmt issues after rebase",
          "timestamp": "2026-04-21T09:07:00+03:00",
          "tree_id": "0aafb379dc3b32b36c3b1ec16d68f0306a00daa2",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/1a3dee656d804cc7dbccaa14dfbbbbc10426faa2"
        },
        "date": 1776752146208,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28809,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3713,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9174,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63806,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 853,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 143570,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6723,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 14,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84126,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 761000,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7570400,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10087,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48151,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38289,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "7347dda91a2ebe314ca16e4ae3528ebf6e8c021c",
          "message": "chore: release v0.4.2",
          "timestamp": "2026-04-21T09:22:09+03:00",
          "tree_id": "79f88098876165f860fbe8e0bf44aaf7d1f87337",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/7347dda91a2ebe314ca16e4ae3528ebf6e8c021c"
        },
        "date": 1776753053745,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29427,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3548,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9095,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63732,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 870,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 152940,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6713,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85807,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 786420,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7876800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 12671,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47215,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40345,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "db33d36aea8c80ff879f33dc2281baae30797a96",
          "message": "fix: remove misleading \"Re-run failed jobs\" link from CI summary footer\n\nThe link pointed to the run logs URL, not a re-run action.\nKeep only the \"Full logs\" link which accurately describes the target.\n\nAgent-Logs-Url: https://github.com/scylladb/cqlsh-rs/sessions/e99681b1-72ca-467f-8a97-aa4caa6f700e\n\nCo-authored-by: fruch <340979+fruch@users.noreply.github.com>",
          "timestamp": "2026-04-22T20:44:18+03:00",
          "tree_id": "7102f4523fa1adbffeebf9b2da4007fe24300f03",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/db33d36aea8c80ff879f33dc2281baae30797a96"
        },
        "date": 1776880478031,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29176,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3603,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9329,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65973,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 847,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 149640,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7184,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 14,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 81284,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 738170,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7425400,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9746,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45297,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37588,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "1cbc8c201d25e1759102899945c0e8e97cb4d1c4",
          "message": "test(pager,formatter): add unit tests for PagerWriter and StreamingTableFormatter\n\nCover PagerWriter::is_file_mode, Write/flush impls, Drop, and page_stream\ntitle variants. Cover StreamingTableFormatter::new, new_expanded, add_row\n(buffering, flush_first_page, post-flush), finish (0/1/N rows), flush_writer,\nwrite_row numeric alignment, write_expanded_row, and broken-writer error path.",
          "timestamp": "2026-04-22T21:32:27+03:00",
          "tree_id": "c164d861d4a337998c3f973b29380678c9de8534",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/1cbc8c201d25e1759102899945c0e8e97cb4d1c4"
        },
        "date": 1776883310576,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29434,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3644,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9196,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63053,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 846,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155160,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7159,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 87210,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 788050,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7920900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9768,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49376,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39043,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "763a501949dd422ee19671c04376d045eb8ee809",
          "message": "chore: release v0.4.3",
          "timestamp": "2026-04-22T23:31:27+03:00",
          "tree_id": "212b68ca66fc994a48599f51d40c7f683a233403",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/763a501949dd422ee19671c04376d045eb8ee809"
        },
        "date": 1776890452759,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29174,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3717,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9293,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 62711,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 869,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 143470,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7406,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 82962,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 753130,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7430800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9900,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 50248,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38825,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "198982749+Copilot@users.noreply.github.com",
            "name": "copilot-swe-agent[bot]",
            "username": "Copilot"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "1283df9689c06b945be13371a1d88340d8288b0c",
          "message": "fix(ci): download only needed artifacts in upload-release-artifacts job\n\nThe upload-release-artifacts job was downloading all 22 workflow artifacts\n(including large Docker build caches and unrelated test/build results)\nwhen it only needs 6 specific artifacts. This caused an intermittent\ndownload timeout failure after 5 retries.\n\nAdd a pattern filter to download-artifact to only fetch the release\nbinary artifacts and generated assets that the job actually uses.\n\nAgent-Logs-Url: https://github.com/scylladb/cqlsh-rs/sessions/f8238524-5ead-438a-bbe0-6847518efdbf\n\nCo-authored-by: fruch <340979+fruch@users.noreply.github.com>",
          "timestamp": "2026-04-23T01:07:11+03:00",
          "tree_id": "416d8f3a5321d71142a38096af3ad15f4aa451a9",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/1283df9689c06b945be13371a1d88340d8288b0c"
        },
        "date": 1776896189746,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28846,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3738,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9604,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64834,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 846,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 145920,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7583,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 14,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83447,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 763000,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7520900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9918,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 51305,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38788,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f54cd0707c43fb2dd2caf09d6841ebbdf100e348",
          "message": "chore: release v0.5.1",
          "timestamp": "2026-04-23T01:14:20+03:00",
          "tree_id": "198b6f2e240c7f64d55ac507c6158bed9ed9582e",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/f54cd0707c43fb2dd2caf09d6841ebbdf100e348"
        },
        "date": 1776896620869,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29625,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3475,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9282,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65652,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 860,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155670,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7322,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85242,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 779400,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7819500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9702,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46952,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40934,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "2847a50de7ae579c836247e7562f8aee1fa3b0c9",
          "message": "ci(codecov): add codecov.yml with sensible thresholds\n\nIntegration tests run cqlsh-rs as a subprocess so tarpaulin cannot\ninstrument session-dependent code paths. Make patch coverage\ninformational and allow up to 1% project coverage decrease.",
          "timestamp": "2026-04-23T13:22:32+03:00",
          "tree_id": "f8fbdbe3ca1b19290d484b1b044be7da2a57e857",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/2847a50de7ae579c836247e7562f8aee1fa3b0c9"
        },
        "date": 1776940332235,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29401,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3483,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9239,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64553,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 845,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155780,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7331,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84393,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 773290,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7785000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9762,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47243,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40329,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "57fcef44f650943a480838726b15c29a2d9a87eb",
          "message": "test(describe,pager): add DESCRIBE TABLE index test; fix BrokenPipe in pager test\n\n- Add integration test verifying DESCRIBE TABLE includes CREATE INDEX\n  for tables with secondary indexes (covers the new write_table_indexes call)\n- Fix page_stream_write_multiple: use 'cat' instead of 'true' as pager\n  to avoid BrokenPipe when writing multiple lines on Linux CI",
          "timestamp": "2026-04-23T13:23:06+03:00",
          "tree_id": "be2ff810ae3c06d64d34a7ef2837fe0c1b29bba3",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/57fcef44f650943a480838726b15c29a2d9a87eb"
        },
        "date": 1776940342428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 27403,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3374,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8610,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 59983,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1004,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 137090,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5317,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 79185,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 707340,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7129700,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 7990,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 39110,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 35672,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "e3af4a26e5fe92c5ea95d3dfd3771f70ef83212f",
          "message": "chore: release v0.5.2",
          "timestamp": "2026-04-23T13:28:53+03:00",
          "tree_id": "742fdaa9406cbe48f2fe5c1c88d6f884a9812c45",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/e3af4a26e5fe92c5ea95d3dfd3771f70ef83212f"
        },
        "date": 1776940698978,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29651,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3514,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9276,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 66138,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 849,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154460,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7190,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86231,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 780150,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7808000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9927,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47577,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40657,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f95862fa63db4da484dcefd314a5fafa9091e622",
          "message": "test(describe): convert last subprocess call to in-process for coverage",
          "timestamp": "2026-04-23T14:21:06+03:00",
          "tree_id": "a7cea825e64d4a9d8048287c99e1b9c6926832cd",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/f95862fa63db4da484dcefd314a5fafa9091e622"
        },
        "date": 1776943839550,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28991,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3640,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9416,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65581,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 873,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 147260,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7589,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 14,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83161,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 750250,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7519300,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9689,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 51110,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39261,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "debdef1c4299381dc99df238db268bd28f70da60",
          "message": "chore: release v0.5.3",
          "timestamp": "2026-04-23T17:27:34+03:00",
          "tree_id": "7b9c2b879b69200c2648ea7f377e423f3c9ef162",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/debdef1c4299381dc99df238db268bd28f70da60"
        },
        "date": 1776956486204,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29843,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3648,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9723,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65939,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 867,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 157380,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7331,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85975,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 792260,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7905100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9887,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49245,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40557,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "ccade53e456792494054cc87b95a7357dc70ea06",
          "message": "fix: preserve keyspace context after LOGIN in executor mode\n\nLOGIN in non-interactive (-e) mode created a new session without\nrestoring the previously active keyspace, causing subsequent queries\nto fail with 'table not found' errors.\n\nMirror the keyspace preservation logic already present in the REPL\nLOGIN handler.\n\nCloses #141",
          "timestamp": "2026-04-23T18:46:08+03:00",
          "tree_id": "968bd0e3876017156b27b36483878d28cdec7fd6",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/ccade53e456792494054cc87b95a7357dc70ea06"
        },
        "date": 1776959734598,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29059,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3677,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9685,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 67151,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 860,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 151550,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7335,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 14,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86053,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 749490,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7496100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9985,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 51313,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39886,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "0e662c5f95afa3a3a8965c2f179194f4ba7a3896",
          "message": "chore(deps): bump scylla rust driver from 1.5.0 to 1.6.0",
          "timestamp": "2026-04-23T18:46:28+03:00",
          "tree_id": "61a4fa2b9a1a8cfa18aead727b1c8d209f76cb54",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/0e662c5f95afa3a3a8965c2f179194f4ba7a3896"
        },
        "date": 1776959758898,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29533,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3531,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9444,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65479,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 862,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 156120,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7093,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86674,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 793190,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7987500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9945,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47235,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40290,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "8bda2c07d557204833fe5aced45c01cf12ce5aaf",
          "message": "test(repl): add unit tests for print_help and print_help_topic",
          "timestamp": "2026-04-23T18:46:19+03:00",
          "tree_id": "c22aedee0cff090eb84eb5f4e101f01b48d75c1c",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/8bda2c07d557204833fe5aced45c01cf12ce5aaf"
        },
        "date": 1776959759959,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 30183,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3584,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9390,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64956,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 865,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 156760,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7334,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85700,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 782100,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7825500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9873,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 50439,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40770,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "7fba3fdb43a0d1e1985ad9a4bc09be6b9058b0f9",
          "message": "fix: include WITH clause in DESCRIBE MATERIALIZED VIEW output\n\nDESCRIBE MATERIALIZED VIEW omitted the WITH clause entirely — no\nCLUSTERING ORDER BY and no table properties (gc_grace_seconds,\ncompaction, compression, etc.).\n\nQuery view properties from system_schema.views and emit them using the\nsame WITH/AND format as DESCRIBE TABLE. CLUSTERING ORDER BY is now\nalways included (matching Python cqlsh behavior).\n\nCloses #140",
          "timestamp": "2026-04-23T18:46:38+03:00",
          "tree_id": "354a71f981d52ebfab973e5f948b9d799ae8097c",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/7fba3fdb43a0d1e1985ad9a4bc09be6b9058b0f9"
        },
        "date": 1776959759968,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29975,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3537,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9408,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65114,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 863,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 156900,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7441,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86262,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 797620,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 8010500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 11164,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49029,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39836,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "f32651f29079e0cd548e9662b5a1b21ceaddab29",
          "message": "fix: resolve DESCRIBE <name> across all schema object types\n\nGeneric DESCRIBE <name> (without an explicit keyword like INDEX, TYPE,\netc.) only searched keyspaces and tables. When an index, materialized\nview, type, function, or aggregate was referenced by bare or qualified\nname, the user got 'Table not found' instead of the correct DDL.\n\nAdd a cascading lookup that checks each system_schema table in Python\ncqlsh's resolution order: keyspace → table → index → MV → type →\nfunction → aggregate. Both unqualified and qualified (ks.name) forms\nare handled.\n\nCloses #139",
          "timestamp": "2026-04-23T18:46:48+03:00",
          "tree_id": "5295a0a0d587d77e2019fbd340102d43a5f5d5c7",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/f32651f29079e0cd548e9662b5a1b21ceaddab29"
        },
        "date": 1776959778385,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 22549,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2867,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 7499,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 51980,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 677,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 114740,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5807,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 66529,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 591610,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 6034600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 7972,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 41195,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 31287,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "ef515d38ab47c18376647eb6dc776543fbcf9556",
          "message": "chore: release v0.5.4",
          "timestamp": "2026-04-23T19:04:54+03:00",
          "tree_id": "753e7bc0a1a10c872eb6cf73b23be78efd256ec6",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/ef515d38ab47c18376647eb6dc776543fbcf9556"
        },
        "date": 1776960867029,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29164,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3632,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9592,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 66866,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 856,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 148200,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7342,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84089,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 748920,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7484900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9868,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49107,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40445,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "049b8ddcabbfc22edcc3f0b715117189afbc4374",
          "message": "docs: add Makefile and distribution build guide for glibc compatibility\n\nCloses #147. External consumers building on modern toolchains (Fedora 43+,\nglibc 2.39) produce binaries incompatible with RHEL 9/UBI9. Add a Makefile\nwith musl static build targets and document the correct approach in\nCONTRIBUTING.md.",
          "timestamp": "2026-05-04T09:43:09+03:00",
          "tree_id": "d6885b0bac925a8695e76668f620acf18c35cb4a",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/049b8ddcabbfc22edcc3f0b715117189afbc4374"
        },
        "date": 1777877588178,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29536,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3570,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9235,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63603,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 874,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154890,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7055,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84675,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 767420,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7680600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9616,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46358,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39702,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "b9de54f760a598ae4ca0d8aa4addabebd4c3aa49",
          "message": "chore: release v0.5.5",
          "timestamp": "2026-05-04T10:24:58+03:00",
          "tree_id": "f223a6e4703e0399cbc57ad5233a4bc68be826b8",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/b9de54f760a598ae4ca0d8aa4addabebd4c3aa49"
        },
        "date": 1777880100025,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29772,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3640,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9188,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63545,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 870,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 152000,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6844,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84246,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 770310,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7727800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9568,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48486,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39634,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "fa00aa79a994c9fe6cb391caefa0170c759cd72e",
          "message": "fix: suppress connection banner in non-interactive mode (-e, -f, pipe)\n\nPython cqlsh only prints the 'Connected to...' banner when running\ninteractively (TTY attached, no -e flag, no piped input). cqlsh-rs was\nincorrectly printing the banner with -e and -f flags, breaking tools\nlike scylla-doctor that parse tabular output.\n\nCloses #146",
          "timestamp": "2026-05-04T10:25:08+03:00",
          "tree_id": "8937b2257829d6008d51a89e454bcb74484d4c25",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/fa00aa79a994c9fe6cb391caefa0170c759cd72e"
        },
        "date": 1777880125105,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29536,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3545,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9334,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64330,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 886,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155200,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6873,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84464,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 770220,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7690200,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9566,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48300,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40202,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "a576d5e911a0e04c6996ef0c9b44285d57afd507",
          "message": "chore: release v0.5.6",
          "timestamp": "2026-05-04T10:51:14+03:00",
          "tree_id": "74a0c127a47a25efcb051d47e28ef1a24dddc4bd",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/a576d5e911a0e04c6996ef0c9b44285d57afd507"
        },
        "date": 1777881673882,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28794,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3688,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9270,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 62774,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 888,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 142430,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7092,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83467,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 749560,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7493300,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9806,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48443,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39823,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "0ddde3a8f96edbbb711a9b231f0e02de53dd7efa",
          "message": "test: strengthen copy_dispatched probe to require exit code 0\n\nThe probe previously only checked that the server didn't return a\nSyntaxException, which meant it returned true even when COPY was\ndispatched but failed (e.g. due to keyword parsing bugs). Now it\nrequires actual success.",
          "timestamp": "2026-05-05T09:17:44+03:00",
          "tree_id": "7e7ddfbddaf72749ac23f6a2fe8cbf0365bfab6b",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/0ddde3a8f96edbbb711a9b231f0e02de53dd7efa"
        },
        "date": 1777962465253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29628,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3666,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9621,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 67499,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 873,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 151000,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7384,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83740,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 751770,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7520000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10110,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48845,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39846,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "b504b27224ebc38ca6f1555ba9646e2215f775ab",
          "message": "docs: implementation plan for Unix domain socket support (SP21)\n\nSplit into short-range and long-range strategies:\n- SP21a: built-in TCP-to-UDS proxy (implementable now, no driver changes)\n- SP21b: migrate to native driver UDS once scylla-rust-driver#1616 ships\n\nUpstream refs: scylladb/scylla-cqlsh#67, scylladb/scylla-rust-driver#1616",
          "timestamp": "2026-05-05T09:25:07+03:00",
          "tree_id": "41f8965d9b8e6c19b07af98d9d95fcb8b2f44de8",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/b504b27224ebc38ca6f1555ba9646e2215f775ab"
        },
        "date": 1777962908578,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29774,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3562,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9370,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65503,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 856,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 156560,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7170,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86209,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 793580,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7947000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10027,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46813,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40941,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "83dde53dd1ddcbea4a8e06cf8ce820d7a64d8b11",
          "message": "chore: release v0.5.7",
          "timestamp": "2026-05-05T09:54:32+03:00",
          "tree_id": "acb2fb3c85ec876c409bfaabba9a31acf899bdb5",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/83dde53dd1ddcbea4a8e06cf8ce820d7a64d8b11"
        },
        "date": 1777964667668,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 27311,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3331,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8687,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 60580,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1008,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 135380,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5433,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 79759,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 720310,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7265600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8266,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 39500,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 36260,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "6e04df99a3d9505334dc6ed3fbe3935eab71e7a1",
          "message": "fix: use Python cqlsh-compatible tracing toggle messages\n\nTRACING ON now prints \"Tracing is enabled\" and TRACING OFF prints\n\"Tracing is disabled\" to match the legacy Python cqlsh output that\ndtests (cql_tracing_test.py) rely on.\n\nFixes #157",
          "timestamp": "2026-05-05T12:02:38+03:00",
          "tree_id": "a6cc4aff31365943fd6997d3acfcaf391750b326",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/6e04df99a3d9505334dc6ed3fbe3935eab71e7a1"
        },
        "date": 1777972358244,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 27286,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3343,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8707,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 60700,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1003,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 134920,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5411,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 79582,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 720020,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7309100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8315,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 39420,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 36309,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "d581edcd57e40e08b46fe098ef658c7715d1d099",
          "message": "chore: release v0.5.8",
          "timestamp": "2026-05-05T12:18:28+03:00",
          "tree_id": "cee2b4a8b9a8f78afefc5fd98b3607bce544588e",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/d581edcd57e40e08b46fe098ef658c7715d1d099"
        },
        "date": 1777973300010,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29410,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3504,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9455,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65714,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 870,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155740,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7200,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85036,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 788410,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7846400,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9717,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46865,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40247,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "5431f47cf28129e195fff2d7446dde98e77ca4a8",
          "message": "fix: support // line comments in CQL parser (Python cqlsh compat)\n\nAdd // as a line comment delimiter alongside the existing -- support.\nPython cqlsh accepts // comments, and tools/tests use them (e.g.\n'DESCRIBE SCHEMA; // post-line comment'). Without this, the //\ntext was sent to the server causing syntax errors.\n\nAlso adds comprehensive tests covering the CASSANDRA-17667 pitfall\nwhere /* and */ inside string literals were incorrectly treated as\ncomment delimiters.\n\nCloses #156",
          "timestamp": "2026-05-05T14:56:41+03:00",
          "tree_id": "6752c68050f3e8117e7280f31119b81883eee15d",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/5431f47cf28129e195fff2d7446dde98e77ca4a8"
        },
        "date": 1777982803458,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29684,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3561,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9345,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 67402,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 854,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153770,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7321,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85545,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 785790,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7893200,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9964,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46245,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 41105,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "8008abede88379028afdc89d36032cd4c7fe7c21",
          "message": "chore: release v0.5.9",
          "timestamp": "2026-05-05T15:03:27+03:00",
          "tree_id": "75eeeec725c68b0d7ed25505463a3e9a0e81f5b4",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/8008abede88379028afdc89d36032cd4c7fe7c21"
        },
        "date": 1777983222127,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 30001,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3537,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9369,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65397,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 871,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155630,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7335,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85319,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 784740,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7863800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9737,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48868,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39813,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "e62a853db407ab56dcfc628fa70fce70e370b344",
          "message": "test: add auth integration tests and SSL+Auth CI job\n\nAdd auth_tests.rs with tests for non-admin role creation, login,\npermission denial, and wrong password rejection. Update ssl_tests.rs\nto support running against external TLS-enabled instances.\n\nAdd Integration Tests (SSL + Auth) CI job that starts ScyllaDB with\nPasswordAuthenticator, CassandraAuthorizer, and client TLS encryption.\n\nRefs: #161",
          "timestamp": "2026-05-07T16:57:11+03:00",
          "tree_id": "2b8f8696ed06a5d64746aff12dffdf386011a11c",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/e62a853db407ab56dcfc628fa70fce70e370b344"
        },
        "date": 1778162846008,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29467,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3622,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9615,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 66240,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 902,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153420,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7588,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 14,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86826,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 740640,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7416000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10184,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 50118,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39539,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "3c4ae2f18e6b784864c326690701ca9c8a47156f",
          "message": "chore: release v0.5.10",
          "timestamp": "2026-05-07T17:17:49+03:00",
          "tree_id": "223ff3341b7b14f06913759eb1318530c15c89f2",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/3c4ae2f18e6b784864c326690701ca9c8a47156f"
        },
        "date": 1778164081597,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29539,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3437,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9393,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 66107,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 857,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155870,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7340,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85977,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 786920,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7901800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9642,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49085,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39886,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "7aae5cfc14df1382d4ee4253bb332be566289b87",
          "message": "fix(driver): address PR review feedback for proxy translator\n\n- Resolve DNS hostnames via tokio::net::lookup_host instead of\n  addr.parse::<SocketAddr>() which silently fails for domain names\n- Add PoolSize::PerHost(1) to limit connections per node (cqlsh is\n  single-user; also mitigates connection explosion through proxy)\n- Remove unused detect_proxy() function and proxy_address() getter\n- Trim module docs to match actual always-install strategy\n\nRefs #164",
          "timestamp": "2026-05-09T23:46:34+03:00",
          "tree_id": "70da0506327473406e3ae36aa32770fdc448f158",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/7aae5cfc14df1382d4ee4253bb332be566289b87"
        },
        "date": 1778360183525,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29022,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3692,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9303,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63094,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 862,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 142860,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7722,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84115,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 754810,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7495000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10050,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 50602,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39562,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "7b6d0cadf76d68991d31c7071f3bdf110688367c",
          "message": "chore: release v0.5.11",
          "timestamp": "2026-05-11T10:26:40+03:00",
          "tree_id": "6fd468b8eaa3ea6bfb0b74d8b6f6e1aba5a71818",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/7b6d0cadf76d68991d31c7071f3bdf110688367c"
        },
        "date": 1778484984131,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29898,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3443,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9200,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64715,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 860,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 164610,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7139,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84905,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 788060,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7870200,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9943,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47509,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39748,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roy@scylladb.com",
            "name": "Roy Dahan",
            "username": "roydahan"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "fd278c539aeb7b477b3ba5dd3abfbd7d2c1de3b4",
          "message": "ci: pin GitHub Actions to commit SHAs\n\nPin all external GitHub Actions to full commit SHAs to reduce supply\nchain attack surface. Upgrade outdated actions to their latest versions.\n\nReference: https://github.com/scylladb/scylladb/pull/29421",
          "timestamp": "2026-06-11T18:15:51+03:00",
          "tree_id": "a1da57d4518f183fa22402fc52a3890182584d16",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/fd278c539aeb7b477b3ba5dd3abfbd7d2c1de3b4"
        },
        "date": 1781191609364,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29732,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3721,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9411,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63310,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 875,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 145780,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7587,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 18,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84944,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 764650,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7632100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10382,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 52394,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38804,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "57fb876c5fcf1be6525f9b0b822c31ec84983056",
          "message": "chore: release v0.5.12",
          "timestamp": "2026-06-11T19:23:53+03:00",
          "tree_id": "990d3229312a8e0192215d0adb64193dfac8cbe2",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/57fb876c5fcf1be6525f9b0b822c31ec84983056"
        },
        "date": 1781195721195,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29677,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3660,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9280,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 62518,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 840,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154510,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7248,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 16,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 87607,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 804630,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 8023300,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9880,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 50489,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38405,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "73635e6d2484199cac5088dd74560bffa5d74595",
          "message": "ci(renovate): show semver versions in GitHub Actions digest PRs\n\nAdd helpers:pinGitHubActionDigestsToSemver preset so Renovate extracts\nthe actual semver tag (e.g. v6.0.2 → v6.0.3) when updating SHA-pinned\nGitHub Actions, instead of only showing opaque digest fragments.\n\nEnable commitBodyTable to include a version table in commit messages\nshowing datasource, package, and version change.\n\nThis keeps SHA pinning for security while making digest update PRs\ninformative with proper version context, release notes, and diffs.",
          "timestamp": "2026-07-07T19:52:27+03:00",
          "tree_id": "f92a81fbda49bb72f9f8e41d952c4327f68fddd7",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/73635e6d2484199cac5088dd74560bffa5d74595"
        },
        "date": 1783443772410,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 27866,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3396,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8839,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 60239,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 994,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 136730,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5457,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 79960,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 707480,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7128000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8187,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 38008,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37263,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "a6af72ede5dc98525a0a0da8d78f9db0aef4776a",
          "message": "chore: release v0.5.13",
          "timestamp": "2026-07-30T08:41:29+03:00",
          "tree_id": "7cb68f8c603aa4ecaba9b83fd91556218943e58c",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/a6af72ede5dc98525a0a0da8d78f9db0aef4776a"
        },
        "date": 1785390731208,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29230,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3595,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9461,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65349,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 857,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154050,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7890,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 87161,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 792680,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7918100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10340,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46961,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 41400,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "9828df145446c0f1bba2bb1b626fefc849918f52",
          "message": "chore: commit Cargo.lock for reproducible/downstream builds\n\ncqlsh-rs is a binary crate, so the lockfile belongs in version control:\nit pins the exact dependency graph for `cargo install --locked`, makes CI\nruns reproducible, and is required by downstream packagers (nixpkgs needs\nit to compute dependency hashes).\n\nAlso adds a CI check (`cargo metadata --locked`) so the lockfile cannot\nsilently drift out of sync with Cargo.toml. As a side effect the\n`hashFiles('**/Cargo.lock')` cache keys already used by the bench\nworkflow now actually resolve to a file.\n\nCloses #172\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-30T09:34:55+03:00",
          "tree_id": "fb1942801e6d43e43e5278205a2a4f1eb577c978",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/9828df145446c0f1bba2bb1b626fefc849918f52"
        },
        "date": 1785393881878,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28570,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 4014,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9554,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64638,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 837,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 144890,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7625,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 14,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84787,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 763810,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7726000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9816,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 50160,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37417,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "394e81563900abad6e0d9d1c1b2d0ed7a5ce3b8d",
          "message": "fix(pager): detect BusyBox less instead of assuming GNU flags\n\nInteractive SELECT output was blank in the Alpine Docker image: the pager\nalways invoked `less -R -S -P<prompt>`, but Alpine only ships `less` as a\nBusyBox applet. BusyBox has no `-P`, so it exited with a usage error and we\nkept piping rows into a dead process. Its `-R` also means the opposite of\nGNU's (\"remove color escape codes in input\" vs \"pass them through\").\n\n`less --version` is now probed once per process and classified:\n\n* real less (GNU or Alpine's POSIX-regex build) -> `-R -S -P<prompt>`\n* BusyBox applet                                -> `-S -R`\n* unrecognized `less`                           -> `-S` only\n* `less` not executable at all                  -> skip straight to `more`\n\nBusyBox gets `-R` deliberately: colors cannot survive there either way, and\nwithout it BusyBox prints the escape sequences as literal `[38;5;13m` text\nall over the table.\n\nThe Dockerfile also installs the real `less` package, so the image keeps the\nprompt line and colored output rather than the degraded BusyBox path.\n\nCloses #175\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-30T11:02:01+03:00",
          "tree_id": "a5efde7e81633743b9814d5512048ea0fef5e9db",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/394e81563900abad6e0d9d1c1b2d0ed7a5ce3b8d"
        },
        "date": 1785399020468,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28803,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3715,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9325,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64818,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 860,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154940,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7365,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86252,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 797200,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7953800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9604,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49189,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39756,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "55967c0f9bf66cfa30829df46c3f8a1a9fb61327",
          "message": "ci: test the Docker image end-to-end through a PTY\n\nThe Rust suite runs a locally built binary on a glibc host, so nothing\nverified the artifact users actually run. #175 was the result: the Alpine\nimage shipped `less` only as a BusyBox applet, and every interactive SELECT\nrendered nothing while all 650+ tests stayed green.\n\nAdds `tests/docker/test_docker_image.py` — pytest + pexpect, treating the\nimage as a black box:\n\n* batch mode: `--version`, `-e \"SELECT ...\"`, non-root uid, and no paging\n  either with or without a tty\n* image contents: `less` is real less, not the BusyBox applet\n* interactive mode over a real PTY: banner and prompt, paged SELECT (rows on\n  screen, `q` returns to the prompt), PAGING OFF, DESCRIBE, tab completion,\n  Ctrl-D exit\n\nAssertions match only text the pager can produce — the table frame and the\n`(N rows)` footer — because the REPL echoes and re-highlights what you type,\nso matching a column name would match the echo and pass on a broken pager.\nPager error strings are matched as expect alternatives so a regression fails\nin a second with the transcript attached instead of timing out silently.\n\nThe \"batch does not page\" case is checked twice, because the no-tty half\ncannot regress on its own: the second runs `docker run -t` with `$PAGER` set\nto a sentinel that would swallow the table, so paging `-e` output whenever\nstdout is a terminal shows up as missing rows rather than passing quietly.\n\nPython rather than Rust is deliberate. These tests touch no cqlsh-rs\ninternals — they run `docker run` and assert on what a user sees — so Rust\nbuys no reuse, while `pexpect` provides the pty driving, expect-with-\nalternatives and transcript capture that a Rust harness would hand-roll.\nThey also need a built image and a live database, so they could never be a\nplain `cargo test`. The repo already runs pytest under uv for the comparison\nbenchmarks; `tests/docker/pyproject.toml` mirrors that layout, with a\ncommitted lockfile, so setup is `cd tests/docker && uv run pytest`.\n\nThe `Docker Image Tests` workflow builds the image from the same musl binary\nthe release pipeline uses, runs the suite against a live ScyllaDB on a\nuser-defined network, and can also point at an already published tag via its\n`image` input. It triggers on paths that can change the image (including\n`Cargo.lock`, tracked since #172, since a lockfile-only bump still changes\nthe binary) and on every push to main; the `skip-docker-image-tests` label\nopts a PR out of the ~5 min musl build when the change cannot affect the\npackaged artifact.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-30T14:59:57+03:00",
          "tree_id": "1954f030b4c7d36388d70dc0779d15f2ca0e422e",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/55967c0f9bf66cfa30829df46c3f8a1a9fb61327"
        },
        "date": 1785413303018,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29155,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3578,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9339,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64512,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 846,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155470,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7411,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86258,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 794710,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7877500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10599,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49003,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39934,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "002dc58e1650f2b614508abad1f3d7762ec11ce9",
          "message": "chore: release v0.5.14",
          "timestamp": "2026-07-30T15:14:19+03:00",
          "tree_id": "921d33e4864bf9880fbe12db222dc2a008f7561c",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/002dc58e1650f2b614508abad1f3d7762ec11ce9"
        },
        "date": 1785414159218,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29127,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3557,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9275,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63977,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 846,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154280,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7300,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85936,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 789130,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7888700,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9690,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48997,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40368,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "2a4bb9d4084f94ab5e0b038844ab41d67bdcac44",
          "message": "ci(homebrew): drop the scheduled run, trigger per release instead\n\nmacOS runner minutes are expensive and nothing changes between formula\nchanges, so a weekly cron buys very little. Remove it:\n\n- No `schedule:` trigger. The formula is validated on pull requests that\n  touch it, and on demand via workflow_dispatch.\n- Skip the two macOS `install` jobs on pushes to main — the pull request\n  already ran them against the same files. Only `documented-flow`, which\n  needs the formula to be on main, runs there.\n- Because the release pipeline's formula bump commit carries a skip-ci\n  marker, dispatch the workflow explicitly after a successful bump. That is\n  one run per release, which is when a stale checksum would actually bite.\n\nNote: this message deliberately avoids writing that marker literally —\nGitHub honours it anywhere in a commit message and would skip CI for this\ncommit.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-30T17:43:48+03:00",
          "tree_id": "df3661f2e2ecf44f938aa810cb2e9dccb0f957e5",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/2a4bb9d4084f94ab5e0b038844ab41d67bdcac44"
        },
        "date": 1785423137918,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29042,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3638,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9259,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64394,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 844,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154120,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7284,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85637,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 793420,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7838000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9686,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48428,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40215,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "df806d7bf3ab4d045fd8cad4a16edc51c67d0a48",
          "message": "ci(homebrew): trust the tap before installing from it\n\nNewer Homebrew refuses to load formulae from untrusted third-party taps\nin non-interactive sessions, which broke the documented-flow job on main\n(run 30553142665). Add `brew trust scylladb/cqlsh-rs` after tapping in\nboth Homebrew CI jobs, and document the same step in the README, the\nbook, and the generated release notes so the published install\ninstructions keep working.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-02T10:47:02+03:00",
          "tree_id": "3b071524d1404789f0faa979e3ba6ec24f09fb9d",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/df806d7bf3ab4d045fd8cad4a16edc51c67d0a48"
        },
        "date": 1785657389468,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 27366,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3344,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8608,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 59584,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1009,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 135880,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5599,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85789,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 775490,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7812000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8304,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 41313,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 37160,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "c322f8e9d1c15ad1a6e2190f97f76d41e138db0c",
          "message": "chore: release v0.5.15",
          "timestamp": "2026-08-02T10:59:24+03:00",
          "tree_id": "423b71aa0f14f7525a03de6aa8882a24c801ccfc",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/c322f8e9d1c15ad1a6e2190f97f76d41e138db0c"
        },
        "date": 1785658067924,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29250,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3590,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9208,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64544,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 854,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153480,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7324,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86141,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 788080,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7868000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9473,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 50904,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40845,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "2a34cc2b7ab80dec0598f56f9cd069b5d6cb004d",
          "message": "fix(driver): address MSRV and test-isolation review feedback\n\n- Replace `cfg_select!` (stabilized only in Rust 1.95) with ordinary\n  `#[cfg]` blocks in `is_unix_socket` so the module compiles on the\n  Rust 1.70+ toolchains the README advertises.\n- Generate a unique per-run keyspace in `test_uds_ddl_dml_query` instead\n  of the fixed `uds_test` name, so runs against a persistent external\n  instance (`CQLSH_TEST_MAINTENANCE_SOCKET`) cannot collide with or drop\n  pre-existing data.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-02T11:23:20+03:00",
          "tree_id": "d4622e7e3252f818cdd33ac110513576dd43c8bd",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/2a34cc2b7ab80dec0598f56f9cd069b5d6cb004d"
        },
        "date": 1785659517413,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28871,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3569,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9130,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 62407,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 842,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 153170,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7509,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 86182,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 787610,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7876300,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9718,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 50181,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39353,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "8590a99876dd37666c08a027d435dd455ab7b99e",
          "message": "chore: release v0.5.16",
          "timestamp": "2026-08-04T09:56:50+03:00",
          "tree_id": "a6a75c09cfba8ff19f32c3b309201b55baea90bd",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/8590a99876dd37666c08a027d435dd455ab7b99e"
        },
        "date": 1785827111862,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 26116,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3343,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8462,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 58774,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 1003,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 131800,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5897,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 78891,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 711330,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7195800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8373,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 42582,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 36507,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "7f30e0ac9a432fa1e14df0a55b44d342c557efaf",
          "message": "fix(pager): stop mutating $PAGER in tests so cargo test cannot hang on a TTY\n\n`cargo test` hung on an interactive terminal at\npager::tests::page_content_with_cat_pager:\n\n    [?1049h[24;1H[?1h=hello world\n    test title  line 1/1\n    test pager::tests::page_content_with_cat_pager has been running for over 60 seconds\n\nThat status line is less's, produced by less_args(Full, \"test title\") —\nproof a test which had set PAGER=cat ended up in the less fallback.\n\nEach of the 13 pager tests set and then removed the process-global PAGER\nvariable while libtest ran them on parallel threads, so one test's\nremove_var could land between another's set_var and its page_content\ncall. The victim then found no PAGER and fell through to the real `less`,\nwhich is spawned with inherited stdin/stdout: on a terminal it enters the\nalternate screen and waits for `q`, hanging the whole run. Piped stdout\nhides this, because a non-interactive less just copies its input to stdout\nand exits 0 — which is why CI never caught it.\n\nSerializing the tests with a mutex would not have been enough. Writing the\nenvironment races with every other thread that reads it —\nresolve_history_path in src/repl.rs calls std::env::var, reached by\nrepl::tests::history_enabled_returns_path — and on Unix a concurrent\nsetenv/getenv is a data race that no test-local mutex fixes, since the\nreaders do not hold it. So take the pager as a parameter instead: private\npage_content_with / page_stream_with carry it explicitly, the public\npage_content / page_stream stay thin wrappers that read $PAGER, and no\ntest touches process-global state at all.\n\nTwo tests also asserted nothing reliable. `grep -q` / `wc -l` only proved\npage_content returned Ok, and a non-zero exit from $PAGER is ignored while\nresolution walks on to `less` — so a regression emptying the temp file\nwould still return Ok on a pipe, or seize a real terminal, rather than\nfail. Replace them with a /bin/sh probe that copies the file it is handed\nto a known path and always exits 0, then assert on the captured bytes. Its\nscript body is a constant that derives its own output path from `$0`\nrather than interpolating the temp path, so a TMPDIR containing shell\nmetacharacters cannot rewrite the redirection; it is cfg(unix), since it\nneeds /bin/sh and $PAGER is a POSIX concept.\n\nVerified under a real pty (script -qec): 6 consecutive `cargo test --lib`\nruns and `cargo test --all-features` pass, where the same loop previously\nhung past a 10 minute timeout. Mutating the expected bytes fails\npage_content_writes_temp_file deterministically. With TMPDIR set to a\ndirectory named `tmp;dir$x&y` the probe tests pass, and fail on the\nearlier interpolating version. Compiling with every cfg(unix) forced off\n(cargo check --all-targets --all-features) is clean, covering the Windows\ntarget.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-08-04T22:58:47+03:00",
          "tree_id": "8fa4be28f8de8eb2fd044d16a021b8e557261fac",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/7f30e0ac9a432fa1e14df0a55b44d342c557efaf"
        },
        "date": 1785874054197,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29139,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3741,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9266,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 62987,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 839,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 143760,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 8129,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85645,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 772500,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7731500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9877,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 52772,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39126,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "a18249f8bc461edf404048acb8454e86ce643f4d",
          "message": "chore: release v0.5.17",
          "timestamp": "2026-08-05T00:27:16+03:00",
          "tree_id": "753dd4adb07917d894d300ec1b12cca530fba29f",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/a18249f8bc461edf404048acb8454e86ce643f4d"
        },
        "date": 1785879285794,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 19202,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 1,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2443,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6331,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 41242,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 700,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 92564,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 4217,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 4,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 56300,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 516730,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5043000,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 6434,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 32179,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 26070,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e20f354887af2bb1e89d8700420ebe29a3f0203",
          "message": "fix(deps): bump async-trait to 0.1.92 to fix clippy double_must_use (#202)\n\nNewer stable clippy flags `clippy::double_must_use` on code generated by\n`#[async_trait]` (19 errors on `CqlDriver` in src/driver/mod.rs), which\nfails the Clippy CI job on every PR. async-trait 0.1.92 resolves the lint\nin its generated code (dtolnay/async-trait#303).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-01T16:06:36+02:00",
          "tree_id": "7f7c855bcc0e0795b929296b926245a1bd09107e",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/1e20f354887af2bb1e89d8700420ebe29a3f0203"
        },
        "date": 1793542780632,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 25144,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3329,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8502,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 60926,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 943,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 129539,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5212,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 73810,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 651710,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 6450800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9170,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 40697,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 35194,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5d15ba427a4d044bab823e321f85d4e3a31e297",
          "message": "fix(describe): use server-side DESCRIBE INDEX for CREATE INDEX statements (#200)\n\n* fix(describe): use server-side DESCRIBE INDEX for CREATE INDEX statements\n\nDESCRIBE INDEX/TABLE/KEYSPACE rebuilt CREATE INDEX from the `target`\noption alone, which dropped CUSTOM/USING/WITH OPTIONS for custom indexes\n(vector, full-text) and cut JSON targets (local, vector, full-text\nindexes) at the first comma.\n\nAsk the server for the exact statement via `DESCRIBE INDEX ks.idx`\n(ScyllaDB, Cassandra 4.0+) and fall back to the client-side rebuild on\nservers without server-side DESCRIBE.\n\nFixes #199\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(describe): skip local-index test on servers without local indexes\n\n`CREATE INDEX ... ((p), v)` is ScyllaDB-only; Cassandra 4.1/5.0 reject it\nwith a SyntaxException, which failed the Cassandra integration jobs.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(describe): log why server-side DESCRIBE INDEX fell back\n\nA transient error (e.g. a timeout) on a server that supports DESCRIBE\nsilently fell back to the client-side rebuild; log it at debug level.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(describe): terminate server-side CREATE CUSTOM INDEX with a semicolon\n\nScyllaDB's custom_index::describe_with_target (vector, full-text, pattern\nindexes) builds create_statement without a trailing `;`, so the printed\nstatement could not be replayed as-is. Append one when missing.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(describe): reference SCYLLADB-5905 for the missing custom-index semicolon\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-01T17:34:11+02:00",
          "tree_id": "7c214a6910bdc581046df737728c3d154141d264",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/b5d15ba427a4d044bab823e321f85d4e3a31e297"
        },
        "date": 1793547937093,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29083,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3670,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9308,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65701,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 845,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154120,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7202,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 81626,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 749960,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7517500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10095,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46383,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 41100,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "7df6c8ac7095281b9591a70a36dea0db475aa89a",
          "message": "ci(release): mint release-plz token from a GitHub App instead of a PAT\n\nReplace the RELEASE_PLZ_TOKEN personal access token with a short-lived\ninstallation token from actions/create-github-app-token. Requires repo\nsecrets RELEASE_APP_CLIENT_ID and RELEASE_APP_PRIVATE_KEY.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T12:36:25+02:00",
          "tree_id": "bc22e6a8a5de2418904579d0f2bbc3046e96d7d9",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/7df6c8ac7095281b9591a70a36dea0db475aa89a"
        },
        "date": 1793616288582,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29180,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3597,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9348,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65013,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 849,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155820,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7226,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 82035,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 754710,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7583500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9974,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45425,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39933,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "efc7601cabdfd216e6b71245b2201c1ccf58c903",
          "message": "chore: release v0.5.18",
          "timestamp": "2026-11-02T12:36:41+02:00",
          "tree_id": "d8026d6f811068fa736cc30817c50cffe6963c3a",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/efc7601cabdfd216e6b71245b2201c1ccf58c903"
        },
        "date": 1793616320849,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29118,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3563,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9285,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 64438,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 840,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154350,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7239,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83064,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 763280,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7664100,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9865,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45947,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39903,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "94e196247ae15cf670fd7058cbadbb67b843e499",
          "message": "test(docker): page a multi-screen result, add short-SELECT no-pager test\n\nThe pager test used a 1-row SELECT, which now fits on screen and prints\ninline (#184), so sending 'q' left it waiting for a prompt. Query\nsystem_schema.columns instead, and cover the short case separately.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T15:29:29+02:00",
          "tree_id": "66485eb01159336ebd4a7f4f4670883dbbde1357",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/94e196247ae15cf670fd7058cbadbb67b843e499"
        },
        "date": 1793626788355,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28761,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3571,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9326,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 65066,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 877,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 154980,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7319,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 81711,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 751310,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7533400,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10746,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 47283,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40483,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "d590819959a3fa28fb7ef7fbc1cce2307ca2983b",
          "message": "ci: run macOS/Windows PR jobs only when labeled\n\nPR CI now runs the Tests/Build matrix on Linux only. The ci-macos and\nci-windows labels add those OSes; pushes to main and release-plz PRs\n(release-plz-* branches) always run all three. Adding a label triggers\na new run (pull_request 'labeled' type), and a concurrency group cancels\nsuperseded PR runs. Documented in CONTRIBUTING.md, CLAUDE.md, Copilot\ninstructions and the github-actions skill so agents add labels when a\nchange is platform-specific.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T17:22:02+02:00",
          "tree_id": "e913903791cb4690cdea205e12f13812dbdb379b",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/d590819959a3fa28fb7ef7fbc1cce2307ca2983b"
        },
        "date": 1794151843096,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 29014,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3677,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 9436,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 66446,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 873,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 155030,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 7261,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 81774,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 748880,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7540800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10470,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 48377,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39677,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "c0301588feb75c631bde36fc27de2fa40d1a919b",
          "message": "fix(tracing): append the \"Request complete\" row to trace output\n\nPython cqlsh (cqlshlib/tracing.py) ends every trace table with a\n\"Request complete\" row built from system_traces.sessions: timestamp\nstarted_at + duration, source = coordinator, source_elapsed = duration.\ncqlsh-rs stopped at the last event, so scylla-dtest\ncql_tracing_test.py::TestCqlTracing::test_tracing_simple failed with\n'Expected substring \"Request complete\" was not found'.\n\nCompute finished_at in the driver and append the footer row in\nprint_trace. Port test_tracing_simple into the integration suite\n(dtest_cql_tracing_tests, plain category).\n\nFixes #195\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T00:02:52+02:00",
          "tree_id": "f8e5cbcd47545aaac26a301d0e34003ffe9ceae3",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/c0301588feb75c631bde36fc27de2fa40d1a919b"
        },
        "date": 1794262193859,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 15940,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 1,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2010,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 5167,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 38485,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 591,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 93086,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 4489,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 6,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 49087,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 431260,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 4270900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 5773,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 24631,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 21634,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "214342f990443bded8dbab7cfa0f25f53256285d",
          "message": "fix(copy): honor ESCAPE in unquoted COPY FROM fields\n\nPython cqlsh writes COPY TO with csv.writer(escapechar='\\\\',\ndoublequote=False), which leaves fields like back\\\\slash and q\\\\\"uote\nunquoted, and its csv.reader unescapes them. The csv crate applies\nESCAPE only inside quoted fields, so COPY FROM stored the backslashes\nliterally and split a\\\\,b into two fields.\n\nRead COPY FROM records with a small reader that follows Python's\ncsv.reader rules: ESCAPE applies in quoted and unquoted fields, and\nESCAPE == QUOTE means doublequote. Like Python (which opens the file\nwith newline=''), \\n, \\r\\n and a lone \\r each end a record outside\nquotes, and ESCAPE at end of input reads as an escaped newline.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T00:03:09+02:00",
          "tree_id": "9f413766737442ebb14d17c3d028f8a44ba6df22",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/214342f990443bded8dbab7cfa0f25f53256285d"
        },
        "date": 1794262248173,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 20565,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2611,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6746,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 46853,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 613,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 108390,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5472,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 60899,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 530310,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5279200,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8080,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 35367,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 29371,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "338c472569c036942334bc4bb2d3eec8db46dd3a",
          "message": "fix(format): format float/double like Python cqlsh's %g precision\n\nQuery output printed floats with Rust's shortest round-trip repr and\nignored float_precision/double_precision; COPY TO used them as a fixed\nnumber of decimal places (0.50000 instead of 0.5).\n\nPort Python cqlsh's formatting.format_floating_point_type: precision is\nsignificant digits, widened by the integer digits when the value prints\nin fixed notation, then rendered with C's %g (no trailing zeros,\nscientific notation for large/small exponents).\n\n- display: [ui] float_precision / double_precision from cqlshrc, both\n  defaulting to 5 like scylla-cqlsh; double_precision applies only to a\n  top-level double column, doubles nested in collections/UDTs use\n  float_precision, as in Python cqlsh\n- COPY TO: FLOATPRECISION (5) / DOUBLEPRECISION (12) use the same\n  algorithm; floats and doubles nested in collections/tuples/UDTs get\n  FLOATPRECISION, and nested floats, doubles and decimals get\n  DECIMALSEP, as in Python's ExportProcess\n\nPort the scylla-dtest coverage (cql_cast_test.py float/double casts,\ncqlsh_tests.py test_float_formatting and test_copy_to) into\ntests/integration/float_format_tests.rs under the plain category.\n\nFixes #194\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-22T16:30:54+02:00",
          "tree_id": "46017c210c6ba6df428fe3262abe298af81b0205",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/338c472569c036942334bc4bb2d3eec8db46dd3a"
        },
        "date": 1795358476761,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 27819,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3174,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8373,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 60453,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 811,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 144820,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6985,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 16,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 85503,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 750370,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7587500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9828,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45698,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 40524,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "bff8cb191ce56c3a9a108e3f78679c198c95c49e",
          "message": "fix(session): fold unquoted USE keyspace names like Python cqlsh\n\n`USE MyKs` stored the name as typed, while the driver switched to the\ncase-folded `myks`, so COPY without an explicit keyspace looked up\nkeyspace_name = 'MyKs' and failed (\"could not determine partition key\" /\n\"could not determine columns\"). `USE \"MixKs\"` failed outright with\n\"Keyspace 'mixks' does not exist\": parse_use_command stripped the quotes\nand the driver call (case_sensitive = false) folded the name again.\n\nResolve the name once, like Python cqlsh's do_use: an unquoted name folds\nto lowercase, a quoted one keeps its case (with \"\" unescaped). The stored\ncurrent keyspace is now the real keyspace name, so the driver switches\nto it case-sensitively, and COPY quotes it when it builds the table spec.\n`-k` at connect is case-sensitive too, as in Python (Cluster.connect\nquotes the name). The prompt shows the resolved name, matching Python\n(`cqlsh:myks>` after `USE MyKs`).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-22T16:31:08+02:00",
          "tree_id": "c0b98b9229e5a1055fa4c66e07ba95513fd2c563",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/bff8cb191ce56c3a9a108e3f78679c198c95c49e"
        },
        "date": 1795358495153,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 26999,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3158,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8425,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 59698,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 832,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 142520,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6831,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 16,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 84087,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 746300,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7463400,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9852,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 45797,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39752,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "e1624b220d12a51819942fd2e927ead4db1adc7d",
          "message": "ci: pin Rust 1.99.1 for tarpaulin integration jobs\n\nSince the runner's stable toolchain moved from 1.99.1 to 1.100.0, every\nassert_cmd test in the integration and SSL+Auth jobs panics under\ncargo-tarpaulin 0.35.4 with \"`CARGO_BIN_EXE_cqlsh-rs` is unset\", on main\nand on every PR. The tarpaulin version, install-action SHA and Cargo.lock\nare the same as in the last green run (Nov 10); only rustc changed.\n\nPlain `cargo test` on 1.100 still passes, and the coverage job is not\naffected because it runs `--lib --bins` only. Pin just the two failing\njobs and go back to @stable once a newer tarpaulin is verified on 1.100+.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T20:59:02+02:00",
          "tree_id": "4b862591ba43594eacfeb10274fc57bfe3acb0dc",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/e1624b220d12a51819942fd2e927ead4db1adc7d"
        },
        "date": 1795461163465,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 25255,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2909,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8094,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 60275,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 887,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 132570,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5275,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 76342,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 675110,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 6716500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10064,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 42104,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 36984,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "4cf8f0ab72efa298201e6d4a5c753cbf69911d0f",
          "message": "fix(tests): locate the cqlsh-rs binary at compile time\n\nSince GitHub Actions moved to Rust 1.100.0, every integration test that\nspawns cqlsh-rs fails with \"`CARGO_BIN_EXE_cqlsh-rs` is unset\", on main\nand on every PR.\n\nassert_cmd's Command::cargo_bin reads CARGO_BIN_EXE_<name> at runtime.\n`cargo test` sets it, but CI runs the tests under cargo tarpaulin, which\nexecutes the test binary directly without it. The fallback looks for the\nbinary next to the test executable, and Rust 1.100 builds test\nexecutables under target/debug/build/<pkg>/<hash>/out/ instead of\ntarget/debug/deps/, so that lookup finds nothing.\n\nUse assert_cmd's cargo_bin_cmd! macro, which reads the path with env!()\nat compile time and works no matter how the test binary is run.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T20:59:28+02:00",
          "tree_id": "500b5fd7199f0fc9cb6ae25c51a9628243664332",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/4cf8f0ab72efa298201e6d4a5c753cbf69911d0f"
        },
        "date": 1795461240322,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 20370,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 1,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2637,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 6735,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 46286,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 641,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 104460,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5654,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 62110,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 547880,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5484600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8084,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 36603,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 28702,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "939b518dd37472f4541eba19cd2ee7288fca549d",
          "message": "docs(plans): update safe mode to [ui] safe_mode and first-word rule\n\nSafe mode follows scylla-cqlsh#278, not #147: the key lives in [ui], the\nprompt shows the whole statement, any statement starting with DROP or\nTRUNCATE is protected, and non-interactive input runs without a prompt.\nTick the safe-mode acceptance boxes.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T22:04:39+02:00",
          "tree_id": "5a922d6e815c5d82862dcd45e047e72d3c172734",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/939b518dd37472f4541eba19cd2ee7288fca549d"
        },
        "date": 1795464786960,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 16488,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 1,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 1948,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 5318,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 37039,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 555,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 83693,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 4024,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 9,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 45642,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 425020,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 4106099,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 4945,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 22275,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 19737,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "3c23e8787cab0fb51cde6ba5a7005e4fd707b7c2",
          "message": "docs(copy): document the SKIPCOLS COPY FROM option\n\nAdd SKIPCOLS to the COPY FROM options table in the book, with the\ndescription Python cqlsh uses, and list it in the COPY FROM step table\nof the plan.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T22:03:40+02:00",
          "tree_id": "8c741100dbe6493e3eac6971c1c34c6c564596d7",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/3c23e8787cab0fb51cde6ba5a7005e4fd707b7c2"
        },
        "date": 1795464845434,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 27130,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3102,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8672,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 61384,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 818,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 148630,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6878,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 16,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83036,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 721430,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7209900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9695,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 44443,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 38305,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "peta.munnings@icloud.com",
            "name": "Peta Munnings",
            "username": "ozpkm"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "af8be02130bea7d091630c519eecd3c30b219002",
          "message": "fix(copy): resolve mixed-case and quoted identifiers at parse time\n\nLike Python cqlsh's do_copy, parse_table_spec now resolves keyspace,\ntable and column names to their stored form (\"Foo\" -> Foo, Foo -> foo)\nand the generated SELECT/INSERT always quotes them. The splitting on\n'(', ',' and '.' ignores punctuation inside quoted identifiers, and\nempty names or unterminated quotes are a parse error instead of a panic.\n\nThe schema lookups and the explicit COPY FROM column list use the\nresolved names directly instead of dequoting them a second time.\n\nA CSV header name (HEADER=true) is matched against the stored names\nbefore trimming, so a column named \" v \" is not mistaken for v.\n\nThe USE and -k keyspace case handling originally in this PR landed on\nmain via #216.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T17:40:25+02:00",
          "tree_id": "6a33e48278d2dc559969149c795b9c614ed60894",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/af8be02130bea7d091630c519eecd3c30b219002"
        },
        "date": 1797436146371,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 17575,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 1,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2165,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 5292,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 40490,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 561,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 87855,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 4159,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 5,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 50167,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 442030,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 4313500,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 5420,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 26036,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 21710,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "351425234+cqlsh-rs-releases[bot]@users.noreply.github.com",
            "name": "cqlsh-rs-releases[bot]",
            "username": "cqlsh-rs-releases[bot]"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "eb5cfd5c81ab4af453f04b63cb08dac34b70ad21",
          "message": "chore: release v0.5.19",
          "timestamp": "2026-12-16T17:42:12+02:00",
          "tree_id": "28f51ef4469fa6614a2954bfbc159f5ab98bb5a3",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/eb5cfd5c81ab4af453f04b63cb08dac34b70ad21"
        },
        "date": 1797436361827,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28014,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 3,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3413,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8906,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 63351,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 804,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 142020,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6911,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 13,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 81283,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 691330,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 6878600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9981,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 50143,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 36921,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "579e885981ed9050094f263033af0a8a63030cf2",
          "message": "ci(release): build darwin targets on macos-latest instead of macos-14\n\nThe scylladb org rejects the macos-14 runner label (\"The configuration\n'macos-14-arm64-us-default' is not supported\"), so both *-apple-darwin\nrelease builds were cancelled instantly. Upload Release Artifacts and\nCreate GitHub Release need every build job, so v0.5.19 was published with\nno assets at all, in both the release-plz path (ci.yml) and the manual\nRelease workflow.\n\nmacos-latest is accepted: the Tests/Build (macos-latest) jobs of the same\nrun succeeded. It is Apple Silicon; x86_64-apple-darwin is cross-built\nthere by rustup's target, as before on macos-14.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T20:16:14+02:00",
          "tree_id": "36f715f86dd124a76719d9c0bcd41f21738c517b",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/579e885981ed9050094f263033af0a8a63030cf2"
        },
        "date": 1797445437974,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 21930,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2625,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 7016,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 48270,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 624,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 110820,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5213,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 62488,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 546230,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5367900,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8238,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 38170,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 29045,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "e6c7a6eadfba5c39068bedc3a0943dfd4be3b75b",
          "message": "ci(release): run release-plz release before release-pr\n\nOn the push that merges a release PR, release-pr ran first, before\nrelease had tagged the version and published it to crates.io. It then\ntreated the just-merged version as unreleased and opened a second\nrelease PR for it: #205 released v0.5.19 and #225 appeared six minutes\nlater with the same bump, conflicting with main.\n\nRunning release first means release-pr sees the new tag and only opens\na PR when there are new changes.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T22:54:31+02:00",
          "tree_id": "fcc9fba1a59f0324a7c885355472f2845b5f0ef3",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/e6c7a6eadfba5c39068bedc3a0943dfd4be3b75b"
        },
        "date": 1797454962861,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 26453,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3132,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8383,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 58983,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 772,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 135120,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6339,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 12,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 77113,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 662390,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 6509800,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 9783,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 46876,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 33732,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "351425234+cqlsh-rs-releases[bot]@users.noreply.github.com",
            "name": "cqlsh-rs-releases[bot]",
            "username": "cqlsh-rs-releases[bot]"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "2e02c6543994a38f9520c09322566f3e538fa4b8",
          "message": "chore: release v0.5.20",
          "timestamp": "2026-12-16T23:01:05+02:00",
          "tree_id": "7d2498645f5ca5604375a3dbedeb436b048f0c60",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/2e02c6543994a38f9520c09322566f3e538fa4b8"
        },
        "date": 1797455350441,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 28700,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 3237,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 8791,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 61091,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 793,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 149490,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 6587,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 83716,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 738000,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 7316600,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 10657,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 49708,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 39069,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fruch@scylladb.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "committer": {
            "email": "israel.fruchter@gmail.com",
            "name": "Israel Fruchter",
            "username": "fruch"
          },
          "distinct": true,
          "id": "c446932b52a98874a7650b1a6efa0f17848208b5",
          "message": "ci: pull Docker Hub images through mirror.gcr.io\n\nAnonymous Docker Hub pulls from GitHub runners hit rate limits: on\n2026-12-16 every integration job of #225 and the Docker image job of #227\nfailed before any test ran, with 429 Too Many Requests or a misleading\n401 \"incorrect username or password\" from auth.docker.io. dockerstatus\nshowed no incident. CI does not log in to Docker Hub, and adding stored\nDocker Hub credentials is not an option.\n\nConfigure mirror.gcr.io (Google's public Docker Hub cache, no login) as a\nregistry mirror, which keeps Docker Hub as the fallback when the mirror\nmisses:\n- dockerd registry-mirrors, via a small composite action, for the jobs\n  that docker run / docker build (integration matrix, SSL + Auth, Docker\n  image tests); inlined in release.yml, whose job checks out the release\n  tag that may predate the action\n- buildkitd-config-inline mirrors for the buildx docker-container\n  builders of the multi-arch image jobs\n\nAll CI images (scylladb/scylla 2026.1/2025.1/6.2, cassandra 4.1/5.0,\nalpine 3.23) are served by mirror.gcr.io today; ghcr.io carries none of\nthem.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-16T23:47:05+02:00",
          "tree_id": "c15508b9abcfe72d09c00818a26af348afa2112a",
          "url": "https://github.com/scylladb/cqlsh-rs/commit/c446932b52a98874a7650b1a6efa0f17848208b5"
        },
        "date": 1797458097597,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cli_parse_args/no_args",
            "value": 21919,
            "unit": "ns"
          },
          {
            "name": "cli_validate/valid_full",
            "value": 2,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/empty",
            "value": 2673,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/minimal",
            "value": 7153,
            "unit": "ns"
          },
          {
            "name": "cqlshrc_parse/full",
            "value": 48463,
            "unit": "ns"
          },
          {
            "name": "config_merge/full_merge",
            "value": 641,
            "unit": "ns"
          },
          {
            "name": "end_to_end_startup/full",
            "value": 110540,
            "unit": "ns"
          },
          {
            "name": "parse_multiline/6_lines",
            "value": 5444,
            "unit": "ns"
          },
          {
            "name": "classify_input/empty",
            "value": 10,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/10",
            "value": 60486,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/100",
            "value": 536420,
            "unit": "ns"
          },
          {
            "name": "format_table/rows/1000",
            "value": 5371300,
            "unit": "ns"
          },
          {
            "name": "format_expanded/rows/10",
            "value": 8014,
            "unit": "ns"
          },
          {
            "name": "format_json_100",
            "value": 39393,
            "unit": "ns"
          },
          {
            "name": "format_csv_100",
            "value": 28453,
            "unit": "ns"
          }
        ]
      }
    ]
  }
}