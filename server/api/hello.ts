import { getApp } from "firebase-admin/app";

export default defineEventHandler(() => {
  const app = getApp();
  return { status: "ok", payload: app.name };
});
