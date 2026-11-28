export const demoStorageKeys = {
  planner: "nanaschool-demo-planner",
  tinker: "nanaschool-demo-tinker",
  feedback: "nanaschool-demo-feedback",
  // "-v2": roles from the ACL and subject names as plan areas.
  admin: "nanaschool-demo-admin-v2",
  // "-g7" marks the grade 7 ids. Older saved state used the u1..u5 ids.
  course: "nanaschool-v1-course-g7",
} as const;

/** Keys from before the grade 7 ids. Never read; cleared on reset. */
const retiredKeys = ["nanaschool-v1-course", "nanaschool-demo-admin"];

export function resetDemoData() {
  for (const key of [...Object.values(demoStorageKeys), ...retiredKeys]) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Storage can be blocked. The reload still drops in-memory edits.
    }
  }
  window.location.reload();
}
