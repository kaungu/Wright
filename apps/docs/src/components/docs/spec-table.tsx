/** A table whose first column is a live example: types, variants and sizes with what each is for. */
export function SpecTable({
  head = ["Example", "Name", "Use for"],
  children,
}: {
  head?: [string, string, string]
  children: React.ReactNode
}) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[36rem] text-left">
        <thead className="bg-background-secondary">
          <tr className="border-b border-border">
            {head.map((h) => (
              <th key={h} className="px-4 py-3 text-label-sm">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

export function SpecRow({ example, name, children }: { example: React.ReactNode; name: string; children: React.ReactNode }) {
  return (
    <tr className="border-b border-border align-middle last:border-b-0">
      <td className="w-56 px-4 py-4">
        <div className="flex items-center">{example}</div>
      </td>
      <td className="w-36 px-4 py-4 text-label-sm whitespace-nowrap">{name}</td>
      <td className="px-4 py-4 text-paragraph-sm text-muted-foreground [&_p]:m-0 [&_p]:text-paragraph-sm">{children}</td>
    </tr>
  )
}
