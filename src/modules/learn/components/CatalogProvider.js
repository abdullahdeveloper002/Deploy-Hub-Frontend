"use client";

import { createContext, useContext, useMemo } from "react";
import { withLessons } from "@/modules/learn/data/catalog";

const Catalog = createContext(null);

// Hands the small course list, made on the server, to the dashboard. See
// data/catalog.js for what is in it.
export default function CatalogProvider({ courses, children }) {
  const value = useMemo(() => {
    const list = withLessons(courses);
    return { courses: list, lessonCount: list.reduce((total, course) => total + course.lessons.length, 0) };
  }, [courses]);

  return <Catalog value={value}>{children}</Catalog>;
}

export function useCatalog() {
  const catalog = useContext(Catalog);
  if (!catalog) throw new Error("useCatalog() needs a <CatalogProvider> above it.");
  return catalog;
}
