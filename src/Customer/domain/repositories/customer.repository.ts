import { Customer } from "../entities/customer.js";
import { ICustomer } from "../read-models/customer.js";

export abstract class CustomerRepository {
  abstract save(customer: Customer): Promise<ICustomer>
  abstract list(): Promise<ICustomer[]>
  abstract getById(id: string): Promise<ICustomer>
}
