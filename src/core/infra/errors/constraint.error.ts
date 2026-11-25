import { Prisma } from "@core/infra/prisma/generated/prisma/client.js";
import { InfraError } from "./infra.abstract.js";

type ConstraintErrorCode = 'P2002' | 'P2003' | 'P2004';

const CONSTRAINT_CODES = new Set<string>(['P2002', 'P2003', 'P2004']);

export class ConstraintError extends InfraError {
  constructor(message: string) {
    super(`Constraint Error:\n  ${message}`)
  }

  static isPrismaConstraintError(
    error: unknown
  ): error is Prisma.PrismaClientKnownRequestError & { code: ConstraintErrorCode } {
    return (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      CONSTRAINT_CODES.has(error.code)
    );
  }
}
