// The two shapes the courses come in. No imports, so both sides can use it.

// `sections` keeps the topic headings; `lessons` is the same topics in one list.
export const withLessons = (courses) =>
  courses.map((course) => ({ ...course, lessons: course.sections.flatMap((section) => section.lessons) }));

// What the browser needs to draw menus and progress: names, topic titles and
// reading times. Never the lesson text, which is nearly all of the weight.
export const toCatalog = (courses) =>
  courses.map(({ id, name, tagline, sections }) => ({
    id,
    name,
    tagline,
    sections: sections.map(({ title, lessons }) => ({
      title,
      lessons: lessons.map((lesson) => ({ id: lesson.id, title: lesson.title, minutes: lesson.minutes })),
    })),
  }));
