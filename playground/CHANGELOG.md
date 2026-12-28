# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.1.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v4.0.0...v4.1.0) (2026-12-29)

**Note:** Version bump only for package @cere-ddc-sdk/playground



## [4.0.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.1.2...v4.0.0) (2026-12-22)


### ⚠ BREAKING CHANGES

* **ddc:** CNS records are verified by default. Reads throw CnsRecordVerificationError for records not signed by the bucket owner, the client's own account, or a signer approved by isTrustedCnsSigner. Records written through a browser wallet with 3.x must be stored again. Set verifyCnsRecords: false (CLI: --no-verifyCns) to keep the 3.x behaviour. See MIGRATION.md.


### Features

* **ddc:** verify CNS record signers on read ([#328](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/328)) ([c3163a6](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/c3163a66a38327146e285e59afb0ca679fa80706))



## [3.1.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.1.1...v3.1.2) (2026-12-22)

**Note:** Version bump only for package @cere-ddc-sdk/playground





## [3.1.1](///compare/v3.1.0...v3.1.1) (2026-12-22)

**Note:** Version bump only for package @cere-ddc-sdk/playground





## [3.1.0](///compare/v3.0.2...v3.1.0) (2026-11-04)

**Note:** Version bump only for package @cere-ddc-sdk/playground





## [3.0.2](///compare/v3.0.1...v3.0.2) (2026-10-22)

**Note:** Version bump only for package @cere-ddc-sdk/playground





## [3.0.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.0.0...v3.0.1) (2026-07-30)

**Note:** Version bump only for package @cere-ddc-sdk/playground





## [3.0.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.14.1...v3.0.0) (2026-07-30)


### Features

* **ddc:** Phase 1 protocol compatibility (contract deposits, pallet/type drift fixes) ([#300](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/300)) ([421373e](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/421373e9050fe2e23358ef5e9da27c0bf8b4bb53))



## [2.15.3](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.14.1...v2.15.3) (2025-10-21)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.15.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.14.1...v2.15.0) (2025-06-02)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.14.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.13.0...v2.14.1) (2025-01-28)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.13.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.8...v2.13.0) (2024-10-07)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.12.8](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.7...v2.12.8) (2024-10-02)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.12.7](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.6...v2.12.7) (2024-09-27)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.12.4](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.3...v2.12.4) (2024-08-07)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.12.3](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.2...v2.12.3) (2024-08-01)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.12.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.1...v2.12.2) (2024-07-30)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.12.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.0...v2.12.1) (2024-07-29)

### Bug Fixes

- Cere Wallet signer not triggering 3rd party extensions consent ([#259](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/259)) ([f67e344](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/f67e344a8732fae2b19af557924440f20dcdeac0))

## [2.12.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.11.1...v2.12.0) (2024-07-26)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.11.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.11.0...v2.11.1) (2024-07-10)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.11.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.10.0...v2.11.0) (2024-07-05)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.10.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.9.2...v2.10.0) (2024-06-18)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.9.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.9.1...v2.9.2) (2024-06-05)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.9.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.9.0...v2.9.1) (2024-05-16)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.9.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.8.0...v2.9.0) (2024-05-15)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.8.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.7.0...v2.8.0) (2024-05-14)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.7.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.7.0-rc.2...v2.7.0) (2024-05-06)

### Features

- Add async acknowledgements support ([#245](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/245)) ([cb41f3d](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/cb41f3d40a50135abad2ef567fb5aad5d08124b1))

## [2.7.0-rc.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.7.0-rc.1...v2.7.0-rc.2) (2024-04-17)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.7.0-rc.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.6.1...v2.7.0-rc.1) (2024-04-15)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.7.0-rc.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.6.1...v2.7.0-rc.0) (2024-04-15)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.6.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.6.0...v2.6.1) (2024-04-03)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.6.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.5.0...v2.6.0) (2024-04-02)

### Bug Fixes

- **playground:** Fix Playground DagNode data overflow ([#238](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/238)) ([592414f](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/592414f265f79b22bfa6930e830701ee5561a32d))

## [2.5.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.4.0...v2.5.0) (2024-02-28)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.3.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.2.0...v2.3.0) (2024-02-21)

### Features

- Add Cere Wallet support ([#228](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/228)) ([3cdb22e](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/3cdb22e6caf0bd1ad61c55776515c9242227cd46))
- **blockchain:** Add support for PolkadotJs compatible browser extensions ([#227](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/227)) ([94e5083](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/94e508375a9a34290b825a27a4a2de6bd3f898f5))
- **blockchain:** Update Cere Wallet SDK to allow auto-signing messages during DDC operations ([#231](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/231)) ([78691d6](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/78691d623973d0c4dcd779d4c588a02268bd5313))

### Documentation

- DDC SDK examples directory ([#233](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/233)) ([6ea4564](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/6ea4564b95166ad4d9e533a209b44a51ea5fcabf))

## [2.2.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.1.1...v2.2.0) (2024-02-02)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.1.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.1.0...v2.1.1) (2024-01-31)

### Bug Fixes

- **ddc:** Use proper MAINNET preset blockchain endpoint ([#224](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/224)) ([d8a2f22](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/d8a2f22aab4f0907bc05e6fe772656abbbd76ba1))

## [2.1.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.1...v2.1.0) (2024-01-30)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.0.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0...v2.0.1) (2024-01-12)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.0.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.29...v2.0.0) (2024-01-10)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.0.0-rc.29](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.28...v2.0.0-rc.29) (2024-01-10)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.0.0-rc.28](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.27...v2.0.0-rc.28) (2024-01-09)

**Note:** Version bump only for package @cere-ddc-sdk/playground

## [2.0.0-rc.27](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.26...v2.0.0-rc.27) (2024-01-09)

### Bug Fixes

- **ddc:** Fix sending several excessive messages to already closing upload stream ([#204](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/204)) ([b43dac8](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/b43dac86e77902ebf8bf3eca22fb4b6e51098696))

## [2.0.0-rc.26](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.25...v2.0.0-rc.26) (2024-01-03)

### Bug Fixes

- **ddc:** Properly handle file access errors ([#202](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/202)) ([1224424](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/1224424c8eeadcab63592e195d16ff62620781b7))

## [2.0.0-rc.25](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.24...v2.0.0-rc.25) (2023-12-28)

### Miscellaneous Chores

- Update SDK packages dependencies ([#200](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/200)) ([cade763](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/cade763467a247f621e798b158fdd2fbce86217f))

## [2.0.0-rc.24](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.23...v2.0.0-rc.24) (2023-12-28)

### Features

- **ddc:** Update TESTNET preset to use on-chain network topology ([#199](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/199)) ([0793310](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/079331035769ffbc4ea72959bb74767ffc622c37))

## [2.0.0-rc.23](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.21...v2.0.0-rc.23) (2023-12-21)

### Miscellaneous Chores

- Update node list in TESTNET preset ([#194](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/194)) ([d4b5015](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/d4b5015161955c373a6aaa3a6770ea592ded2e9b))
