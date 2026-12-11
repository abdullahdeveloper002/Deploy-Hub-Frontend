import { Container } from "@/shared/components/ui/layout";

// A course: the open topic. The list of topics is in the main sidebar, under
// the course (on narrow screens, in the menu that opens from the header).
export default function CourseShell({ children }) {
  return (
    <Container className="py-6">
      {/* One reading column, centred on very wide screens. */}
      <div className="mx-auto w-full min-w-0 max-w-5xl">{children}</div>
    </Container>
  );
}
