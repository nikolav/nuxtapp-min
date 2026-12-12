import { StorageBase } from "#shared/lib/storage/base";
import { deepmerge } from "#shared/utils/deepmerge/deepmerge";
import { cloned } from "#shared/utils/cloned/cloned";

const deepmerge_ = deepmerge();

export class StorageMemory extends StorageBase {
  private static readonly store = <TJsonData>{};
  private static singleton: TNullish<StorageMemory>;

  private constructor() {
    super();
    StorageMemory.singleton = this;
  }

  // push patch to store
  commit(patch: TJsonData) {
    deepmerge_(StorageMemory.store, patch);
  }

  // read store -> this.data$
  pull() {
    this.data$.next(cloned(StorageMemory.store));
  }

  static single() {
    return StorageMemory.singleton ?? new StorageMemory();
  }
}
