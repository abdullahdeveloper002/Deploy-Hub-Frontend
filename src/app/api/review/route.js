// The quiz questions behind Practice. The browser knows which questions were
// missed ("html/lists:2"); this hands back the question text for those only.
import { COURSES } from "@/modules/learn/data/courses";
import { json } from "@/shared/server/respond";

const MAX_ITEMS = 100;
const ITEM = /^([a-z0-9-]{1,40})\/([a-z0-9-]{1,60}):(\d{1,2})$/;

export function GET(request) {
  const wanted = (new URL(request.url).searchParams.get("items") ?? "").split(",").slice(0, MAX_ITEMS);
  const items = [];

  for (const text of wanted) {
    const match = ITEM.exec(text);
    if (!match) continue;
    const [, courseId, lessonId, number] = match;
    const course = COURSES.find((item) => item.id === courseId);
    const lesson = course?.lessons.find((item) => item.id === lessonId);
    const q = lesson?.quiz?.[Number(number)];
    if (q) items.push({ id: text, lesson: lesson.title, course: course.name, href: `/dashboard/courses/${courseId}/${lessonId}`, q });
  }
  return json({ items });
}
