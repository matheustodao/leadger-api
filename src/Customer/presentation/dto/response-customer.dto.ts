import { ApiProperty } from "@nestjs/swagger"

export class ResponseCustomerDTO {
  @ApiProperty()
  id: string

  @ApiProperty()
  name: string

  @ApiProperty()
  cpf: string

  @ApiProperty()
  phone: string
}
