import { notFound, redirect } from "next/navigation";
import { findCourse, lessonHref } from "@/modules/learn/data/courses";

// A course has no page of its own: it opens at its first topic.
export default async function CoursePage({ params }) {
  const { course } = await params;
  const found = findCourse(course);
  if (!found) notFound();

  redirect(lessonHref(found.id, found.lessons[0].id));
}
