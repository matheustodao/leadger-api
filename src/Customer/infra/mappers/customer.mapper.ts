import { Customer as CustomerPrisma } from "@core/infra/prisma/generated/prisma/client.js";
import { Customer } from "@Customer/domain/entities/customer.js";
import { Prisma } from "@core/infra/prisma/generated/prisma/client.js";
import { ICustomer } from "@Customer/domain/read-models/customer.js";
import { Cpf } from "@Customer/domain/value-objects/Cpf.js";

export class CustomerMapper {
  static toPersistence(customer: Customer): Omit<CustomerPrisma, 'createdAt' | 'updatedAt'> {
    const snapshot = customer.toSnapshot();

    return {
      cpf: snapshot.cpf,
      name: snapshot.name,
      phone: snapshot.phone,
      id: snapshot.id,
    }
  }

  static toReadModel(row: CustomerRow): ICustomer {
    const cpfFormatted = Cpf.create(row.cpf).formatted;

    return {
      id: row.id,
      cpf: cpfFormatted,
      name: row.name,
      phone: row.phone
    }
  }
}

type CustomerRow = Prisma.CustomerGetPayload<{
  select: { id: true, name: true, cpf: true, phone: true }
}>

