import { CustomerRepository } from "@Customer/domain/repositories/customer.repository.js";
import { Injectable } from "@nestjs/common";
import { UUID } from "@core/domain/value-objects/uuid.js";

@Injectable()
export class GetCustomerByIdUseCase {
  constructor(
    private readonly customer_repository: CustomerRepository
  ) {}
  async execute(id: string) {
    if (!id?.trim()) {
      throw new Error('The query param id is required')
    }

    UUID.validate(id);

    return await this.customer_repository.getById(id)
  }
}
