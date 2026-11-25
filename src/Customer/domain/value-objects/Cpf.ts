export class InvalidCpfError extends Error {
  constructor(input: string) {
    super(`Invalid CPF: ${input}`);
    this.name = 'InvalidCpfError';
  }
}

/**
 * Value Object for a Brazilian CPF.
 * - Immutable and always valid: if you hold a Cpf, it passed validation.
 * - Equality by value, not by reference.
 * - Stored internally as 11 digits, no punctuation.
 */
export class Cpf {
  private readonly digits: string;

  private constructor(digits: string) {
    this.digits = digits;
    Object.freeze(this);
  }

  static onlyDigits(s: string): string {
    return s.replace(/\D/g, '')
  }

  /** Accepts "529.982.247-25" or "52998224725". Throws InvalidCpfError otherwise. */
  static create(input: string): Cpf {
    const digits = Cpf.onlyDigits(input ?? '');
    if (!Cpf.isValid(digits)) throw new InvalidCpfError(Cpf.mask(digits || String(input)));
    return new Cpf(digits);
  }

  /** Non-throwing variant, handy for form validation. */
  static tryCreate(input: string): Cpf | null {
    try {
      return Cpf.create(input);
    } catch {
      return null;
    }
  }

  static isValid(raw: string): boolean {
    const digits = Cpf.onlyDigits(raw ?? '')
    if (digits.length !== 11) return false;
    // "111.111.111-11" passes the checksum math but is not a real CPF.
    if (/^(\d)\1{10}$/.test(digits)) return false;

    const nums = digits.split('').map(Number);
    return (
      Cpf.checkDigit(nums.slice(0, 9)) === nums[9] &&
      Cpf.checkDigit(nums.slice(0, 10)) === nums[10]
    );
  }

  // Weights go from (length + 1) down to 2. Remainder < 2 means digit 0.
  private static checkDigit(base: number[]): number {
    const sum = base.reduce((acc, n, i) => acc + n * (base.length + 1 - i), 0);
    const rest = (sum * 10) % 11;
    return rest === 10 ? 0 : rest;
  }

  /** "52998224725" */
  get value(): string {
    return this.digits;
  }

  /** "529.982.247-25" */
  get formatted(): string {
    return this.digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }

  /** "***.982.247-**" — safe for logs and UI (LGPD) */
  get masked(): string {
    return Cpf.mask(this.digits);
  }

  equals(other: Cpf): boolean {
    return other instanceof Cpf && other.digits === this.digits;
  }

  // Prevent accidental leaks in logs / JSON.stringify.
  toString(): string {
    return this.masked;
  }

  toJSON(): string {
    return this.masked;
  }

  toValue(): string {
    return this.value
  }

  private static mask(digits: string): string {
    if (digits.length !== 11) return '***';
    return `***.${digits.slice(3, 6)}.${digits.slice(6, 9)}-**`;
  }
}
