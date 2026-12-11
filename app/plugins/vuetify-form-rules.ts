import { createRulesPlugin, useLocale as useVLocale } from "vuetify";

import { schemaNumeric_gte2 } from "#shared/schemas";

// #https://vuetifyjs.com/en/features/rules/#validation-rules
export default defineNuxtPlugin({
  name: "vuetify-form-rules",
  dependsOn: ["vuetify", "common-utils"],
  setup: (nuxtapp) => {
    const { $i18n } = useNuxtApp();
    const vlocale = useVLocale();
    nuxtapp.vueApp.use(
      createRulesPlugin(
        {
          // rules used form input components .rules prop
          // [VTextFiels :rules="['$numeric_pos']" name="user"]
          aliases: {
            // $numeric_pos
            numeric_pos: (err) => (v) =>
              schemaNumeric_gte2.safeParse(v).success ||
              $i18n.t("v-form-rules-error-messages.numeric_pos") ||
              err,
          },
        },
        vlocale,
      ),
    );
  },
});
