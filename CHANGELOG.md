# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.21](https://github.com/scylladb/cqlsh-rs/compare/v0.5.20...v0.5.21) - 2026-12-16

### Other

- pull Docker Hub images through mirror.gcr.io
- *(homebrew)* point formula at v0.5.20 [skip ci]

## [0.5.20](https://github.com/scylladb/cqlsh-rs/compare/v0.5.19...v0.5.20) - 2026-12-16

### Other

- *(release)* run release-plz release before release-pr
- *(release)* build darwin targets on macos-latest instead of macos-14

## [0.5.19](https://github.com/scylladb/cqlsh-rs/compare/v0.5.18...v0.5.19) - 2026-11-23

### Added

- add --safe-mode confirmation for DROP/TRUNCATE

### Fixed

- *(copy)* import counter tables with UPDATE ... SET c = c + ?
- *(copy)* resolve COPY FROM header names against the schema
- *(copy)* quote column names in the COPY FROM INSERT
- *(tests)* locate the cqlsh-rs binary at compile time
- *(session)* fold unquoted USE keyspace names like Python cqlsh
- *(copy)* normalize keyspace/table names for schema lookups
- *(copy)* accept Python cqlsh COPY TO options, honor BEGINTOKEN/ENDTOKEN
- *(format)* format float/double like Python cqlsh's %g precision
- *(copy)* honor ESCAPE in unquoted COPY FROM fields
- *(copy)* escape the escape character in COPY TO output
- *(tracing)* append the "Request complete" row to trace output
- *(pager)* only page output that overflows the screen

### Other

- *(plans)* update safe mode to [ui] safe_mode and first-word rule
- *(copy)* document the SKIPCOLS COPY FROM option
- *(dtest_copy)* make the COPY probe use a valid table name
- pin Rust 1.99.1 for tarpaulin integration jobs
- run macOS/Windows PR jobs only when labeled
- *(docker)* page a multi-screen result, add short-SELECT no-pager test
- *(homebrew)* point formula at v0.5.18 [skip ci]

## [0.5.18](https://github.com/scylladb/cqlsh-rs/compare/v0.5.17...v0.5.18) - 2026-11-01

### Fixed

- *(describe)* use server-side DESCRIBE INDEX for CREATE INDEX statements ([#200](https://github.com/scylladb/cqlsh-rs/pull/200))
- *(deps)* bump async-trait to 0.1.92 to fix clippy double_must_use ([#202](https://github.com/scylladb/cqlsh-rs/pull/202))

### Other

- *(homebrew)* point formula at v0.5.17 [skip ci]

## [0.5.17](https://github.com/scylladb/cqlsh-rs/compare/v0.5.16...v0.5.17) - 2026-08-04

### Fixed

- *(pager)* stop mutating $PAGER in tests so cargo test cannot hang on a TTY

### Other

- *(homebrew)* point formula at v0.5.16 [skip ci]

## [0.5.16](https://github.com/scylladb/cqlsh-rs/compare/v0.5.15...v0.5.16) - 2026-08-02

### Added

- *(driver)* add Unix domain socket support via TCP-to-UDS proxy

### Fixed

- *(driver)* address MSRV and test-isolation review feedback
- *(driver)* cancel active relay connections when the UDS proxy drops
- *(ci)* skip benchmark PR comments for Dependabot PRs
- *(driver)* address review feedback on UDS proxy
- *(ci)* skip benchmark PR comments on fork PRs
- *(driver)* don't overwrite UDS proxy address translator
- resolve clippy and rustfmt warnings from rebase

### Other

- remove .sisyphus from tracking and add to .gitignore
- *(driver)* apply review feedback from wprzytula
- *(homebrew)* point formula at v0.5.15 [skip ci]

## [0.5.15](https://github.com/scylladb/cqlsh-rs/compare/v0.5.14...v0.5.15) - 2026-08-02

### Fixed

- *(homebrew)* drop redundant version field from the formula
- *(homebrew)* make the documented Homebrew install path actually work

### Other

- *(homebrew)* trust the tap before installing from it
- *(homebrew)* drop the scheduled run, trigger per release instead
- *(book)* don't link to a formula path that isn't on main yet

## [0.5.14](https://github.com/scylladb/cqlsh-rs/compare/v0.5.13...v0.5.14) - 2026-07-30

### Fixed

- *(pager)* detect BusyBox less instead of assuming GNU flags

### Other

- test the Docker image end-to-end through a PTY
- commit Cargo.lock for reproducible/downstream builds

## [0.5.13](https://github.com/scylladb/cqlsh-rs/compare/v0.5.12...v0.5.13) - 2026-07-07

### Other

- *(renovate)* show semver versions in GitHub Actions digest PRs

## [0.5.12](https://github.com/scylladb/cqlsh-rs/compare/v0.5.11...v0.5.12) - 2026-06-11

### Other

- pin GitHub Actions to commit SHAs

## [0.5.11](https://github.com/scylladb/cqlsh-rs/compare/v0.5.10...v0.5.11) - 2026-05-09

### Added

- auto-detect proxy and translate peer addresses to contact point

### Fixed

- *(driver)* address PR review feedback for proxy translator

## [0.5.10](https://github.com/scylladb/cqlsh-rs/compare/v0.5.9...v0.5.10) - 2026-05-07

### Fixed

- install ring CryptoProvider and implement TLS NoVerifier

### Other

- add auth integration tests and SSL+Auth CI job
- rename SCYLLA_TEST_* env vars to CQLSH_TEST_*
- add Cargo features to categorize integration tests

## [0.5.9](https://github.com/scylladb/cqlsh-rs/compare/v0.5.8...v0.5.9) - 2026-05-05

### Fixed

- support // line comments in CQL parser (Python cqlsh compat)

## [0.5.8](https://github.com/scylladb/cqlsh-rs/compare/v0.5.7...v0.5.8) - 2026-05-05

### Fixed

- use Python cqlsh-compatible tracing toggle messages

## [0.5.7](https://github.com/scylladb/cqlsh-rs/compare/v0.5.6...v0.5.7) - 2026-05-05

### Fixed

- treat underscore as word character in COPY keyword boundary detection
- handle COPY TO/FROM in non-interactive mode (-e/-f flags)

### Other

- implementation plan for Unix domain socket support (SP21)
- strengthen copy_dispatched probe to require exit code 0

## [0.5.6](https://github.com/scylladb/cqlsh-rs/compare/v0.5.5...v0.5.6) - 2026-05-04

### Fixed

- suppress connection banner in non-interactive mode (-e, -f, pipe)

## [0.5.5](https://github.com/scylladb/cqlsh-rs/compare/v0.5.4...v0.5.5) - 2026-05-04

### Other

- add Makefile and distribution build guide for glibc compatibility

## [0.5.4](https://github.com/scylladb/cqlsh-rs/compare/v0.5.3...v0.5.4) - 2026-04-23

### Fixed

- resolve DESCRIBE <name> across all schema object types
- include WITH clause in DESCRIBE MATERIALIZED VIEW output
- preserve keyspace context after LOGIN in executor mode

### Other

- *(deps)* bump scylla rust driver from 1.5.0 to 1.6.0
- *(renovate)* track scylla rust driver separately from other rust deps
- *(repl)* add unit tests for print_help and print_help_topic

## [0.5.3](https://github.com/scylladb/cqlsh-rs/compare/v0.5.2...v0.5.3) - 2026-04-23

### Other

- *(describe)* convert last subprocess call to in-process for coverage
- *(codecov)* wait for all 5 coverage uploads before posting status
- *(integration)* call library code in-process for coverage-visible tests
- *(executor)* extract CQL execution engine into injectable executor module

## [0.5.2](https://github.com/scylladb/cqlsh-rs/compare/v0.5.1...v0.5.2) - 2026-04-23

### Fixed

- *(repl)* preserve keyspace context across LOGIN

### Other

- *(codecov)* add codecov.yml with sensible thresholds
- *(pager,login)* fix BrokenPipe in pager test; fix login keyspace assertion
- *(login)* add integration test for keyspace preservation after LOGIN

## [0.5.1](https://github.com/scylladb/cqlsh-rs/compare/v0.5.0...v0.5.1) - 2026-04-22

### Fixed

- *(ci)* download only needed artifacts in upload-release-artifacts job

## [0.5.0](https://github.com/scylladb/cqlsh-rs/compare/v0.4.2...v0.5.0) - 2026-04-22

### Added

- *(pager)* replace sapling-streampager with pipe-based streaming pager

### Fixed

- remove misleading "Re-run failed jobs" link from CI summary footer
- update footer text to match renamed workflow
- update CI summary comment in place when all checks pass

### Other

- *(pager,formatter)* add unit tests for PagerWriter and StreamingTableFormatter
- add SP21 streaming pager implementation plan
- consolidate CI summary into single job

## [0.4.2](https://github.com/scylladb/cqlsh-rs/compare/v0.4.1...v0.4.2) - 2026-04-21

### Fixed

- resolve clippy and rustfmt issues after rebase

### Other

- *(describe)* add unit tests for format_property_value
- *(completer)* add unit tests for context detection and filtering
- *(error)* add comprehensive unit tests for error classification
- *(copy)* add unit tests for CSV formatting edge cases
- *(colorizer)* add unit tests for collection and warning colorization
- *(formatter)* add unit tests for JSON formatting and value conversion

## [0.4.1](https://github.com/scylladb/cqlsh-rs/compare/v0.4.0...v0.4.1) - 2026-04-21

### Added

- add Docker Hub publishing for releases and main branch builds

### Fixed

- *(ci)* restore RELEASE_PLZ_TOKEN for release-pr step
- *(ci)* handle release-plz release-pr 403 error gracefully

### Other

- port 34 Python cqlsh dtest integration tests

## [0.4.0](https://github.com/scylladb/cqlsh-rs/compare/v0.3.2...v0.4.0) - 2026-04-20

### Added

- *(SP20)* grammar-aware tab completion with statement-type contexts
- warn on schema version mismatch after connect

### Fixed

- handle LOGIN command in non-interactive mode

### Other

- *(coverage)* collect coverage from all integration test variants
- *(SP20)* add grammar-aware completion implementation plan

## [0.3.2](https://github.com/scylladb/cqlsh-rs/compare/v0.3.1...v0.3.2) - 2026-04-20

### Fixed

- match Python cqlsh error output format with source prefix and error codes

## [0.3.1](https://github.com/scylladb/cqlsh-rs/compare/v0.3.0...v0.3.1) - 2026-04-20

### Other

- *(release)* require integration tests to pass before creating release PRs

## [0.3.0](https://github.com/scylladb/cqlsh-rs/compare/v0.2.0...v0.3.0) - 2026-04-20

### Fixed

- *(describe)* restore accidentally deleted format_property_value function
- *(copy)* handle COPY TO/FROM client-side instead of sending to server
- add WITH clause to DESCRIBE MATERIALIZED VIEW output

## [0.2.0](https://github.com/scylladb/cqlsh-rs/compare/v0.1.0...v0.2.0) - 2026-04-19

### Added

- add --cqlversion and --protocol-version compatibility warnings

### Fixed

- *(ci)* use RELEASE_PLZ_TOKEN for release-pr step
- *(ci)* remove broken release-pr step from release job
- *(ci)* handle 403 error in release-plz release-pr step
- correct DESCRIBE TABLE column ordering, add WITH clause, and include materialized views in DESCRIBE KEYSPACE
- handle SOURCE command client-side in non-interactive mode
- correct debug output assertion for encoding in ui_encoding_from_cqlshrc test
- *(deps)* update rust dependencies
- gracefully skip SSL tests when TLS container fails to start
- *(ci)* address code review feedback on release pipeline
- suppress tracing output for queries against system_traces
- include tables and indexes in DESCRIBE KEYSPACE output
- display null values as blank and trim trailing whitespace
- emit ANSI clear sequences for CLEAR/CLS in non-interactive mode
- print connect/request timeout and ssl in --debug mode
- use microsecond precision (6 digits) for timestamp formatting
- remove unnecessary .into_iter() calls to fix clippy warnings
- *(ci)* exclude benchmark dashboard URL from link checker
- update all fruch/cqlsh-rs links to point to scylladb/cqlsh-rs
- *(ci)* fix GitHub Pages docs deployment conflicts
- *(deps)* update rust crate rustyline to v18
- *(docs)* fix link checker failures in CI
- *(ci)* remove deprecated --exclude-mail flag from lychee link checker

### Other

- add cqlshrc configuration integration tests
- add TLS integration tests with real encrypted ScyllaDB container
- add CONTRIBUTING.md with release process and crates.io setup
- add automated release pipeline with release-plz
- add integration tests for all remaining CLI flags
- implement COPY FROM integration test stubs with real test logic
- update progress roadmap SVG [skip ci]
- *(cql_lexer)* replace tokenize-based strip_comments with zero-alloc scanner
- apply rustfmt formatting to cql_lexer, colorizer, completer
- *(SP18)* add unified CQL lexer with grammar-aware tokenization
- *(ci)* reduce benchmark CI time by lowering criterion warmup/measurement
- *(ci)* optimize benchmark workflow from ~21min to ~5-8min
- *(deps)* update alpine docker tag to v3.23
- *(deps)* update dependency python to 3.14
- configure Renovate for Rust and GitHub Actions dependency updates
- update progress roadmap SVG [skip ci]
- *(SP14)* add mdBook documentation site, CI workflow, and LLM files
- facelift README with community-standard style
# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

<!-- release-plz: next-release -->
