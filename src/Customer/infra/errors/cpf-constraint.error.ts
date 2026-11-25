import { ConstraintError } from "@core/infra/errors/constraint.error.js";

export class CpfConstraintError extends ConstraintError {
  constructor() {
    super('The CPF number already have been taken')
  }
}
