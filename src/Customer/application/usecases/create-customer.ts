import { CustomerRepository } from "@Customer/domain/repositories/customer.repository.js";
import { CreateCustomerCommand, CreateCustomerCommandProps } from "../commands/create-customer.command.js";
import { Injectable } from "@nestjs/common";

@Injectable()
export class CreateCustomerUseCase {
  constructor(
    private readonly customer_repository: CustomerRepository
  ) {}
  async execute(input: CreateCustomerCommandProps) {
    const command = await CreateCustomerCommand.restore(input)
    return await this.customer_repository.save(command.toDomain())
  }
}
