import { BehaviorSubject } from "rxjs";
import reduce_ from "lodash-es/reduce";

import {
  CollectionsBase,
  type TCollectionsKeyGetSet,
} from "#shared/lib/docs/base";
import { deepmerge } from "#shared/utils/deepmerge/deepmerge";
import { isPresent } from "#shared/utils/is-present/is-present";

const deepmerge_ = deepmerge();

export class CollectionsMemory extends CollectionsBase {
  private static cached = <{ [key: string]: CollectionsMemory }>{};

  readonly data$ = new BehaviorSubject<TJsonData[]>([]);

  private constructor(
    private collectionName: string,
    key: TCollectionsKeyGetSet,
  ) {
    super(key);
    CollectionsMemory.cached[this.collectionName] = this;
  }

  // batch commit keys records
  commit(...patches: TJsonData[]) {
    this.data$.next(
      reduce_(
        patches,
        (res, patch) => {
          const key = this.key.get(patch);
          const node = isPresent(key)
            ? res.find((item) => key === this.key.get(item))
            : null;
          if (node) {
            deepmerge_(node, patch);
          } else {
            if (isPresent(this.key.set(patch, key))) res.push(patch);
          }
          return res;
        },
        [...this.data$.getValue()],
      ),
    );
  }

  // drop records by key
  rm(...keys: TJsonLiteral[]) {
    this.data$.next(
      this.data$
        .getValue()
        .filter((item) => !keys.includes(this.key.get(item)!)),
    );
  }

  // count upsteam docs
  count() {
    return this.data$.getValue().length;
  }

  // load from upstream
  pull() {}

  static single(collectionName: string, key: TCollectionsKeyGetSet) {
    return (
      CollectionsMemory.cached[collectionName] ??
      new CollectionsMemory(collectionName, key)
    );
  }
}
