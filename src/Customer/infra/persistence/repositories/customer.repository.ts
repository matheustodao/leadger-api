import { NotFoundError } from "@core/infra/errors/not-found.error.js";
import { PrismaService } from "@core/infra/prisma/prisma.service.js";
import { Customer } from "@Customer/domain/entities/customer.js";
import { ICustomer } from "@Customer/domain/read-models/customer.js";
import { CustomerRepository } from "@Customer/domain/repositories/customer.repository.js";
import { CpfConstraintError } from "@Customer/infra/errors/cpf-constraint.error.js";
import { CustomerMapper } from "@Customer/infra/mappers/customer.mapper.js";
import { Injectable } from "@nestjs/common";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";

@Injectable()
export class CustomerRepositoryImpl implements CustomerRepository {
  constructor(private readonly prisma: PrismaService) {}
  async save(customer: Customer): Promise<ICustomer> {
    try {
      const persistence = CustomerMapper.toPersistence(customer)

      await this.prisma.customer.upsert({
        create: {
          ...persistence
        },
        update: {
          cpf: persistence?.cpf,
          phone: persistence?.phone,
          name: persistence?.name,
        },
        where: {
          id: persistence.id,
        }
      })

      const snapshot = customer.toSnapshot()

      return CustomerMapper.toReadModel({
        cpf: snapshot.cpf,
        id: snapshot.id,
        name: snapshot.name,
        phone: snapshot.phone
      })
    } catch (err) {
      if (
        CpfConstraintError.isPrismaConstraintError(err)
        && err.message.toLowerCase().includes('cpf')) {
        throw CpfConstraintError.raise()
      }

      throw err
    }
  }

  async list(): Promise<ICustomer[]> {
    const rows = await this.prisma.customer.findMany()

    return rows.map(CustomerMapper.toReadModel)
  }

  async getById(id: string): Promise<ICustomer> {
    const row = await this.prisma.customer.findUnique({
      where: { id }
    })

    if (!row) {
      throw NotFoundError.raise('customer')
    }

    return CustomerMapper.toReadModel(row)
  }
}
