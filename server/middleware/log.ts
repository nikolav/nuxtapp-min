export default defineEventHandler((event) => {
  const start = performance.now();
  const method = event.method;
  const path = getRequestURL(event).pathname;

  event.node.res.on("finish", () => {
    const duration = (performance.now() - start).toFixed(1);
    const status = event.node.res.statusCode;
    console.log(
      `[${new Date().toISOString()}] ${method} ${path} -> ${status} (${duration}ms)`,
    );
  });
});
