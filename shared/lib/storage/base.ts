import { BehaviorSubject } from "rxjs";

export abstract class StorageBase {
  readonly data$ = new BehaviorSubject(<TJsonData>{});

  // push to data store
  abstract commit(patch: TJsonData): TMaybeAsync<void>;

  // read store -> this.data$
  abstract pull(): TMaybeAsync<void>;

  destroy() {}
}
