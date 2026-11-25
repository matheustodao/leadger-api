import { Module } from "@nestjs/common";
import { CustomerController } from "./presentation/controllers/customer.controller.js";
import { CustomerRepository } from "./domain/repositories/customer.repository.js";
import { CustomerRepositoryImpl } from "./infra/persistence/repositories/customer.repository.js";
import { CreateCustomerUseCase } from "./application/usecases/create-customer.js";
import { GetCustomerByIdUseCase } from "./application/usecases/get-customer-by-id.js";
import { ListCustomersIdUseCase } from "./application/usecases/list-customers.js";

@Module({
  controllers: [CustomerController],
  imports: [],
  providers: [
    { provide: CustomerRepository, useClass: CustomerRepositoryImpl },
    CreateCustomerUseCase,
    GetCustomerByIdUseCase,
    ListCustomersIdUseCase,
  ]
})

export class CustomerModule {}
