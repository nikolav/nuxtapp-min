import each_ from "lodash-es/each";

interface IDebugMessages {
  [event: string]: unknown;
}

const DEBUG_PREFIX = "@@DEBUG";

const styles = {
  prefix:
    "background:#6366f1;color:#fff;font-weight:700;padding:1px 6px;border-radius:4px;",
  event: "color:#0f172a;font-weight:700;",
  preview: "color:#475569;font-weight:400;",
  meta: "color:#94a3b8;font-size:11px;font-style:italic;",
};

const getPreview = (val: Record<string, unknown>): string => {
  const keys = Object.keys(val);
  if (keys.length === 0) return Array.isArray(val) ? "[]" : "{}";
  const head = keys.slice(0, 3).join(", ");
  return keys.length > 3 ? `{ ${head}, +${keys.length - 3} }` : `{ ${head} }`;
};

export const onDebug = <T extends IDebugMessages = IDebugMessages>(
  events: T,
) => {
  const time = new Date().toISOString().slice(11, 23);

  each_(events, (value, eventName) => {
    const isObj = typeof value === "object" && value !== null;

    if (!isObj) {
      console.log(
        `%c${DEBUG_PREFIX}%c ${eventName}: %o %c@${time}`,
        styles.prefix,
        styles.event,
        value,
        styles.meta,
      );
      return;
    }

    const preview = getPreview(value as Record<string, unknown>);

    console.groupCollapsed(
      `%c${DEBUG_PREFIX}%c ${eventName} %c${preview} %c@${time}`,
      styles.prefix,
      styles.event,
      styles.preview,
      styles.meta,
    );
    console.log(value);
    console.groupEnd();
  });
};
