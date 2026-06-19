---

description: "固定額クーポン割引の実装タスク一覧"
---

# Tasks: 固定額クーポン割引

**Input**: Design documents from `/specs/001-fixed-coupon-discount/`

**Document Language**: 日本語で記述する。コード識別子、コマンド、外部仕様の
正式名称、エラーメッセージの引用は原文を使用してよい。

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/fixed-coupon-discount.md, quickstart.md

**Tests**: テストは constitution により必須。各実装タスクより前に、対応する
テストタスクを完了する。

**Organization**: タスクはユーザーストーリー単位で分ける。入力検証は全ストーリー
の前提となるため Foundational phase に置く。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 別ファイルを変更し、未完了タスクに依存しない場合のみ付与
- **[Story]**: ユーザーストーリーフェーズのタスクにのみ付与
- すべてのタスクは変更対象ファイルパスを明記する

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: TypeScript / pnpm / Vitest の最小プロジェクト構成を準備する。

- [x] T001 Create pnpm package metadata and scripts in package.json
- [x] T002 [P] Create TypeScript compiler configuration in tsconfig.json
- [x] T003 [P] Create Vitest configuration in vitest.config.ts
- [x] T004 [P] Create public package entrypoint placeholder in src/index.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: すべてのユーザーストーリーに必要な公開関数の形と入力検証を先に固定する。

**CRITICAL**: このフェーズが完了するまで、ユーザーストーリーの実装に進まない。

- [x] T005 [P] Create coupon module export placeholder in src/coupons/index.ts
- [x] T006 Create fixed coupon discount module placeholder in src/coupons/applyFixedCouponDiscount.ts
- [x] T007 Create unit test file for shared input validation in tests/unit/applyFixedCouponDiscount.test.ts
- [x] T008 Add failing tests for invalid totalYen values in tests/unit/applyFixedCouponDiscount.test.ts
- [x] T009 Add failing tests for invalid couponDiscountYen values in tests/unit/applyFixedCouponDiscount.test.ts
- [x] T010 Implement input validation errors for totalYen and couponDiscountYen in src/coupons/applyFixedCouponDiscount.ts
- [x] T011 Export applyFixedCouponDiscount from src/coupons/index.ts and src/index.ts

**Checkpoint**: 不正な金額入力はエラーになり、割引後料金を算出しない。

---

## Phase 3: User Story 1 - 固定額クーポンを宿泊料金に適用する (Priority: P1) MVP

**Goal**: 宿泊料金合計に固定額クーポンを適用し、通常割引と同額割引を正しく算出する。

**Independent Test**: 20,000 円に 3,000 円クーポンを適用すると 17,000 円になり、
10,000 円に 10,000 円クーポンを適用すると 0 円になる。

### Tests for User Story 1 (REQUIRED)

- [x] T012 [US1] Add failing test for 20,000 yen total with 3,000 yen coupon in tests/unit/applyFixedCouponDiscount.test.ts
- [x] T013 [US1] Add failing test for 10,000 yen total with 10,000 yen coupon in tests/unit/applyFixedCouponDiscount.test.ts

### Implementation for User Story 1

- [x] T014 [US1] Implement fixed amount subtraction and same-amount discount behavior in src/coupons/applyFixedCouponDiscount.ts
- [x] T015 [US1] Verify US1 contract examples in specs/001-fixed-coupon-discount/contracts/fixed-coupon-discount.md against tests/unit/applyFixedCouponDiscount.test.ts

**Checkpoint**: User Story 1 は単独で動作し、MVP として確認できる。

---

## Phase 4: User Story 2 - 割引後料金を 0 円未満にしない (Priority: P1)

**Goal**: クーポン金額が宿泊料金合計を上回る場合でも、割引後料金を 0 円にする。

**Independent Test**: 8,000 円に 12,000 円クーポンを適用すると 0 円になる。

### Tests for User Story 2 (REQUIRED)

- [x] T016 [US2] Add failing test for 8,000 yen total with 12,000 yen coupon in tests/unit/applyFixedCouponDiscount.test.ts
- [x] T017 [US2] Add failing regression test for 0 yen total with 500 yen coupon in tests/unit/applyFixedCouponDiscount.test.ts

### Implementation for User Story 2

- [x] T018 [US2] Implement zero-floor behavior for over-discount cases in src/coupons/applyFixedCouponDiscount.ts

**Checkpoint**: User Story 1 と User Story 2 はどちらも独立して検証できる。

---

## Phase 5: User Story 3 - クーポン未指定では割引しない (Priority: P2)

**Goal**: クーポンが指定されない場合、宿泊料金合計をそのまま割引後料金にする。

**Independent Test**: 15,000 円でクーポン未指定の場合、割引後料金は 15,000 円になる。

### Tests for User Story 3 (REQUIRED)

- [x] T019 [US3] Add failing test for 15,000 yen total without couponDiscountYen in tests/unit/applyFixedCouponDiscount.test.ts

### Implementation for User Story 3

- [x] T020 [US3] Implement no-coupon behavior in src/coupons/applyFixedCouponDiscount.ts

**Checkpoint**: すべてのユーザーストーリーが独立して検証できる。

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: 仕様、契約、検証手順との対応を確認する。

- [x] T021 Run the full test suite with pnpm test and record result against package.json
- [x] T022 Review quickstart validation scenarios against tests/unit/applyFixedCouponDiscount.test.ts and specs/001-fixed-coupon-discount/quickstart.md
- [x] T023 Review scope boundaries against src/coupons/applyFixedCouponDiscount.ts and specs/001-fixed-coupon-discount/spec.md
- [x] T024 Document completed scope and changed files in specs/001-fixed-coupon-discount/tasks.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: 依存なし。最初に実施する。
- **Foundational (Phase 2)**: Setup 完了後に実施する。全ユーザーストーリーをブロックする。
- **User Story 1 (Phase 3)**: Foundational 完了後に実施する。MVP。
- **User Story 2 (Phase 4)**: Foundational 完了後に実施できるが、同じ実装ファイルを扱うため US1 後を推奨する。
- **User Story 3 (Phase 5)**: Foundational 完了後に実施できるが、同じ実装ファイルを扱うため US1/US2 後を推奨する。
- **Polish (Phase 6)**: すべての対象ユーザーストーリー完了後に実施する。

### User Story Dependencies

- **US1**: Foundational の入力検証と公開関数の形に依存する。
- **US2**: Foundational の入力検証と公開関数の形に依存する。仕様上は US1 と独立して検証できる。
- **US3**: Foundational の入力検証と公開関数の形に依存する。仕様上は US1/US2 と独立して検証できる。

### Within Each User Story

- テストは対応する実装より前に書き、失敗することを確認する。
- `tests/unit/applyFixedCouponDiscount.test.ts` のテスト追加後に `src/coupons/applyFixedCouponDiscount.ts` を実装する。
- 仕様外の複数クーポン、クーポンコード検証、税・手数料・ポイント適用順序は実装しない。

---

## Parallel Opportunities

- T001, T002, T003 はそれぞれ `package.json`, `tsconfig.json`, `vitest.config.ts` を変更するため並行可能。
- T004 と T005 は別ファイルだが、エクスポート内容の整合確認は T011 で行う。
- ユーザーストーリーのタスクはすべて `tests/unit/applyFixedCouponDiscount.test.ts` と
  `src/coupons/applyFixedCouponDiscount.ts` に集中するため、同一開発者が順番に進める。

## Parallel Example: Setup

```bash
Task: "Create pnpm package metadata and scripts in package.json"
Task: "Create TypeScript compiler configuration in tsconfig.json"
Task: "Create Vitest configuration in vitest.config.ts"
```

## Parallel Example: User Story Validation Review

```bash
Task: "Review quickstart validation scenarios against tests/unit/applyFixedCouponDiscount.test.ts and specs/001-fixed-coupon-discount/quickstart.md"
Task: "Review scope boundaries against src/coupons/applyFixedCouponDiscount.ts and specs/001-fixed-coupon-discount/spec.md"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Stop and validate: `pnpm test` で US1 と入力検証を確認する

### Incremental Delivery

1. Setup + Foundational で TypeScript / pnpm / Vitest と入力検証を固定する
2. US1 で通常割引と同額割引を実装して MVP を成立させる
3. US2 で 0 円下限を追加する
4. US3 でクーポン未指定時の無割引を追加する
5. Polish で quickstart、contract、scope boundaries と突き合わせる

### Scope Guardrails

- パーセント割引は実装しない。
- 複数クーポンの併用は実装しない。
- クーポンコード、有効期限、利用者別利用可否は実装しない。
- 税、手数料、ポイント、予約保存、決済処理は実装しない。

---

## Notes

- Total tasks: 24
- User story task counts: US1 = 4, US2 = 3, US3 = 2
- Foundational tasks include required input validation tests and implementation.
- All story test tasks appear before their corresponding implementation tasks.
- All task descriptions include concrete file paths.

## Completion Record

**Completed scope**:

- 固定額クーポンを宿泊料金合計から減算する。
- 割引後料金を 0 円未満にしない。
- `couponDiscountYen` 未指定時は宿泊料金合計をそのまま返す。
- `totalYen` と、指定された `couponDiscountYen` が 0 円以上の整数円でない場合はエラーにする。
- TypeScript / pnpm / Vitest の最小構成と公開エクスポートを整備する。

**Changed files**:

- `package.json`
- `pnpm-lock.yaml`
- `tsconfig.json`
- `vitest.config.ts`
- `src/index.ts`
- `src/coupons/index.ts`
- `src/coupons/applyFixedCouponDiscount.ts`
- `tests/unit/applyFixedCouponDiscount.test.ts`
- `specs/001-fixed-coupon-discount/tasks.md`

**Verification on 2026-06-11**:

- `pnpm test`: 失敗。Vitest が `/mnt/c/Users/.../Temp/...` 配下の一時ディレクトリを作成できず `ENOENT` になった。
- `TMPDIR=/tmp pnpm test`: 成功。1 test file、9 tests passed。
- `pnpm typecheck`: 成功。`tsc --noEmit` がエラーなしで完了。

**Artifact review**:

- `quickstart.md` の 7 つの検証シナリオは `tests/unit/applyFixedCouponDiscount.test.ts` の 9 件のテストで対応済み。
- `contracts/fixed-coupon-discount.md` の Acceptance Examples と Error Examples はテストで対応済み。
- `spec.md` の Scope Boundaries に対して、実装は単一の固定額クーポン、0 円下限、未指定時の無割引、整数円入力検証に限定されている。
- Out of Scope のパーセント割引、複数クーポン、クーポンコード検証、有効期限判定、利用者別利用可否、税・手数料・ポイント適用順序、予約保存、決済処理は実装していない。
