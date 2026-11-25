export class AppError extends Error {
  constructor(message: string) {
    super(message)
  }

  static raise<C extends new (...args: any[]) => AppError>(
    this: C,
    ...args: ConstructorParameters<C>
  ): InstanceType<C> {

    return new this(...args) as InstanceType<C>
  }
}
