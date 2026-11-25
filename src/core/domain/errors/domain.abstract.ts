import { AppError } from "@core/errors/app-error.abstract.js"

export class DomainError extends AppError {
  constructor(message: string) {
    super(`Domain error:\n${message}`)
  }
}
