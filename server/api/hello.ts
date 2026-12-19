import { res } from "#shared/utils/res/res";
import { smtp } from "#server/services/smtp";

export default defineEventHandler(async () => {
  let result: any = null;
  let error: any = null;

  try {
    result = await smtp.service.transport.sendMail({
      from: "app@demo.nikolav.rs",
      to: "admin@nikolav.rs",
      subject: "hello",
      text: "lorem2",
    });
  } catch (err) {
    error = err;
  }

  return res(result, error);
});
