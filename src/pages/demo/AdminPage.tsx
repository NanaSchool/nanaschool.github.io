import { Seo } from "@/components/Seo";
import { Badge } from "@/components/ui/badge";
import { demoMeta } from "@/content/demo/meta";
import { library, roles } from "@/content/demo/admin";

export function AdminPage() {
  return (
    <>
      <Seo title={demoMeta.admin.title} description={demoMeta.admin.description} />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-warm uppercase">
          Admin mock
        </p>
        <h1 className="mt-3">Roles and library</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A sample allowlist. The only names here are the roles Parent,
          Student, and Admin.
        </p>
      </header>

      <section aria-labelledby="roles-heading" className="mt-10">
        <h2 id="roles-heading" className="text-2xl">
          Who can open what
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl bg-card ring-1 ring-foreground/10">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <caption className="sr-only">Sample role allowlist</caption>
            <thead className="border-b text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Role
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Person
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Can open
                </th>
              </tr>
            </thead>
            <tbody>
              {roles.map((row) => (
                <tr key={row.role} className="border-b last:border-0">
                  <th scope="row" className="px-4 py-3 font-medium">
                    {row.role}
                  </th>
                  <td className="px-4 py-3">{row.person}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {row.access}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="library-heading" className="mt-12">
        <h2 id="library-heading" className="text-2xl">
          Plans and printables
        </h2>
        <ul className="mt-4 divide-y divide-border rounded-xl bg-card ring-1 ring-foreground/10">
          {library.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div>
                <h3 className="text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.note}</p>
              </div>
              <Badge variant="secondary">{item.kind}</Badge>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
