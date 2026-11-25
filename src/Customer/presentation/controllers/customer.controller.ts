import { CreateCustomerUseCase } from "@Customer/application/usecases/create-customer.js";
import { BadRequestException, Body, Controller, Get, Post, Query } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { CreateCustomerDTO } from "../dto/create-customer.dto.js";
import { toResponseCustomerDTO } from "../presenters/to-response-customer-dto.js";
import { ResponseCustomerDTO } from "../dto/response-customer.dto.js";
import { GetCustomerByIdUseCase } from "@Customer/application/usecases/get-customer-by-id.js";
import { ListCustomersIdUseCase } from "@Customer/application/usecases/list-customers.js";

@Controller('customer')
export class CustomerController {
  constructor(
    private readonly create_customer_usecase: CreateCustomerUseCase,
    private readonly get_customer_by_id_usecase: GetCustomerByIdUseCase,
    private readonly list_customers_usecase: ListCustomersIdUseCase,
  ) {}

  @Post()
  @ApiProperty()
  async create(@Body() body: CreateCustomerDTO): Promise<ResponseCustomerDTO> {
    const customer = await this.create_customer_usecase.execute(body)

    return toResponseCustomerDTO(customer)
  }

  @Get()
  @ApiProperty()
  async list(@Query() id: string): Promise<ResponseCustomerDTO[]> {
    const customers = await this.list_customers_usecase.execute()

    return customers.map(toResponseCustomerDTO)
  }

  @Get(':id')
  @ApiProperty()
  async getById(@Query() id: string): Promise<ResponseCustomerDTO> {
    if (!id?.trim()) {
      throw new BadRequestException('The id is required')
    }

    const customer = await this.get_customer_by_id_usecase.execute(id?.trim())

    return toResponseCustomerDTO(customer)
  }
}
