import { useApp } from "#server/services/firebase/firebse";

export default defineNitroPlugin(() => {
  const app = useApp();
  void app;
});
