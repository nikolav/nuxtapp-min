import { filter, map } from "rxjs/operators";

import { TOKEN_appEmitter$ } from "~/keys";
import { onDebug } from "#shared/utils/on-debug/on-debug";

import { DatetimeService } from "#shared/services/datetime";

export default defineNuxtPlugin({
  name: "datetime",
  dependsOn: ["providers", "common-utils"],
  setup: (_nuxtApp) => {
    const { $$ } = useNuxtApp();

    const dt = new DatetimeService();

    // sync dayjs locale with i18n
    inject(TOKEN_appEmitter$)!
      .pipe(
        filter(
          (e) =>
            e.type === $$.config("app.events.EVENT_LOCALE_CHANGE") && !!e.payload,
        ),
        map((e) => `${e.payload}`),
      )
      .subscribe((locale) => {
        dt.dayjs.locale(locale);
        onDebug({ "locale:switch:dayjs": locale });
      });

    return {
      provide: {
        dt,
      },
    };
  },
});
