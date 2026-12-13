import { StorageBase } from "#shared/lib/storage/base";
import { deepmerge } from "#shared/utils/deepmerge/deepmerge";

const merge_ = deepmerge();

export class StorageMemory extends StorageBase {
  private static readonly store = <TJsonData>{};
  private static singleton: TNullish<StorageMemory>;

  private constructor() {
    super();
    StorageMemory.singleton = this;
  }

  // push patch to store
  commit(patch: TJsonData) {
    merge_(StorageMemory.store, patch);
  }

  // read store -> this.data$
  pull() {
    this.data$.next(merge_(<TJsonData>{}, StorageMemory.store));
  }

  static single() {
    return StorageMemory.singleton ?? new StorageMemory();
  }
}
