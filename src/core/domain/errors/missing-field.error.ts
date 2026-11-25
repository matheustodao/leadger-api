import { DomainError } from "./domain.abstract.js";

export class MissingFieldError extends DomainError {
  constructor(...fields: string[]) {
    const fieldsList = fields.join(', ')
    super(`It is missing following some fields: ${fieldsList}`)
  }
}
