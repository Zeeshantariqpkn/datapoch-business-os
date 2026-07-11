import type { BusinessResponse } from "../types/business";

export function saveProject(data: BusinessResponse) {
  const projects =
    JSON.parse(localStorage.getItem("projects") || "[]");

  projects.unshift({
    id: Date.now(),
    created: new Date().toISOString(),
    data,
  });

  localStorage.setItem(
    "projects",
    JSON.stringify(projects)
  );
}