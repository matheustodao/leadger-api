import { DomainError } from "./domain.abstract.js";

export class InvalidUUIDError extends DomainError {
  constructor(id?: string) {
    const idDisplay = !id ? '' : ` (${id})`
    super(`The id${idDisplay} is not valid UUID type`)
  }
}
