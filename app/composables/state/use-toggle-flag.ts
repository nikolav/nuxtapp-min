import { useToggle } from "@vueuse/core";

export const useToggleFlag = (initial = false) => {
  const [isActive, toggle] = useToggle(initial);
  const { $$ } = useNuxtApp();
  return $$.core.cp(
    () => {
      toggle();
    },
    {
      isActive,
      on: () => {
        toggle(true);
      },
      off: () => {
        toggle(false);
      },
    },
  );
};
