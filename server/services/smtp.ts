import { default as nodemailer } from "nodemailer";

type TSMTPTransport = ReturnType<typeof nodemailer.createTransport>;

export class smtp {
  private static _singleton: smtp;

  readonly nodemailer = nodemailer;
  readonly transport: TSMTPTransport;

  private constructor() {
    smtp._singleton = this;
    const { host, port, user, pass } = useRuntimeConfig().mail.transport.smtp;
    this.transport = nodemailer.createTransport({
      pool: true,
      host,
      port,
      auth: {
        user,
        pass,
      },
    });
  }

  static get service() {
    return smtp._singleton ?? new smtp();
  }
}
