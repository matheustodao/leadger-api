import { CustomerRepository } from "@Customer/domain/repositories/customer.repository.js";
import { Injectable } from "@nestjs/common";

@Injectable()
export class ListCustomersIdUseCase {
  constructor(
    private readonly customer_repository: CustomerRepository
  ) {}
  async execute() {
    return await this.customer_repository.list()
  }
}
