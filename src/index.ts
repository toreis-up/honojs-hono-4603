import { Hono } from 'hono'
import { upgradeWebSocket } from 'hono/cloudflare-workers';

const app = new Hono()

app.get(
  "/ws",
  upgradeWebSocket((c) => ({
    onMessage: async (ev, ws) => {
      ws.send("hi");
    },
  })),
);
export default app
