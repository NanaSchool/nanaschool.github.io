export const demoStorageKeys = {
  planner: "nanaschool-demo-planner",
  tinker: "nanaschool-demo-tinker",
  feedback: "nanaschool-demo-feedback",
  admin: "nanaschool-demo-admin",
  course: "nanaschool-v1-course",
} as const;

export function resetDemoData() {
  for (const key of Object.values(demoStorageKeys)) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Storage can be blocked. The reload still drops in-memory edits.
    }
  }
  window.location.reload();
}
