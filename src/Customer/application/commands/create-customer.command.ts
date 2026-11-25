import { Command } from "@core/application/command.js";
import { ClassProps } from "@core/types.js";
import { Customer } from "@Customer/domain/entities/customer.js";
import { IsNotEmpty, IsPhoneNumber, IsString, MinLength } from "class-validator";
import { IsCPF } from 'cpf-cnpj-validator/class-validator'

export class CreateCustomerCommand extends Command {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  name: string

  @IsNotEmpty()
  @IsString()
  @IsCPF()
  cpf: string

  @IsString()
  @IsNotEmpty()
  @IsPhoneNumber('BR')
  phone: string

  toDomain(): Customer {
    return Customer.create({
      cpf: this.cpf,
      name: this.name,
      phone: this.phone
    })
  }
}

export type CreateCustomerCommandProps = ClassProps<CreateCustomerCommand>
