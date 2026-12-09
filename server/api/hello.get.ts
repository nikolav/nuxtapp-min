import { FOO } from "#shared/utils";

export default defineEventHandler(() => ({
  status: `ok:${Date.now()}`,
  payload: { FOO },
}));
