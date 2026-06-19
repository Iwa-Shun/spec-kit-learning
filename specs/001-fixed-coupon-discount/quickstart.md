# Quickstart: 固定額クーポン割引

## Prerequisites

- pnpm を使用できること。
- TypeScript とテスト実行環境は実装フェーズで `package.json` に定義する。

## Validation Scenarios

### 1. 固定額クーポンを適用する

**Input**:
- 宿泊料金合計: 20,000 円
- 固定額クーポン: 3,000 円

**Expected**:
- 割引後料金: 17,000 円

### 2. 割引後料金を 0 円未満にしない

**Input**:
- 宿泊料金合計: 8,000 円
- 固定額クーポン: 12,000 円

**Expected**:
- 割引後料金: 0 円

### 3. クーポン未指定では割引しない

**Input**:
- 宿泊料金合計: 15,000 円
- 固定額クーポン: 未指定

**Expected**:
- 割引後料金: 15,000 円

### 4. 同額割引を 0 円にする

**Input**:
- 宿泊料金合計: 10,000 円
- 固定額クーポン: 10,000 円

**Expected**:
- 割引後料金: 0 円

### 5. 0 円料金を 0 円未満にしない

**Input**:
- 宿泊料金合計: 0 円
- 固定額クーポン: 500 円

**Expected**:
- 割引後料金: 0 円

### 6. 不正な宿泊料金合計をエラーにする

**Input**:
- 宿泊料金合計: -1 円
- 固定額クーポン: 未指定

**Expected**:
- エラー

**Input**:
- 宿泊料金合計: 1000.5 円
- 固定額クーポン: 未指定

**Expected**:
- エラー

### 7. 不正な固定額クーポンをエラーにする

**Input**:
- 宿泊料金合計: 1,000 円
- 固定額クーポン: -1 円

**Expected**:
- エラー

**Input**:
- 宿泊料金合計: 1,000 円
- 固定額クーポン: 100.5 円

**Expected**:
- エラー

## Commands

実装後は次のコマンドで検証する。

```bash
pnpm test
```

## References

- Data model: [data-model.md](./data-model.md)
- Contract: [contracts/fixed-coupon-discount.md](./contracts/fixed-coupon-discount.md)
