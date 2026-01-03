import { Hono } from "hono";

const app = new Hono<{ Bindings: Env }>();

app.get("/:shorten", async (c) => {
    const { shorten } = c.req.param();
    const url = await c.env.REDIRECT_RULES.get(shorten);
    console.log({ shorten, url });

    if (!url) {
        return c.text("404 Not Found", 404);
    }

    return Response.redirect(url, 301); // Permanent redirect
});

export default app;
