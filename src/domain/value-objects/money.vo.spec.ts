import { Money } from './money.vo';

describe('Money value object', () => {
  it('creates money from amount and converts to cents', () => {
    const money = Money.from(12.34);
    expect(money.toCents()).toBe(1234);
    expect(money.toNumber()).toBeCloseTo(12.34);
  });

  it('adds and subtracts preserving currency', () => {
    const subtotal = Money.from(25.5);
    const fee = Money.from(4.5);
    const total = subtotal.add(fee);
    expect(total.toNumber()).toBeCloseTo(30);

    const remaining = total.subtract(fee);
    expect(remaining.toNumber()).toBeCloseTo(25.5);
  });
});
