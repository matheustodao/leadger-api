import { ICustomer } from '@Customer/domain/read-models/customer.js';
import { ResponseCustomerDTO } from '../dto/response-customer.dto.js';

export function toResponseCustomerDTO(customer: ICustomer): ResponseCustomerDTO {
  return {
    id: customer.id,
    cpf: customer.cpf,
    name: customer.name,
    phone: customer.phone
  }
}
