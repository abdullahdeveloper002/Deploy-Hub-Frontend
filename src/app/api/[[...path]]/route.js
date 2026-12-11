// Anything else under /api answers with a JSON 404.
import { json } from "@/shared/server/respond";

const notFound = () => json({ error: { message: "Not found" } }, 404);

export { notFound as GET, notFound as POST, notFound as PUT, notFound as PATCH, notFound as DELETE };
