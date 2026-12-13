export type TCollectionsKeyGetSet = {
  get: (item: TJsonData) => TNullish<string>;
  set: (item: TJsonData, key?: TNullish<string>) => TNullish<string>;
};
