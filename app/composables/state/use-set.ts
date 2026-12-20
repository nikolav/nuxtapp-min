export const useSet = <T = unknown>(initial: T[] = []) => {
  const { $$ } = useNuxtApp();

  const elements = shallowRef<T[]>([...new Set(initial)]);
  const items = computed(() => elements.value);

  const push = (...values: T[]) => {
    elements.value = [...new Set([...elements.value, ...values])];
  };

  const rm = (...values: T[]) => {
    elements.value = $$.difference([...elements.value], values);
  };

  const clear = () => {
    elements.value = <T[]>[];
  };

  return {
    items,
    push,
    rm,
    clear,
  };
};
