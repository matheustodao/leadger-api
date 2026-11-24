import { Module } from "@nestjs/common";
import { BcryptPasswordHasher } from "./Hasher/bcrypt-password-hasher.service.js";
import { PasswordHasher } from "@core/domain/services/password-hasher.abstract.js";

@Module({
  providers: [
    { provide: PasswordHasher, useClass: BcryptPasswordHasher }
  ],
  controllers: [],
  exports: [PasswordHasher],
})

export class ServicesModule { }
