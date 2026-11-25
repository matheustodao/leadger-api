import { AppError } from "@core/errors/app-error.abstract.js"

export class InfraError extends AppError {
  constructor(message: string) {
    super(`Infra error:\n${message}`)
  }
}
