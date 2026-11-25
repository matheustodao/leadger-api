import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsPhoneNumber, IsString, MinLength } from "class-validator";
import { IsCPF } from 'cpf-cnpj-validator/class-validator'

export class CreateCustomerDTO {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @ApiProperty()
  name: string

  @IsNotEmpty()
  @IsString()
  @IsCPF()
  @ApiProperty({ example: '629.890.480-81' })
  cpf: string

  @IsString()
  @IsNotEmpty()
  @IsPhoneNumber('BR')
  @ApiProperty({ example: '(27) 99406-6013', description: 'acceptable: Phone Number and home number' })
  phone: string
}
