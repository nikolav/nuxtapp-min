import nodemailer from "nodemailer";
import memoize from "lodash-es/memoize";

export const useSMTP = memoize(() => {
  const { host, port, user, pass } = useRuntimeConfig().mail.transport.smtp;
  return nodemailer.createTransport({
    pool: true,
    host,
    port,
    auth: {
      user,
      pass,
    },
  });
});
