import "~/assets/styles/vuetify/vuetify-styles";

import { createVuetify } from "vuetify";
import { md3 as blueprint } from "vuetify/blueprints";
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";
import { srLatn, en, srCyrl } from "vuetify/locale";
import { filter, map } from "rxjs/operators";

import DayJsAdapter from "@date-io/dayjs";
import enDayjs from "dayjs/locale/en";
import srDayjs from "dayjs/locale/sr";
import srCyrlDayjs from "dayjs/locale/sr-cyrl";

import { TOKEN_appEmitter$ } from "~/keys";
import { light, dark } from "~/assets/themes";
import { displayDefaults as display } from "~/assets/breakpoints";
import { DatetimeService } from "#shared/services/datetime";

export default defineNuxtPlugin({
  name: "vuetify",
  dependsOn: ["common-utils", "providers"],
  setup: (nuxtApp) => {
    const { $$ } = useNuxtApp();
    const defaultLocale = $$.config("run.public.defaultLocale");

    const vuetify = createVuetify({
      ssr: !!$$.config("run.public.ssr"),
      blueprint,

      // @useDisplay composable configuration options
      // https://next.vuetifyjs.com/en/features/display-and-platform/#interface
      // sync with tailwindcss.config.screens
      display,

      // https://vuetifyjs.com/en/features/theme/#custom-themes
      // https://next.vuetifyjs.com/en/features/theme/#theme-object-structure
      theme: {
        defaultTheme: "system",
        themes: {
          light,
          dark,
        },
        variations: {
          colors: [
            "primary",
            "primary-variant",
            "accent",
            "secondary",
            "ui",

            "success",
            "warning",
            "error",
            "info",

            "surface",
            "surface-bright",
            "surface-light",
            "surface-variant",
          ],
          lighten: 1,
          darken: 1,
        },
      },

      aliases: {},

      // component/alias props
      defaults: {
        global: {
          // ripple: true,
        },
        // MyButton: {
        //   color: 'primary',
        //   variant: 'tonal',
        // },
        // VCard: {
        //   MyButton: { color: 'secondary' },
        //   VBtn: { color: 'primary' },
        // },
        VForm: {
          autocomplete: "off",
          autocapitalize: "none",
          autocorrect: "off",
          spellcheck: false,
          novalidate: true,
        },
        VCol: {
          cols: 12,
        },
        VTooltip: {
          openDelay: 456,
          closeDelay: 122,
          location: "bottom",
          activator: "parent",
        },
        VMenu: {
          transition: $$.config("app.ui.DEFAULT_TRANSITION"),
        },
        // <CustomComponent>: {
        //   "foo:1": "bar",
        // },
      },

      icons: {
        defaultSet: "mdi",
        aliases: {
          ...aliases,
          // #overrides
          // iconCustom: IconCustom, #<VIcon icon="$iconCustom">
        },
        sets: {
          mdi,
        },
      },

      locale: {
        // locale: nuxtApp.vueApp.$nuxt.$i18n.locale.value || defaultLocale,
        locale: nuxtApp.$i18n.locale.value || defaultLocale,
        fallback: "en",
        messages: { sr: srLatn, "sr-cyrl": srCyrl, en },
      },

      date: {
        adapter: DayJsAdapter,
        locale: {
          sr: srDayjs,
          "sr-cyrl": srCyrlDayjs,
          en: enDayjs,
        },
        formats: DatetimeService.FORMAT,
      },
    });

    nuxtApp.vueApp.use(vuetify);

    inject(TOKEN_appEmitter$)!
      .pipe(
        filter((e) => $$.config("app.events.EVENT_LOCALE_CHANGE") === e.type),
        map((e) => e.payload),
      )
      .subscribe((locale) => {
        if (!locale) return;
        vuetify.locale.current.value = `${locale}`;
      });
  },
});

declare module "vuetify" {
  namespace DateModule {
    interface Adapter extends DayJsAdapter {}
  }
}
