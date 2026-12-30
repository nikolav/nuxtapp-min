export const useSet = <T = unknown>(initial: T[] = []) => {
  const elements = shallowRef<T[]>([...new Set(initial)]);
  const items = computed({
    get: () => elements.value,
    set: (values: T[]) => {
      elements.value = [...new Set([...values])];
    },
  });

  const add = (...values: T[]) => {
    items.value = [...items.value, ...values];
  };

  const rm = (...values: T[]) => {
    items.value = items.value.filter((item) => !values.includes(item));
  };

  const clear = () => {
    items.value = <T[]>[];
  };

  return {
    items,
    add,
    rm,
    clear,
  };
};
