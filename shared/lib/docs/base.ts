import { BehaviorSubject } from "rxjs";

export type TCollectionsKeyGetSet = {
  get: (item: TJsonData) => TNullish<string>;
  set: (item: TJsonData, key?: TNullish<string>) => TNullish<string>;
};

export abstract class CollectionsBase {
  readonly data$ = new BehaviorSubject(<TJsonData[]>[]);

  // pass item key getter
  constructor(public key: TCollectionsKeyGetSet) {}

  // batch commit keys records
  abstract commit(...patches: TJsonData[]): TMaybeAsync<void>;

  // drop records by key
  abstract rm(...keys: any[]): TMaybeAsync<void>;

  // count upsteam docs
  abstract count(): TMaybeAsync<number>;

  // load from upstream
  abstract pull(): TMaybeAsync<void>;

  // start syncing data$
  init(): TMaybeAsync<void> {}

  // garbage collect
  destroy(): TMaybeAsync<void> {}
}
