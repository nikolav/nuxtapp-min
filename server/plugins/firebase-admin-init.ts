import { useApp } from "#server/services/firebase/firebse";

export default defineNitroPlugin((nitroapp) => {
  const app = useApp();
  void app;
});
