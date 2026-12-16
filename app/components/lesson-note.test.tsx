import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import { LessonNote } from "./lesson-note";

function render(note: { body: string; updatedAt: string } | null) {
  const Stub = createRoutesStub([
    { path: "/", Component: () => <LessonNote note={note} /> },
  ]);
  return renderToString(<Stub />);
}

test("shows an empty editor with no edit time when there is no note", () => {
  const html = render(null);
  expect(html).toContain("Your Notes");
  expect(html).toContain("Private to you");
  expect(html).not.toContain("Last edited");
});

test("shows the saved body and when it was last edited", () => {
  const html = render({
    body: "remember generics",
    updatedAt: new Date().toISOString(),
  });
  expect(html).toContain("remember generics");
  expect(html).toContain("Last edited");
});
