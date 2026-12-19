import get_ from "lodash-es/get";

import { res } from "#shared/utils/res/res";
import { useDB } from "#server/services/use-db";
import { main } from "#server/db/schema";

import { useMessaging } from "#server/services/firebase/firebse";

export const resolveQTest = async (_parent: any, args: any) => {
  //
  let result: any;
  let error: any = null;
  let messageId: any;

  const fid = get_(args, "data.fid");

  try {
    result = await useDB().select().from(main);
    if (fid) {
      messageId = await useMessaging().send({
        fid,
        data: {
          name: "x:1",
          content: `--${Math.random()}`,
        },
      });
    }
  } catch (e) {
    error = e;
  }

  return res({ fid, result, messageId }, error);
};
