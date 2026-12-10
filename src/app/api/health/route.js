import { json, route } from "@/shared/server/route";

export const GET = route(() => json({ ok: true }));
