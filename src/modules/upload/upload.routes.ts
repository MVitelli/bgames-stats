import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import { uploadService } from "./upload.service.js";

const generateUrlSchema = z.object({
  filename: z.string().min(1),
  contentType: z.string().optional(),
});

const uploadSchema = z.object({
  key: z.string().min(1),
});

export const uploadRoutes = new Hono()
  .post("/presigned-url", zValidator("json", generateUrlSchema), async (c) => {
    const { filename } = c.req.valid("json");
    const key = `uploads/${Date.now()}-${filename}`;

    const url = await uploadService.getPresignedUploadUrl(key);

    return c.json({ url, key });
  })

  .post("/signed-url", zValidator("json", uploadSchema), async (c) => {
    const { key } = c.req.valid("json");

    const url = await uploadService.getSignedUrl(key);

    return c.json({ url });
  })

  .post("/", async (c) => {
    const body = await c.req.parseBody();
    const file = body.file;

    if (!file || !(file instanceof File)) {
      return c.json({ error: "No file provided" }, 400);
    }

    const buffer = await file.arrayBuffer();
    const key = `uploads/${Date.now()}-${file.name}`;

    await uploadService.upload(key, new Uint8Array(buffer));

    return c.json({ key, filename: file.name }, 201);
  });
