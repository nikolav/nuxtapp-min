import { res } from "#shared/utils/res/res";
import { useDB } from "#server/services/use-db";
import { t_main } from "#server/db/schema";

export const resolveQTest = async (_parent: any, args: any) => {
  //
  let result: any;
  let error: any = null;

  try {
    const db = useDB();
    result = await db.select().from(t_main);
  } catch (e) {
    error = e;
  }

  return res({ args, result }, error);
};
