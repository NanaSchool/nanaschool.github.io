import type { ReactNode } from "react";
import { Navigate, useLocation, useParams } from "react-router";
import { legacyUnitIds } from "@/content/demo/grade7";

/**
 * Old unit ids (u1..u5) redirect to the grade 7 id, keeping the sub-path
 * (/guides, /rubric). Any other id renders its children.
 */
export function LegacyUnitRedirect({ children }: { children: ReactNode }) {
  const { id } = useParams();
  const { pathname } = useLocation();
  const target = id ? legacyUnitIds[id] : undefined;
  if (id && target) {
    return (
      <Navigate
        replace
        to={pathname.replace(`/mentor/units/${id}`, `/mentor/units/${target}`)}
      />
    );
  }
  return children;
}
