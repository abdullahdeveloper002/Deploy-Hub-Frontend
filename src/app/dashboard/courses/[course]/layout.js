import { notFound } from "next/navigation";
import CourseShell from "@/modules/learn/components/CourseShell";
import { findCourse } from "@/modules/learn/data/courses";

export default async function CourseLayout({ children, params }) {
  const { course } = await params;
  if (!findCourse(course)) notFound();

  return <CourseShell courseId={course}>{children}</CourseShell>;
}
