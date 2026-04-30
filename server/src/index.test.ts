// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/index.test.ts
import request from "supertest";

import { app } from "./index";

describe("GET /health", () => {
  it("returns health payload", async () => {
    const response = await request(app).get("/health");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: { ok: true }, error: null, status: 200 });
  });
});
