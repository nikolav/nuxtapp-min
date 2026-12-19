import { useSMTP } from "#server/services/use-smtp";
import { onDebug } from "#shared/utils/on-debug/on-debug";

export default defineNitroPlugin(async () => {
  const smtp = useSMTP();
  const initialized = await smtp.verify();
  onDebug({ smtp: { initialized } });
});
