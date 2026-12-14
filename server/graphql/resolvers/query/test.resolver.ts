import { res } from "#shared/utils/res/res";
import { useDB } from "#server/services/use-db";
import { t_main } from "#server/db/schema";

export const resolveQTest = async () => {
  //
  let result: any;
  let error: any = null;

  try {
    const db = useDB();
    result = await db
      .insert(t_main)
      .values({ key: `foo-${Math.random()}`, content: `--${Math.random()}` })
      .execute();
  } catch (e) {
    error = e;
  }

  return res(result, error);
};
