export type FieldError = {
  field: string;
  message: string;
};

export class AppError extends Error {
  constructor(
    message: string,
    public type: "api" | "network" | "validation" | "unknown",
    public statusCode?: number,
    public fieldErrors?: FieldError[],
  ) {
    super(message);
    this.name = "AppError";
  }
}
