import { StorageBase } from "#shared/lib/storage/base";
import { StorageMemory } from "#shared/services/storage/driver-memory";
import { StorageLocal } from "~/services/storage/driver-local";

export const useDataStore = () => {
  const service: StorageBase = {
    memory: () => StorageMemory.single(),
    local: () => StorageLocal.single(),
  }["local"]();

  const { $$ } = useNuxtApp();

  const data = useObservable(service.data$, { initialValue: <TJsonData>{} });

  const destroy = async () => {
    await $$.resolved(service.destroy(), false);
  };

  return {
    data,
    commit: service.commit.bind(service),
    pull: service.pull.bind(service),
    destroy,
  };
};
