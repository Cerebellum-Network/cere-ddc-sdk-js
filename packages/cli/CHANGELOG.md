# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.1.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v4.0.0...v4.1.0) (2026-12-29)


### Features

* **ddc-client:** trust the bucket owner's delegates for CNS records ([#336](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/336)) ([db5b2f6](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/db5b2f6a42b4811522ff1bbe76ff1ee5499dc761))



## [4.0.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.1.2...v4.0.0) (2026-12-22)


### ⚠ BREAKING CHANGES

* **ddc:** CNS records are verified by default. Reads throw CnsRecordVerificationError for records not signed by the bucket owner, the client's own account, or a signer approved by isTrustedCnsSigner. Records written through a browser wallet with 3.x must be stored again. Set verifyCnsRecords: false (CLI: --no-verifyCns) to keep the 3.x behaviour. See MIGRATION.md.


### Features

* **ddc:** verify CNS record signers on read ([#328](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/328)) ([c3163a6](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/c3163a66a38327146e285e59afb0ca679fa80706))



## [3.1.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.1.1...v3.1.2) (2026-12-22)


### Bug Fixes

* **cli:** validate directory entry names on download ([#332](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/332)) ([8363a66](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/8363a66782d686d4e445be4a357106f3fb4e8d90))



## [3.1.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.1.0...v3.1.1) (2026-12-22)

**Note:** Version bump only for package @cere-ddc-sdk/cli





## [3.1.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.0.2...v3.1.0) (2026-11-04)

**Note:** Version bump only for package @cere-ddc-sdk/cli





## [3.0.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.0.1...v3.0.2) (2026-10-22)

**Note:** Version bump only for package @cere-ddc-sdk/cli





## [3.0.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.0.0...v3.0.1) (2026-07-30)

**Note:** Version bump only for package @cere-ddc-sdk/cli





## [3.0.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.14.1...v3.0.0) (2026-07-30)


### Features

* **ddc:** Phase 1 protocol compatibility (contract deposits, pallet/type drift fixes) ([#300](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/300)) ([421373e](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/421373e9050fe2e23358ef5e9da27c0bf8b4bb53))


### Miscellaneous Chores

* **release:** pre-3.0.0 cleanup — stale docs, dead scripts, engines floor ([#310](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/310)) ([41d9551](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/41d955151ea917b6f54206ce68b367533689d717))



## [2.15.3](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.14.1...v2.15.3) (2025-10-21)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.15.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.14.1...v2.15.0) (2025-06-02)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.14.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.13.0...v2.14.1) (2025-01-28)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.13.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.8...v2.13.0) (2024-10-07)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.12.8](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.7...v2.12.8) (2024-10-02)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.12.7](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.6...v2.12.7) (2024-09-27)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.12.6](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.5...v2.12.6) (2024-09-13)

### Bug Fixes

- **cli:** Make it possible to create public buckets using CLI ([#267](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/267)) ([0025c9a](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/0025c9aa3bb8fb2957aa3dc8bdc414769161c397))

## [2.12.5](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.4...v2.12.5) (2024-09-11)

### Bug Fixes

- **cli:** Add Cere Wallet backup file support in token generation command ([#265](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/265)) ([2944a3c](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/2944a3c141f7196a9018b7a64528194b30af3ab8))

## [2.12.4](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.3...v2.12.4) (2024-08-07)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.12.3](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.2...v2.12.3) (2024-08-01)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.12.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.1...v2.12.2) (2024-07-30)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.12.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.0...v2.12.1) (2024-07-29)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.12.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.11.1...v2.12.0) (2024-07-26)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.11.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.11.0...v2.11.1) (2024-07-10)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.11.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.10.0...v2.11.0) (2024-07-05)

### Features

- Add support for correlationId to group several requests ([#254](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/254)) ([3c264a0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/3c264a0ecb652803bcd67974646f82b99f03d70c))

## [2.10.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.9.2...v2.10.0) (2024-06-18)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.9.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.9.1...v2.9.2) (2024-06-05)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.9.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.9.0...v2.9.1) (2024-05-16)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.9.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.8.0...v2.9.0) (2024-05-15)

### Features

- Add support of signers created from a JSON backup file ([#248](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/248)) ([984ffb7](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/984ffb70ffa4aac8e576e5a8cc9c1f5daaed46d3))

## [2.8.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.7.0...v2.8.0) (2024-05-14)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.7.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.7.0-rc.2...v2.7.0) (2024-05-06)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.7.0-rc.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.7.0-rc.1...v2.7.0-rc.2) (2024-04-17)

### Features

- **cli:** Add CLI option to override default blockchain RPC URL ([#244](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/244)) ([1a8f9fd](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/1a8f9fd95e7a5805d4499d299a2214027b741b3c))

## [2.7.0-rc.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.6.1...v2.7.0-rc.1) (2024-04-15)

### Features

- **cli:** Allow configuring DDC nodes list in CLI config ([#243](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/243)) ([f4295d1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/f4295d1f91e7cec37217604c9334dfeabb2d2e27))

## [2.7.0-rc.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.6.1...v2.7.0-rc.0) (2024-04-15)

### Features

- **cli:** Allow configuring DDC nodes list in CLI config ([#243](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/243)) ([f4295d1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/f4295d1f91e7cec37217604c9334dfeabb2d2e27))

## [2.6.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.6.0...v2.6.1) (2024-04-03)

**Note:** Version bump only for package @cere-ddc-sdk/cli

## [2.6.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.5.0...v2.6.0) (2024-04-02)

### Features

- **cli:** Add auth token management command ([#240](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/240)) ([3fd725a](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/3fd725ae148e58d862056cea8cfafe4c87fef59e))

## [2.5.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.4.0...v2.5.0) (2024-02-28)

### Features

- **cli:** Add commands to download files and directories ([#236](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/236)) ([9634790](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/96347901c0c2d0a15c5a236a1625ab655858bdb1))

## [2.4.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.3.0...v2.4.0) (2024-02-27)

### Features

- **cli:** Introduce DDC command line interface ([#234](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/234)) ([ff948dd](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/ff948ddb4a18f705829ecc09b917caab240a4fd5))
