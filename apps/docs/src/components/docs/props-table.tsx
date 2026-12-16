export type PropRow = { prop: string; type: string; default?: string; description: string }

/** Props, their types and defaults, like AlignUI's API reference. */
export function PropsTable({ rows, intro }: { rows: PropRow[]; intro?: React.ReactNode }) {
  return (
    <>
      {intro && <p className="my-4 text-paragraph-md text-muted-foreground">{intro}</p>}
      <div className="my-6 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[36rem] text-left">
          <thead className="bg-background-secondary">
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-label-sm">Prop</th>
              <th className="px-4 py-3 text-label-sm">Type</th>
              <th className="px-4 py-3 text-label-sm">Default</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.prop} className="border-b border-border align-top last:border-b-0">
                <td className="px-4 py-3">
                  <code className="font-mono text-paragraph-xs text-content-brand">{row.prop}</code>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {row.type.split(" | ").map((t) => (
                      <code key={t} className="rounded-md border border-border bg-background-secondary px-1.5 py-0.5 font-mono text-paragraph-xs">
                        {t}
                      </code>
                    ))}
                  </div>
                  <p className="mt-2 text-paragraph-sm text-muted-foreground">{row.description}</p>
                </td>
                <td className="px-4 py-3">
                  {row.default ? (
                    <code className="rounded-md border border-border bg-background-secondary px-1.5 py-0.5 font-mono text-paragraph-xs">
                      {row.default}
                    </code>
                  ) : (
                    <span className="text-muted-foreground">–</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
