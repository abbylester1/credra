# Whitechain Sepolia (chain 1874) transactions

Explorer: https://explorer.testnet.whitechain.io

Current deployment (token `Credra Receivable` / `CRDR`). All contracts are source-verified on the explorer.

## Contracts

| Contract | Address |
|---|---|
| InvoiceRegistry | [0xc11162a72f388efb6ddd0b73eea578598d733122](https://explorer.testnet.whitechain.io/address/0xc11162a72f388efb6ddd0b73eea578598d733122) |
| InvestorAllowlist | [0xe27c2c0bf2a6c34749257f0fd519c9e531ff4b51](https://explorer.testnet.whitechain.io/address/0xe27c2c0bf2a6c34749257f0fd519c9e531ff4b51) |
| ReceivableFinance | [0x3025fdea4aa3a96dec46451b7eec2e83188307b6](https://explorer.testnet.whitechain.io/address/0x3025fdea4aa3a96dec46451b7eec2e83188307b6) |

## Deployment transactions

| # | Action | Tx | Block |
|---|---|---|---|
| 1 | Deploy InvoiceRegistry | [0xeeccb3339596d95ffb1c8fab384ed90c95fa8728e0b3d97787997d1f616544d1](https://explorer.testnet.whitechain.io/tx/0xeeccb3339596d95ffb1c8fab384ed90c95fa8728e0b3d97787997d1f616544d1) | 12299635 |
| 2 | Deploy InvestorAllowlist | [0x6b730175338d830848ddf8a3f9910e356bc8b61e0699f61edf50a1b7d9f56b2a](https://explorer.testnet.whitechain.io/tx/0x6b730175338d830848ddf8a3f9910e356bc8b61e0699f61edf50a1b7d9f56b2a) | 12299638 |
| 3 | Deploy ReceivableFinance | [0xa48c7ba149c0f15c4c428e491ae3e0beca965f773dea47e4a65c243f212a99d1](https://explorer.testnet.whitechain.io/tx/0xa48c7ba149c0f15c4c428e491ae3e0beca965f773dea47e4a65c243f212a99d1) | 12299641 |
| 4 | grantRole | [0x553f5a332ee3be1da2b18dd2ea3048cfe72f150333ef71f7915fc7f6eb24d053](https://explorer.testnet.whitechain.io/tx/0x553f5a332ee3be1da2b18dd2ea3048cfe72f150333ef71f7915fc7f6eb24d053) | 12299644 |
| 5 | grantRole | [0x11eec8856581641a704fa4c493f119f02930f18b0fb4ae998014df5d88601ced](https://explorer.testnet.whitechain.io/tx/0x11eec8856581641a704fa4c493f119f02930f18b0fb4ae998014df5d88601ced) | 12299648 |
| 6 | add | [0xcb4fee7e646156947553189529481ec579065de0fa7b79bc91de072d5af8ab46](https://explorer.testnet.whitechain.io/tx/0xcb4fee7e646156947553189529481ec579065de0fa7b79bc91de072d5af8ab46) | 12299651 |

## Superseded

An earlier deployment with token name `Invoice Receivable` / `RCVBL` was replaced before any funding took place:
InvoiceRegistry `0x37645b05895b66E4ed4a4578D3Ed1A091E9ab209`, InvestorAllowlist `0xf35310d844E50AECeA899CeB888965e9Be50a65A`, ReceivableFinance `0xdCc3464deb1779be5D8e59E8f2385b190E8C04f6`.

## Funding and repayment (official USDT 0xcedfB56113143d55b2358b8CFbB0dEB5Ad2f55a7)

Invoice `E2E-mw3ziwws-match` — amount 60.00 USDT, financing 54.00 USDT, discount 6.00 USDT.

USDT obtained by swapping ~1 WBT for 73.089 USDT through YetiTrade's SwapRouter02 (pool WWBT/USDT 0.3%, router `0xe208cC685cD95D56E8ec6DEC9816476567fc6962`). There is no public USDT faucet on Whitechain testnet.

| # | Step | Tx |
|---|---|---|
| 1 | Investor approves USDT | [0x3a61aba2c978050cdaf87f2d592727d2cfafff85df5f43e8e0369557effc4f58](https://explorer.testnet.whitechain.io/tx/0x3a61aba2c978050cdaf87f2d592727d2cfafff85df5f43e8e0369557effc4f58) |
| 2 | Investor funds the invoice (54.00 USDT to business, CRDR receivable minted) | [0xf350c714feee6e7e1a31b4a86de0320a44b51d0499d61b7d4dafa832603ea125](https://explorer.testnet.whitechain.io/tx/0xf350c714feee6e7e1a31b4a86de0320a44b51d0499d61b7d4dafa832603ea125) |
| 3 | Investor sends 6.00 USDT to business (discount, so business can repay in full) | [0x367628394025003506a6499509a24d81b080a5947cff5b95940a47bf78942db2](https://explorer.testnet.whitechain.io/tx/0x367628394025003506a6499509a24d81b080a5947cff5b95940a47bf78942db2) |
| 4 | Business approves USDT | [0x5013167b642172c31eebd9f423548d4093bcb5f390c68cb68944ac984c09031c](https://explorer.testnet.whitechain.io/tx/0x5013167b642172c31eebd9f423548d4093bcb5f390c68cb68944ac984c09031c) |
| 5 | Business repays the full 60.00 USDT to the receivable holder | [0xa5ec21f89028eedc2bc83fac31f1f1dbaaba3a99073f19c2e661de19c7e7dbe0](https://explorer.testnet.whitechain.io/tx/0xa5ec21f89028eedc2bc83fac31f1f1dbaaba3a99073f19c2e661de19c7e7dbe0) |

Final state: invoice status **Repaid** (6), receivable holder is the investor (`0x195194047B45c06c946603ef1CD7cE22abc990D6`), finance contract holds 0 USDT.

## Web app run through Privy embedded wallets (official USDT)

Invoice `INV-4HABX5` (Demo Exports Ltd to Acme Corp), amount 20.00 USDT, financing 18.00 USDT, discount 2.00 USDT. Every step below was done from the web app with Privy email sign-in and embedded wallets. The business wallet is `0x2db88d68C80B1353Bc7ea4f845992FE3535f495a` and the investor wallet is `0x0b0eE5F3F7aD62CeF2BADe1AB285323C59529Ca6` (allowlisted by the operator).

The investor wallet also repaid, so it was the payer and the receivable holder. The earlier run above has the business repaying.

| # | Step | Tx |
|---|---|---|
| 1 | Business registers the invoice (INV-4HABX5, 20.00 USDT, financing 18.00) | [0x6f5de9d9b75b44dd568371012c4e6c40803491fdc75293c27b95f8df0f024f30](https://explorer.testnet.whitechain.io/tx/0x6f5de9d9b75b44dd568371012c4e6c40803491fdc75293c27b95f8df0f024f30) |
| 2 | Verifier wallet records the CRE verdict (Eligible) | [0xe29b71a2ba2422dcb3a09ab3292f2e907619de82419285b793a73d3995f81263](https://explorer.testnet.whitechain.io/tx/0xe29b71a2ba2422dcb3a09ab3292f2e907619de82419285b793a73d3995f81263) |
| 3 | Investor approves 18.00 USDT | [0x7efed026f39db7d78ddb60289acd4a0b044c30f04a246025f9de016c6f534535](https://explorer.testnet.whitechain.io/tx/0x7efed026f39db7d78ddb60289acd4a0b044c30f04a246025f9de016c6f534535) |
| 4 | Investor funds the invoice (18.00 USDT to the business, CRDR receivable minted) | [0xc58516d40c1f9f4e103ea680f8c095beb8ced1538fcdcfcccabe8900dfa9b12d](https://explorer.testnet.whitechain.io/tx/0xc58516d40c1f9f4e103ea680f8c095beb8ced1538fcdcfcccabe8900dfa9b12d) |
| 5 | Investor wallet approves 20.00 USDT for repayment | [0x11ba6d124e93c0c0ee63210d7f05ed980654786c2e97f6376cf69431b744ea4a](https://explorer.testnet.whitechain.io/tx/0x11ba6d124e93c0c0ee63210d7f05ed980654786c2e97f6376cf69431b744ea4a) |
| 6 | Repayment of the full 20.00 USDT to the receivable holder | [0x485b75ce9f2eb377fd6a7b147a821270942efdffc87d350eba6e9792904b0772](https://explorer.testnet.whitechain.io/tx/0x485b75ce9f2eb377fd6a7b147a821270942efdffc87d350eba6e9792904b0772) |

Final state: invoice status **Repaid** (6). Testnet only, no real funds.

## Hosted deployment check (Vercel, official USDT)

Run against https://credra-seven.vercel.app with `scripts/e2e-mvp.ts` and `scripts/e2e-lifecycle.ts` (`WEB_URL` set to the hosted app), acting as the throwaway business and investor wallets. Invoice `E2E-mw52qiwt-match`, amount 10.00 USDT, financing 9.00 USDT, discount 1.00 USDT.

Verification on the hosted build ran in process (`engine: in-process-rules`, `simulated: true`) against the simulated registry, and the verdict was recorded by the application verifier wallet. This is not a Chainlink CRE run; the CRE simulations are in `evidence/`.

| # | Step | Tx |
|---|---|---|
| 1 | Business registers the invoice (10.00 USDT, financing 9.00) | [0x9b75a3967757f337a7529ea5d0a599187d5c2056581ebff2240dd68a4353ec8e](https://explorer.testnet.whitechain.io/tx/0x9b75a3967757f337a7529ea5d0a599187d5c2056581ebff2240dd68a4353ec8e) |
| 2 | Verifier wallet records the verdict (Eligible) | [0x4497d96b89426b29da5b0f60533d65c8eb69e2d994a1dcdc048d63cc563511a3](https://explorer.testnet.whitechain.io/tx/0x4497d96b89426b29da5b0f60533d65c8eb69e2d994a1dcdc048d63cc563511a3) |
| 3 | Investor approves USDT | [0xeaaf1b584efc9295882887d4bb373e3cb6efe40e29b5942d82d7e307ff5acf6b](https://explorer.testnet.whitechain.io/tx/0xeaaf1b584efc9295882887d4bb373e3cb6efe40e29b5942d82d7e307ff5acf6b) |
| 4 | Investor funds the invoice (9.00 USDT to the business, CRDR receivable minted) | [0x4a876561cd40d441cdabdc1fa336ab1c1c5477f7e095ad6218fed6f3cd432b07](https://explorer.testnet.whitechain.io/tx/0x4a876561cd40d441cdabdc1fa336ab1c1c5477f7e095ad6218fed6f3cd432b07) |
| 5 | Investor sends 1.00 USDT to the business (discount, so it can repay in full) | [0x82b455d6fe0247a4f38031c0465c6b07760eb95176154909536d6cb58b4a93d5](https://explorer.testnet.whitechain.io/tx/0x82b455d6fe0247a4f38031c0465c6b07760eb95176154909536d6cb58b4a93d5) |
| 6 | Business approves USDT | [0x499f1b869475711a43dd95d038d39c8471fbe92053e653150f7a65210bcf7bd3](https://explorer.testnet.whitechain.io/tx/0x499f1b869475711a43dd95d038d39c8471fbe92053e653150f7a65210bcf7bd3) |
| 7 | Business repays the full 10.00 USDT to the receivable holder | [0xa59add74aeaedb00afdc8daa2e6c496ea63be984328c918c73dc15b7a30b07a9](https://explorer.testnet.whitechain.io/tx/0xa59add74aeaedb00afdc8daa2e6c496ea63be984328c918c73dc15b7a30b07a9) |

Final state: invoice status **Repaid** (6). The hosted stats endpoint then reported 4 invoices financed, 90 USDT, all repaid. Testnet only, no real funds.


## Marketplace seed (hosted app, 2026-11-09)

Seeded with `scripts/seed-marketplace.ts` against https://credra-seven.vercel.app so investors see realistic listings. All invoices are submitted by the throwaway business wallet `0x6D6d1739428A06e5A24056245A0bfBf50cC143C0` under demo company names; the external records are written to the app's **simulated** registry and verdicts are recorded by the application verifier wallet (in-process rules, not a CRE run). Test runs named `E2E-*` are hidden from the investor marketplace.

First run (superseded: 7–10% discounts were unrealistic; hidden from the marketplace):

| Invoice | Amount / financing (USDT) | Submit tx | Verdict |
|---|---|---|---|
| VL-5BP4RA | 20,000 / 18,000 | [0x2fa3f80d…551a](https://explorer.testnet.whitechain.io/tx/0x2fa3f80d4a876857603576b0e7a239c1f3b8a91edf52e246b3c89f62403a551a) | Eligible |
| NP-5BP4RB | 25,000 / 23,000 | [0x8a74997e…6fed](https://explorer.testnet.whitechain.io/tx/0x8a74997e45b76e8ccdb0dcc4daadfc896655172c84e03c8a72db945d5d226fed) | Eligible |
| SH-5BP4RC | 15,000 / 14,000 | [0xd81eb64f…78b8](https://explorer.testnet.whitechain.io/tx/0xd81eb64fdffc019c8f99b3e4e76a23e9635158b251f5b6a319770b27b76b78b8) | Eligible |
| BE-5BP4RD | 30,000 / 27,000 | [0x5f2625f2…cddf](https://explorer.testnet.whitechain.io/tx/0x5f2625f2875fe21758ddca30dbe1c3e565d18b3d807c27fa49795828d770cddf) | Eligible |

Second run (2–3% discounts over 30–75 days, live in the marketplace):

| Invoice | Amount / financing (USDT) | Submit tx | Verdict |
|---|---|---|---|
| VL-63OQ7A | 20,000 / 19,500 | [0xd9ed1aad…aefa](https://explorer.testnet.whitechain.io/tx/0xd9ed1aad12028c978503aaab34215760e260c50f78011a815c4a814217daaefa) | Eligible |
| NP-63OQ7B | 25,000 / 24,250 | [0x8be10c5e…c51b](https://explorer.testnet.whitechain.io/tx/0x8be10c5e8a65c47b8b8150e22304703e65c978ce11a2d0b25f17017631ccc51b) | Eligible |
| SH-63OQ7C | 15,000 / 14,700 | [0xdaad27cc…08db](https://explorer.testnet.whitechain.io/tx/0xdaad27cc5426453083c09c264ce0adff80e8e49d5cb400bb72b88aa88b6a08db) | Eligible |
| BE-63OQ7D | 30,000 / 29,100 | [0x9914648b…7c6b](https://explorer.testnet.whitechain.io/tx/0x9914648befcf8f1eac0b86a95989abccb1e15228c75214de7f73821c15a47c6b) | Manual review |

`BE-63OQ7D` went to manual review under the simulated risk model, so it is not listed until an operator decides. Testnet only, no real funds.

## RWA demo run (2026-12-03): transfer between allowlisted investors, repayment to the new holder

Invoice `RWA-DEMO-1`, 10 USDT face, 9.80 USDT advance, official USDT. Script: `scripts/rwa-demo.sh`. Dry runs (`cast call`, no state change) show `DuplicateInvoice` and `NotAllowlisted`.

- submitInvoice: [0x2ab823a7ca323fff4416e02bd9b09541cf0d218267a04374b771298eed69af9e](https://explorer.testnet.whitechain.io/tx/0x2ab823a7ca323fff4416e02bd9b09541cf0d218267a04374b771298eed69af9e)
- dry run: same invoice again, reverts: DuplicateInvoice
- recordVerification ELIGIBLE: [0xf24f398de6ebeb84581616e6e715281329317b62452ee50428575f4cc48018aa](https://explorer.testnet.whitechain.io/tx/0xf24f398de6ebeb84581616e6e715281329317b62452ee50428575f4cc48018aa)
- allowlist.add(InvestorB): [0x8a10e27c9168877324cfe343e2e3aa39a15f87477a74b28662614aecd8fbfc7c](https://explorer.testnet.whitechain.io/tx/0x8a10e27c9168877324cfe343e2e3aa39a15f87477a74b28662614aecd8fbfc7c)
- USDT approve: [0xa38ca3c70693c62917149343acfdc3f8dee07d8eaa64260e2f6db2e49cfc2fbb](https://explorer.testnet.whitechain.io/tx/0xa38ca3c70693c62917149343acfdc3f8dee07d8eaa64260e2f6db2e49cfc2fbb)
- fund -> mint CRDR to A: [0x24a4b9d9ec78351a1ca428139547d903cbe602bac160167a1cb0bd32a0f9c473](https://explorer.testnet.whitechain.io/tx/0x24a4b9d9ec78351a1ca428139547d903cbe602bac160167a1cb0bd32a0f9c473)
- transferFrom(A, B): [0x2bc2e3a3f54000dae20013bc613e5b6e56e02a6f4432b2181c016084757c7ce1](https://explorer.testnet.whitechain.io/tx/0x2bc2e3a3f54000dae20013bc613e5b6e56e02a6f4432b2181c016084757c7ce1)
- dry run: B -> non-allowlisted wallet, reverts: NotAllowlisted(0x000000000000000000000000000000000000dEaD)
- discount top-up to payer: [0xeb0bf61f7b284935dd52d63fd72a2cdc8831eac88535a1b15844d1e759ce94c4](https://explorer.testnet.whitechain.io/tx/0xeb0bf61f7b284935dd52d63fd72a2cdc8831eac88535a1b15844d1e759ce94c4)
- USDT approve: [0xe52b04ff5a41e76adef2a0b554805d3c500ed3af28f17700e5f7a55e432de6c2](https://explorer.testnet.whitechain.io/tx/0xe52b04ff5a41e76adef2a0b554805d3c500ed3af28f17700e5f7a55e432de6c2)
- repay -> paid to holder B: [0xc46713c15698b91d876fb132ccebf96304524fdbda0bcacd69d0e46f4664a801](https://explorer.testnet.whitechain.io/tx/0xc46713c15698b91d876fb132ccebf96304524fdbda0bcacd69d0e46f4664a801)

Result: Investor B received 10.00 USDT; finance contract USDT balance 0.00; status Repaid.
