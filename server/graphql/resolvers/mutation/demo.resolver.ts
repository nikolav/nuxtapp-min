import { res } from "#shared/utils/res/res";
import { main } from "#server/db/schema";
import { useDB } from "#server/services/use-db";

export const resolveMDemo = async () =>
  res({
    result: await useDB()
      .insert(main)
      .values({ key: `x:${Math.random()}`, data: { x: Math.random() } })
      .execute(),
  });
