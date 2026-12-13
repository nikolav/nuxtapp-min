import { StorageBase } from "#shared/lib/storage/base";
import { deepmerge } from "#shared/utils/deepmerge/deepmerge";

const merge_ = deepmerge();

export class StorageLocal extends StorageBase {
  private readonly storage: ReturnType<typeof useLocalStorage<TJsonData>>;
  private static singleton: TNullish<StorageLocal>;

  private constructor() {
    super();
    this.storage = useLocalStorage(
      "StorageLocal:10442900-5b37-51ad-b635-095bd3e48e96",
      <TJsonData>{},
    );
    StorageLocal.singleton = this;
  }
  // push to data store
  commit(patch: TJsonData) {
    merge_(this.storage.value, patch);
  }

  // read store -> this.data$
  pull() {
    this.data$.next(merge_(<TJsonData>{}, this.storage.value));
  }

  static single() {
    return StorageLocal.singleton ?? new StorageLocal();
  }
}
