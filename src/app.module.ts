import { PrismaModule } from '@core/infra/prisma/prisma.module.js';
import { EmployeeModule } from './Employee/employee.module.js';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CustomerModule } from '@Customer/customer.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, EmployeeModule, CustomerModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
