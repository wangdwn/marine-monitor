import type { Context as HonoContext } from "hono";
import type { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";
import { getCookie } from "hono/cookie";

const COOKIE_NAME = "marine_session";
const ADMIN_USER = { id: 1, unionId: "admin", name: "管理员", email: "admin@marine.cn", role: "admin" };

export async function createContext(_opts: FetchCreateContextFnOptions, c: HonoContext) {
  const session = getCookie(c, COOKIE_NAME);
  return {
    c,
    user: session ? ADMIN_USER : null,
    session,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
