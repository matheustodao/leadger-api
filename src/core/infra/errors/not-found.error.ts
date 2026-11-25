import { InfraError } from "./infra.abstract.js";

export class NotFoundError extends InfraError {
  constructor(entity_name: string) {
    super(`The entity ${entity_name} is not found`)
  }
}
