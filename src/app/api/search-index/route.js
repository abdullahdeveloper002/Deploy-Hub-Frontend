// The search box's word list, made from every lesson when the app is built.
// The browser asks for it only when someone searches.
import { COURSES } from "@/modules/learn/data/courses";
import { buildIndex } from "@/modules/learn/lib/search";
import { json } from "@/shared/server/respond";

export const dynamic = "force-static";

export const GET = () => json(buildIndex(COURSES));
