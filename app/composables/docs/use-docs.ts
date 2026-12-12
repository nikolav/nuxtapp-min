import {
  CollectionsBase,
  type TCollectionsKeyGetSet,
} from "#shared/lib/docs/base";
import { CollectionsMemory } from "#shared/services/docs/driver-memory";

export const useDocs = (collectionName: string, key: TCollectionsKeyGetSet) => {
  const service: CollectionsBase = {
    local: () => CollectionsMemory.single(collectionName, key),
  }["local"]();

  const { $$ } = useNuxtApp();

  const data = useObservable(service.data$, { initialValue: <TJsonData[]>[] });

  const destroy = async () => {
    await $$.resolved(service.destroy(), false);
  };

  tryOnScopeDispose(destroy);

  return {
    data,
    commit: service.commit.bind(service),
    rm: service.rm.bind(service),
    pull: service.pull.bind(service),
    count: service.count.bind(service),
    start: service.init.bind(service),
    destroy,
  };
};
