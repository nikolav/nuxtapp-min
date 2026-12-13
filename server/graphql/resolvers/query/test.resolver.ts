import { res } from "#shared/utils/res/res";

export const resolveQTest = async () => {
  //
  const dd = useStorage("redis");
  return res({ x: await dd.getItem("x") });
};
