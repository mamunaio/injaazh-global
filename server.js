async function startServer() {
  const [{ createServer }, { parse }, { default: next }] = await Promise.all([
    import("node:http"),
    import("node:url"),
    import("next"),
  ]);

  const dev = process.env.NODE_ENV !== "production";
  const app = next({ dev, dir: __dirname });
  const handle = app.getRequestHandler();
  const port = process.env.PORT || 3000;

  await app.prepare();

  const server = createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  });
  server.once("error", (error) => {
    console.error("Error starting server:", error);
    process.exitCode = 1;
  });
  server.listen(port, () => {
    console.log(`> Ready on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error("Error starting server:", error);
  process.exit(1);
});
