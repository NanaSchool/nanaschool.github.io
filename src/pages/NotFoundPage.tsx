import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <p className="lede">That address does not exist on this site.</p>
      <p>
        <Link to="/">Back to home</Link>
      </p>
    </>
  );
}
