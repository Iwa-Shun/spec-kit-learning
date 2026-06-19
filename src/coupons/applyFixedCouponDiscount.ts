export interface ApplyFixedCouponDiscountInput {
  totalYen: number;
  couponDiscountYen?: number;
}

export interface ApplyFixedCouponDiscountResult {
  discountedTotalYen: number;
}

export function applyFixedCouponDiscount(
  input: ApplyFixedCouponDiscountInput,
): ApplyFixedCouponDiscountResult {
  if (!Number.isInteger(input.totalYen) || input.totalYen < 0) {
    throw new Error("totalYen must be a non-negative integer");
  }

  if (
    input.couponDiscountYen !== undefined &&
    (!Number.isInteger(input.couponDiscountYen) || input.couponDiscountYen < 0)
  ) {
    throw new Error("couponDiscountYen must be a non-negative integer");
  }

  if (input.couponDiscountYen !== undefined) {
    return {
      discountedTotalYen: Math.max(
        0,
        input.totalYen - input.couponDiscountYen,
      ),
    };
  }

  return {
    discountedTotalYen: input.totalYen,
  };
}
