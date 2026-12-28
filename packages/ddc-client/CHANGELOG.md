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

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client





## [3.1.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.1.0...v3.1.1) (2026-12-22)


### Bug Fixes

* **ddc:** treat NOT_FOUND "unknown cns record" as an absent CNS record ([#329](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/329)) ([1eb6a7b](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/1eb6a7b4f12dc2fbc6ce895beacf92d8d6ed9922))



## [3.1.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.0.2...v3.1.0) (2026-11-04)


### Features

* **ddc:** retry uploads and reads that fail for transient node-side reasons ([#325](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/325)) ([660396a](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/660396a2d2eb40587854a731180a457dd212ad5d))



## [3.0.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.0.1...v3.0.2) (2026-10-22)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client





## [3.0.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v3.0.0...v3.0.1) (2026-07-30)


### Documentation

* fix UriSigner examples that throw, and overstated CommonJS restriction ([#314](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/314)) ([5cf7a6b](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/5cf7a6bff90b3e8ff0fbf3d483a6b95c2a9e1ca6))



## [3.0.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.14.1...v3.0.0) (2026-07-30)


### Features

* **ddc:** Phase 1 protocol compatibility (contract deposits, pallet/type drift fixes) ([#300](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/300)) ([421373e](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/421373e9050fe2e23358ef5e9da27c0bf8b4bb53))


### Bug Fixes

* **blockchain:** send an explicit storage_deposit_limit on ink! deposit calls ([#311](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/311)) ([9264ae2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/9264ae274cdb4055492f41ba517a58ea5a54744b))


### Miscellaneous Chores

* **release:** pre-3.0.0 cleanup — stale docs, dead scripts, engines floor ([#310](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/310)) ([41d9551](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/41d955151ea917b6f54206ce68b367533689d717))



## [2.15.3](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.14.1...v2.15.3) (2025-10-21)

### Bug Fixes

- sync dist files with source code ([aebd879](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/aebd879d69c2f011408b750d03a3bc7e604d9772))

## [2.15.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.14.1...v2.15.0) (2025-06-02)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.14.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.13.0...v2.14.1) (2025-01-28)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.13.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.8...v2.13.0) (2024-10-07)

### Features

- Extend node operation errors with correlation ID and node URL ([#271](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/271)) ([049cb80](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/049cb8058be4db7e11d5d07863f5139bc806e72a))

## [2.12.8](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.7...v2.12.8) (2024-10-02)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.12.7](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.6...v2.12.7) (2024-09-27)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.12.4](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.3...v2.12.4) (2024-08-07)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.12.3](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.2...v2.12.3) (2024-08-01)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.12.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.1...v2.12.2) (2024-07-30)

### Bug Fixes

- Make sure Cere Wallet address always stays in sync ([#261](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/261)) ([db86415](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/db86415cd7494778a967ecdeccc1f2b474e297bf))

## [2.12.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.12.0...v2.12.1) (2024-07-29)

### Bug Fixes

- Cere Wallet signer not triggering 3rd party extensions consent ([#259](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/259)) ([f67e344](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/f67e344a8732fae2b19af557924440f20dcdeac0))

## [2.12.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.11.1...v2.12.0) (2024-07-26)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.11.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.11.0...v2.11.1) (2024-07-10)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.11.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.10.0...v2.11.0) (2024-07-05)

### Features

- Add support for correlationId to group several requests ([#254](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/254)) ([3c264a0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/3c264a0ecb652803bcd67974646f82b99f03d70c))

## [2.10.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.9.2...v2.10.0) (2024-06-18)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.9.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.9.1...v2.9.2) (2024-06-05)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.9.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.9.0...v2.9.1) (2024-05-16)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.9.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.8.0...v2.9.0) (2024-05-15)

### Features

- Add support of signers created from a JSON backup file ([#248](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/248)) ([984ffb7](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/984ffb70ffa4aac8e576e5a8cc9c1f5daaed46d3))

### Documentation

- Update blockchain signers documentation ([#249](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/249)) ([e51b49a](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/e51b49a66371550af71022a54d40708162f19f8e))

## [2.8.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.7.0...v2.8.0) (2024-05-14)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.7.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.7.0-rc.2...v2.7.0) (2024-05-06)

### Features

- Add async acknowledgements support ([#245](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/245)) ([cb41f3d](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/cb41f3d40a50135abad2ef567fb5aad5d08124b1))

## [2.7.0-rc.2](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.7.0-rc.1...v2.7.0-rc.2) (2024-04-17)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.7.0-rc.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.6.1...v2.7.0-rc.1) (2024-04-15)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.7.0-rc.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.6.1...v2.7.0-rc.0) (2024-04-15)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.6.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.6.0...v2.6.1) (2024-04-03)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.6.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.5.0...v2.6.0) (2024-04-02)

### Features

- **cli:** Add auth token management command ([#240](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/240)) ([3fd725a](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/3fd725ae148e58d862056cea8cfafe4c87fef59e))
- **ddc-client:** Add retries number configuration option ([#241](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/241)) ([92501fd](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/92501fdff1b95e2d9bf27c84fc266ebdad31aec8))

## [2.5.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.4.0...v2.5.0) (2024-02-28)

### Features

- **cli:** Add commands to download files and directories ([#236](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/236)) ([9634790](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/96347901c0c2d0a15c5a236a1625ab655858bdb1))

## [2.3.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.2.0...v2.3.0) (2024-02-21)

### Features

- Add Cere Wallet support ([#228](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/228)) ([3cdb22e](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/3cdb22e6caf0bd1ad61c55776515c9242227cd46))
- **blockchain:** Update Cere Wallet SDK to allow auto-signing messages during DDC operations ([#231](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/231)) ([78691d6](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/78691d623973d0c4dcd779d4c588a02268bd5313))

### Documentation

- **blockchain:** Add blockchain package documentation ([#229](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/229)) ([080ae5f](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/080ae5f050bf162e33ce2c339fe9dac38b7da58b))
- DDC SDK examples directory ([#233](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/233)) ([6ea4564](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/6ea4564b95166ad4d9e533a209b44a51ea5fcabf))
- Update source code and README documentation for `file-storage` package ([#226](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/226)) ([f3ff248](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/f3ff248268acfdde90544d81a5c39214a62a322b))

## [2.2.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.1.1...v2.2.0) (2024-02-02)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.1.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.1.0...v2.1.1) (2024-01-31)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.1.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.1...v2.1.0) (2024-01-30)

### Features

- Extend auth token API with methods to delegate access ([#215](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/215)) ([1da5e38](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/1da5e387369645893ff512bc1a00d78ad2dbd6bd))

### Documentation

- Add reusable typedoc configs package ([#222](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/222)) ([8af0a66](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/8af0a6657906f09cc29136abd751065f18ba9510))
- **ddc-client:** Update README with documentation of added APIs ([#220](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/220)) ([d01972c](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/d01972c0cb56e6e9709e7f6cbf91789a2ea7a0f0))

## [2.0.1](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0...v2.0.1) (2024-01-12)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.0.0](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.29...v2.0.0) (2024-01-10)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.0.0-rc.29](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.28...v2.0.0-rc.29) (2024-01-10)

### Features

- **ddc:** Fallback to other nodes in case of connection errors ([#211](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/211)) ([a403d2a](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/a403d2ac051e5d2fbf1782a0d76ca863a82d4ffc))

## [2.0.0-rc.28](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.27...v2.0.0-rc.28) (2024-01-09)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.0.0-rc.27](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.26...v2.0.0-rc.27) (2024-01-09)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.0.0-rc.26](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.25...v2.0.0-rc.26) (2024-01-03)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.0.0-rc.25](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.24...v2.0.0-rc.25) (2023-12-28)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.0.0-rc.24](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.23...v2.0.0-rc.24) (2023-12-28)

**Note:** Version bump only for package @cere-ddc-sdk/ddc-client

## [2.0.0-rc.23](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/compare/v2.0.0-rc.21...v2.0.0-rc.23) (2023-12-21)

### ⚠ BREAKING CHANGES

- Add storage node mode and `isPublic` bucket property (#193)

### Features

- Add storage node mode and `isPublic` bucket property ([#193](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/193)) ([ebac903](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/ebac90385eba994371a0da93ca55de9bb772c2c8))
- Select node for operation based on nodes mode priority ([#195](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/issues/195)) ([5f3e688](https://github.com/Cerebellum-Network/cere-ddc-sdk-js/commit/5f3e688b2bd9208027d0f41fefd3dbbd1d1856bb))
