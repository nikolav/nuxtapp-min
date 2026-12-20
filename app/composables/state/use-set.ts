export const useSet = <T = unknown>(initial: T[] = []) => {
  const { $$ } = useNuxtApp();

  const elements = shallowRef<T[]>([...new Set(initial)]);
  const items = computed({
    get: () => elements.value,
    set: (values: T[]) => {
      elements.value = [...new Set([...values])];
    },
  });

  const push = (...values: T[]) => {
    items.value = [...new Set([...items.value, ...values])];
  };

  const rm = (...values: T[]) => {
    items.value = $$.difference([...items.value], values);
  };

  const clear = () => {
    items.value = <T[]>[];
  };

  return {
    items,
    push,
    rm,
    clear,
  };
};
