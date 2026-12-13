export abstract class AppError extends Error {
  constructor(public readonly code: string) {
    super(code);
    this.name = new.target.name;
  }
}
