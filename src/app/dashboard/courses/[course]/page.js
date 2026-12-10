import { notFound } from "next/navigation";
import { requireUser } from "@/modules/auth/lib/auth.server";
import CourseView from "@/modules/learn/components/CourseView";
import { findCourse } from "@/modules/learn/data/courses";

export async function generateMetadata({ params }) {
  const { course } = await params;
  return { title: findCourse(course)?.name ?? "Course" };
}

export default async function CoursePage({ params }) {
  await requireUser();
  const { course } = await params;
  if (!findCourse(course)) notFound();

  return <CourseView courseId={course} />;
}
