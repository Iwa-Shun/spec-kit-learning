import { describe, expect, it } from "vitest";

import { applyFixedCouponDiscount } from "../../src/coupons/applyFixedCouponDiscount";

describe("applyFixedCouponDiscount input validation", () => {
  it("throws when totalYen is negative", () => {
    expect(() => applyFixedCouponDiscount({ totalYen: -1 })).toThrow(
      "totalYen must be a non-negative integer",
    );
  });

  it("throws when totalYen is not an integer", () => {
    expect(() => applyFixedCouponDiscount({ totalYen: 1000.5 })).toThrow(
      "totalYen must be a non-negative integer",
    );
  });

  it("throws when couponDiscountYen is negative", () => {
    expect(() =>
      applyFixedCouponDiscount({ totalYen: 1000, couponDiscountYen: -1 }),
    ).toThrow("couponDiscountYen must be a non-negative integer");
  });

  it("throws when couponDiscountYen is not an integer", () => {
    expect(() =>
      applyFixedCouponDiscount({ totalYen: 1000, couponDiscountYen: 100.5 }),
    ).toThrow("couponDiscountYen must be a non-negative integer");
  });
});

describe("applyFixedCouponDiscount fixed coupon subtraction", () => {
  it("applies a 3,000 yen coupon to a 20,000 yen total", () => {
    expect(
      applyFixedCouponDiscount({
        totalYen: 20_000,
        couponDiscountYen: 3_000,
      }),
    ).toEqual({ discountedTotalYen: 17_000 });
  });

  it("returns 0 yen when the coupon amount equals the total", () => {
    expect(
      applyFixedCouponDiscount({
        totalYen: 10_000,
        couponDiscountYen: 10_000,
      }),
    ).toEqual({ discountedTotalYen: 0 });
  });
});

describe("applyFixedCouponDiscount zero floor", () => {
  it("returns 0 yen when a 12,000 yen coupon exceeds an 8,000 yen total", () => {
    expect(
      applyFixedCouponDiscount({
        totalYen: 8_000,
        couponDiscountYen: 12_000,
      }),
    ).toEqual({ discountedTotalYen: 0 });
  });

  it("returns 0 yen when applying a 500 yen coupon to a 0 yen total", () => {
    expect(
      applyFixedCouponDiscount({
        totalYen: 0,
        couponDiscountYen: 500,
      }),
    ).toEqual({ discountedTotalYen: 0 });
  });
});

describe("applyFixedCouponDiscount without coupon", () => {
  it("returns the 15,000 yen total unchanged when couponDiscountYen is not specified", () => {
    expect(applyFixedCouponDiscount({ totalYen: 15_000 })).toEqual({
      discountedTotalYen: 15_000,
    });
  });
});
