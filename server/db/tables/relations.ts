import { defineRelations } from "drizzle-orm";

import { assets } from "./assets";
import { tags } from "./tags";
import { ln_tags_assets } from "./ln_tags_assets";

import { main } from "./main";
import { ln_tags_main } from "./ln_tags_main";

import { users } from "./users";
import { ln_tags_users } from "./ln_tags_users";

export const relations = defineRelations(
  { assets, tags, ln_tags_assets, main, ln_tags_main, users, ln_tags_users },
  (r) => ({
    tags: {
      users: r.many.assets({
        from: r.tags.id.through(r.ln_tags_users.tags_id),
        to: r.assets.id.through(r.ln_tags_users.users_id),
      }),
      ln_tags_users: r.many.ln_tags_users({
        from: r.tags.id,
        to: r.ln_tags_users.tags_id,
      }),

      assets: r.many.assets({
        from: r.tags.id.through(r.ln_tags_assets.tags_id),
        to: r.assets.id.through(r.ln_tags_assets.assets_id),
      }),
      ln_tags_assets: r.many.ln_tags_assets({
        from: r.tags.id,
        to: r.ln_tags_assets.tags_id,
      }),

      main: r.many.main({
        from: r.tags.id.through(r.ln_tags_main.tags_id),
        to: r.main.id.through(r.ln_tags_main.main_id),
      }),
      ln_tags_main: r.many.ln_tags_main({
        from: r.tags.id,
        to: r.ln_tags_main.tags_id,
      }),
    },

    users: {
      tags: r.many.tags({
        from: r.users.id.through(r.ln_tags_users.users_id),
        to: r.tags.id.through(r.ln_tags_users.tags_id),
      }),
      ln_tags_users: r.many.ln_tags_users({
        from: r.users.id,
        to: r.ln_tags_users.users_id,
      }),
    },

    main: {
      tags: r.many.tags({
        from: r.main.id.through(r.ln_tags_main.main_id),
        to: r.tags.id.through(r.ln_tags_main.tags_id),
      }),
      ln_tags_main: r.many.ln_tags_main({
        from: r.main.id,
        to: r.ln_tags_main.main_id,
      }),
    },

    assets: {
      parent: r.one.assets({
        from: r.assets.parent_id,
        to: r.assets.id,
        alias: "assets_parent_children",
      }),
      children: r.many.assets({
        from: r.assets.id,
        to: r.assets.parent_id,
        alias: "assets_parent_children",
      }),

      tags: r.many.tags({
        from: r.assets.id.through(r.ln_tags_assets.assets_id),
        to: r.tags.id.through(r.ln_tags_assets.tags_id),
      }),
      ln_tags_assets: r.many.ln_tags_assets({
        from: r.assets.id,
        to: r.ln_tags_assets.assets_id,
      }),
    },

    ln_tags_assets: {
      asset: r.one.assets({
        from: r.ln_tags_assets.assets_id,
        to: r.assets.id,
      }),
      tag: r.one.tags({
        from: r.ln_tags_assets.tags_id,
        to: r.tags.id,
      }),
    },

    ln_tags_main: {
      main: r.one.main({
        from: r.ln_tags_main.main_id,
        to: r.main.id,
      }),
      tag: r.one.tags({
        from: r.ln_tags_main.tags_id,
        to: r.tags.id,
      }),
    },

    ln_tags_users: {
      user: r.one.users({
        from: r.ln_tags_users.users_id,
        to: r.users.id,
      }),
      tag: r.one.tags({
        from: r.ln_tags_users.tags_id,
        to: r.tags.id,
      }),
    },
  }),
);
