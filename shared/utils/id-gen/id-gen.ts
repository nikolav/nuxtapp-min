export const idGen = (
  //
  length: number = 10,
  characters: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
) =>
  Array.from({ length }).reduce(
    (s) => s + characters[Math.floor(Math.random() * characters.length)]!,
    "",
  );
