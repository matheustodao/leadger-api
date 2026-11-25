import { InvalidPropertyError } from '@core/domain/errors/invalid-prop.error.js';
import { MissingFieldError } from '@core/domain/errors/missing-field.error.js';
import { UUID } from '@core/domain/value-objects/uuid.js';
import { Cpf } from '../value-objects/Cpf.js';

interface CustomerProps {
  id: UUID
  name: string
  cpf: Cpf
  phone: string
  createdAt?: string
  updatedAt?: string
}

export interface CustomerCreateInput extends Omit<CustomerProps, 'id' | 'cpf' | 'createdAt' | 'updatedAt'> {
  cpf: string
}

export interface CustomerSnapshot extends Omit<CustomerProps, 'cpf' | 'id'> {
  id: string
  cpf: string
}

export interface CustomerRestoreInput extends CustomerSnapshot {}

export class Customer {
  private constructor(private props: CustomerProps) {}

  static create(input: CustomerCreateInput): Customer {
    const safeInput: CustomerCreateInput = {
      name: input?.name?.trim(),
      cpf: input?.cpf?.trim(),
      phone: input?.phone?.trim(),
    }

    if (!safeInput.name || !safeInput.cpf || !safeInput.phone) {
      throw MissingFieldError.raise('name', 'cpf', 'phone')
    }

    if (safeInput.name.length <= 3) {
      throw InvalidPropertyError.raise('name', 'must be min. 3 length', `${safeInput.name.length} length`)
    }

    return new Customer({
      id: UUID.generate(),
      name: safeInput.name,
      phone: safeInput.phone,
      cpf: Cpf.create(safeInput.cpf),
    })
  }

  static restore(raw: CustomerRestoreInput): Customer {
    return new Customer({
      id: UUID.restore(raw.id),
      name: raw.name,
      phone: raw.phone,
      cpf: Cpf.create(raw.cpf),
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    })
  }

  toSnapshot(): CustomerSnapshot {
    return {
      cpf: this.props.cpf.toValue(),
      id: this.props.id.toString(),
      name: this.props.name,
      phone: this.props.phone,
    }
  }

  displayCpf(): string
  displayCpf(type: 'default'): string
  displayCpf(type: 'secret'): string
  displayCpf(type: 'secret' | 'default' = 'default'): string {
    return type === 'secret' ? this.props.cpf.toString() : this.props.cpf.masked
  }
}
