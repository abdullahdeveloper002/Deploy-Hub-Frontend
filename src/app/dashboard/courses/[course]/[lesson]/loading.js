import { LessonSkeleton } from "@/modules/learn/components/Skeletons";

// Moving between topics: the topic list stays, only the lesson loads.
export default function LessonLoading() {
  return <LessonSkeleton />;
}
