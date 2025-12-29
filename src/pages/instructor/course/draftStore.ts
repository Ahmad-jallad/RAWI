// src/pages/instructor/course/draftStore.ts
export function upsertDraft<T extends { id: string }>(draft: T) {
  const listRaw = localStorage.getItem("course_drafts");
  const list: T[] = listRaw ? JSON.parse(listRaw) : [];
  const idx = list.findIndex((d) => d.id === draft.id);
  if (idx >= 0) list[idx] = draft;
  else list.unshift(draft);
  localStorage.setItem("course_drafts", JSON.stringify(list));
}
