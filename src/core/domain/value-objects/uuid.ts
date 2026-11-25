import { version, v7, validate } from 'uuid'
import { InvalidUUIDError } from '../errors/invalid-uuid.error.js'

export class UUID {
  private constructor(private value: string) {}

  static generate() {
    return new UUID(v7())
  }

  static validate(id: string) {
    const isValid = validate(id)

    if (!isValid) {
      throw InvalidUUIDError.raise(id)
    }
  }

  static restore(id: string) {
    UUID.validate(id)

    return new UUID(id)
  }

  toString(): string {
    return this.value;
  }

  version() {
    return version(this.value)
  }
}
