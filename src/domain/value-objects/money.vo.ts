export class Money {
  private constructor(private readonly amountInCents: number, private readonly currency: string) {}

  static from(amount: number, currency = 'BRL'): Money {
    if (!Number.isFinite(amount)) {
      throw new Error('Amount must be a finite number');
    }

    const cents = Math.round(amount * 100);

    if (cents < 0) {
      throw new Error('Amount must be greater than or equal to zero');
    }

    return new Money(cents, currency);
  }

  static fromCents(amountInCents: number, currency = 'BRL'): Money {
    if (!Number.isInteger(amountInCents)) {
      throw new Error('Amount in cents must be an integer');
    }

    if (amountInCents < 0) {
      throw new Error('Amount must be greater than or equal to zero');
    }

    return new Money(amountInCents, currency);
  }

  add(other: Money): Money {
    this.ensureSameCurrency(other);
    return new Money(this.amountInCents + other.amountInCents, this.currency);
  }

  subtract(other: Money): Money {
    this.ensureSameCurrency(other);
    const diff = this.amountInCents - other.amountInCents;
    if (diff < 0) {
      throw new Error('Resulting amount cannot be negative');
    }
    return new Money(diff, this.currency);
  }

  multiply(factor: number): Money {
    if (!Number.isFinite(factor)) {
      throw new Error('Factor must be a finite number');
    }

    const product = Math.round(this.amountInCents * factor);
    if (product < 0) {
      throw new Error('Resulting amount cannot be negative');
    }

    return new Money(product, this.currency);
  }

  toNumber(): number {
    return this.amountInCents / 100;
  }

  toCents(): number {
    return this.amountInCents;
  }

  getCurrency(): string {
    return this.currency;
  }

  private ensureSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new Error('Currencies must match');
    }
  }
}
