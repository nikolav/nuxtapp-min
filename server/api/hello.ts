export default defineEventHandler(async () => ({
  status: "ok",
  payload: Date.now(),
}));
