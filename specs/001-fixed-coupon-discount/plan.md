# Implementation Plan: 固定額クーポン割引

**Branch**: `001-fixed-coupon-discount` | **Date**: 2026-06-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-fixed-coupon-discount/spec.md`

**Document Language**: 日本語で記述する。コード識別子、コマンド、外部仕様の
正式名称、エラーメッセージの引用は原文を使用してよい。

## Summary

宿泊料金合計に単一の固定額クーポンを適用し、割引後料金を算出する。
設計は、外部状態を持たない小さな TypeScript 関数に集約する。入力は
宿泊料金合計と任意の固定額クーポン金額、出力は 0 円未満にならない
割引後料金とする。クーポン未指定時は宿泊料金合計をそのまま返す。
宿泊料金合計または指定されたクーポン金額が 0 円以上の整数円でない場合は
エラーとして扱い、割引後料金を算出しない。

## Technical Context

**Language/Version**: TypeScript 5.x 系

**Package Manager**: pnpm

**Primary Dependencies**: 実行時依存なし。開発時依存として TypeScript と Vitest を想定する。

**Storage**: N/A。永続化はこの機能の対象外。

**Testing**: Vitest によるユニットテスト。`pnpm test` で実行できる構成にする。
正常系、0 円下限、クーポン未指定、入力検証エラーを検証する。

**Target Platform**: Node.js 上で動作する TypeScript ライブラリ想定。

**Project Type**: single project / library

**Performance Goals**: 代表的な料金例 10 件を即時に検証できる。単純な料金計算のため、
利用者が待ち時間を意識しない水準を保つ。

**Constraints**: 入力金額は日本円の 0 円以上の整数でなければならない。
満たさない入力はエラーとして扱う。仕様外の割引方式、複数クーポン、
コード検証、税・手数料・ポイントとの適用順序は実装しない。

**Scale/Scope**: 1 つの料金計算に対して、最大 1 つの固定額クーポンを適用する。

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- 実装開始前に仕様、設計、タスクが明確である。PASS: 仕様は `spec.md`、設計は本 plan と
  Phase 0/1 成果物で明確化する。tasks は本コマンドでは作成しない。
- 技術選定は TypeScript と pnpm を使用する。PASS: TypeScript 5.x 系と pnpm を前提にする。
- テスト戦略が、実装するすべての振る舞いと関連するリグレッションリスクをカバーする。
  PASS: Vitest のユニットテストで通常割引、同額割引、超過割引、未指定、0 円、
  負数入力、非整数入力を検証する。
- スコープ境界と非対象範囲が明確であり、仕様外の振る舞いを計画していない。
  PASS: 複数クーポン、コード検証、税・手数料等は Out of Scope として維持する。
- 作業が小さく、個別にレビュー可能なタスクへ分解されている。
  PASS: tasks フェーズで、関数、型、テスト、エクスポートを小さな単位に分ける。
- 予定する変更が、影響を受ける source、test、configuration ファイルを明示している。
  PASS: Project Structure に想定ファイルを明記する。
- 命名方針が、新しい読み手にも作業内容を理解できる程度に明確である。
  PASS: `applyFixedCouponDiscount` など、料金計算の意図が読める名前を使う。
- spec、plan、tasks は日本語で記述する方針に従っている。
  PASS: 本 plan と生成する設計成果物は日本語で記述する。

## Project Structure

### Documentation (this feature)

```text
specs/001-fixed-coupon-discount/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── fixed-coupon-discount.md
└── checklists/
    └── requirements.md
```

### Source Code (repository root)

```text
src/
├── coupons/
│   ├── applyFixedCouponDiscount.ts
│   └── index.ts
└── index.ts

tests/
└── unit/
    └── applyFixedCouponDiscount.test.ts

package.json
pnpm-lock.yaml
tsconfig.json
vitest.config.ts
```

**Structure Decision**: 小規模な料金計算機能として、単一プロジェクトの
TypeScript ライブラリ構成を採用する。料金計算の責務は
`src/coupons/applyFixedCouponDiscount.ts` に閉じ込める。テストは
`tests/unit/applyFixedCouponDiscount.test.ts` に集約し、仕様の代表例と
境界条件、不正入力エラーを検証する。

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| なし | N/A | N/A |

## Post-Design Constitution Check

- TypeScript と pnpm を前提とする設計になっている。PASS
- テスト方針は必須で、実装する振る舞いと入力検証エラーごとのユニットテストを
  plan に明記している。PASS
- 仕様外の割引方式やクーポン検証を追加していない。PASS
- 変更予定ファイルを source、test、configuration に分けて明記している。PASS
- 成果物は日本語で記述している。PASS
