import { Subject } from "rxjs";

import { TOKEN_appEmitter$ } from "~/keys";

export default defineNuxtPlugin({
  name: "providers",
  enforce: "pre",
  setup: (nuxtapp) => {
    const emitter$ = new Subject<TEventApp>();
    nuxtapp.vueApp.provide(TOKEN_appEmitter$, emitter$);
  },
});
