# spec-kit-learning

Spec Kit を利用した Spec Driven Development（SDD）の学習用リポジトリ。

固定額クーポン割引機能を題材に、

- Constitution
- Spec
- Plan
- Tasks
- Implementation

の流れを一通り体験し、AIエージェント（Codex）と組み合わせた開発プロセスを学習することを目的としている。

## 学習目的

このリポジトリでは以下を学ぶことを目的とした。

- Spec Kit の基本的な利用方法
- Spec Driven Development の流れ
- Constitution / Spec / Plan / Tasks の役割
- AIエージェントによる仕様駆動開発
- テストファーストによる実装
- AIエージェントへの作業範囲の制御方法

## 題材

固定額クーポン割引機能

実装した仕様

- 宿泊料金合計から固定額クーポンを減算する
- 割引後料金は 0 円未満にしない
- クーポン未指定時は割引しない
- 不正な金額入力はエラーとする

## Spec Kit の流れ

```text
Constitution
↓
Spec
↓
Plan
↓
Tasks
↓
Implementation
```

### Constitution

プロジェクト全体のルールを定義する。

例

- TypeScript を使用する
- pnpm を使用する
- テストを必須にする
- 日本語で成果物を作成する

### Spec

機能仕様を定義する。

- User Story
- Functional Requirements
- Edge Cases
- Scope Boundaries

を整理する。

### Plan

Spec を実現するための設計を整理する。

- 技術選定
- ファイル構成
- テスト方針
- データモデル

などを定義する。

### Tasks

Plan を実装可能な粒度まで分解する。

- Setup
- Foundational
- User Story
- Polish

の順で進めた。

### Implementation

タスク単位で実装とテストを実施した。

## 成果物

```text
.specify/
└─ memory/
   └─ constitution.md

specs/
└─ 001-fixed-coupon-discount/
   ├─ spec.md
   ├─ plan.md
   ├─ research.md
   ├─ data-model.md
   ├─ quickstart.md
   ├─ contracts/
   └─ tasks.md

src/
tests/
```

## 実装技術

- TypeScript
- pnpm
- Vitest

## 振り返り

学習内容や気付きについては以下を参照。

```text
docs/retrospective.md
```

## 学んだこと

- Spec Kit は「実装前に考えること」を明文化するための仕組みである
- Constitution がプロジェクト全体のルールになる
- Spec と Plan の責務は異なる
- AIエージェントにはタスク単位で作業範囲を制限すると制御しやすい
- Contract と Quickstart はテスト観点の整理に有効だった
