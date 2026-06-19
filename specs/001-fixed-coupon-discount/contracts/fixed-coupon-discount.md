# Contract: 固定額クーポン割引

## Public Module

`src/coupons/applyFixedCouponDiscount.ts`

## Function

`applyFixedCouponDiscount(input): result`

## Input

| Field | Required | Description |
|-------|----------|-------------|
| `totalYen` | Yes | 宿泊料金合計。0 円以上の整数。 |
| `couponDiscountYen` | No | 固定額クーポン金額。指定する場合は 0 円以上の整数。 |

## Output

| Field | Description |
|-------|-------------|
| `discountedTotalYen` | 割引後料金。常に 0 円以上の整数。 |

## Behavior

- `totalYen` が 0 円以上の整数でない場合、エラーになる。
- `couponDiscountYen` が指定され、0 円以上の整数でない場合、エラーになる。
- `couponDiscountYen` が指定されている場合、割引後料金は
  `totalYen - couponDiscountYen` を 0 円下限で丸めた金額になる。
- `couponDiscountYen` が未指定の場合、割引後料金は `totalYen` と同じになる。
- `couponDiscountYen` が `totalYen` 以上の場合、割引後料金は 0 円になる。
- パーセント割引、複数クーポン、クーポンコード検証、税・手数料・ポイントとの
  適用順序は扱わない。

## Acceptance Examples

| totalYen | couponDiscountYen | discountedTotalYen |
|----------|-------------------|--------------------|
| 20000 | 3000 | 17000 |
| 10000 | 10000 | 0 |
| 8000 | 12000 | 0 |
| 15000 | 未指定 | 15000 |
| 0 | 500 | 0 |

## Error Examples

| totalYen | couponDiscountYen | Expected |
|----------|-------------------|----------|
| -1 | 未指定 | エラー |
| 1000.5 | 未指定 | エラー |
| 1000 | -1 | エラー |
| 1000 | 100.5 | エラー |
