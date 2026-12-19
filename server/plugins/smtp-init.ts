import { onDebug } from "#shared/utils/on-debug/on-debug";
import { smtp } from "#server/services/smtp";

export default defineNitroPlugin(async () => {
  const initialized = await smtp.service.transport.verify();

  onDebug({ smtp: { initialized } });
});
