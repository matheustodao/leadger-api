import { DomainError } from "./domain.abstract.js";

export class InvalidPropertyError extends DomainError {
  constructor(prop_name: string, expected_type: string, received?: string) {
    const receivedMessage = !received ? '' : `but received ${received}`

    super(`The property ${prop_name} is invalid it was expected ${expected_type} ${receivedMessage}`.trim())
  }
}
