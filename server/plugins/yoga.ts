import { yoga } from "#server/services/yoga";

export default defineNitroPlugin(() => {
  // ensure module is loaded at boot
  void yoga;
});
