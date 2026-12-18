import { res } from "#shared/utils/res/res";
import { useMessaging } from "#server/services/firebase/firebse";

export default defineEventHandler(async () => {
  let msgId: any;
  let error: any;
  try {
    msgId = await useMessaging().send({
      token: "eRcG6FW6wo7Pn-pu27vZDB",
      data: {
        name: "foo",
        content: "bar",
      },
    });
  } catch (err) {
    error = err;
  }

  return res({ payload: msgId }, error);
});
