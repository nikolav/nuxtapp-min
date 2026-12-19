import { useSMTP } from "#server/services/use-smtp";
import { res } from "#shared/utils/res/res";

export default defineEventHandler(async () => {
  let result: any = null;
  let error: any = null;

  try {
    result = await useSMTP().sendMail({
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
