# File tree

Folders and files to pick from, from the Figma kit (File tree page: FileTree [`2712:3063`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-3063), FileTree.Item [`2712:2866`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-2866), FileTree.Folder [`2712:2936`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-2936)). Built from [Collapsible](collapsible.md).

```bash
npx shadcn add kaungu/Wright/file-tree
```

```tsx
<FileTree value={path} onValueChange={setPath}>
  <FileTreeFolder name="components" defaultOpen>
    <FileTreeFile value="components/login-form.tsx" />
  </FileTreeFolder>
</FileTree>
```

| Figma | Code |
|---|---|
| Type file | `FileTreeFile`; its name is the last part of `value`, or set `name` |
| Type folder, folder open | `FileTreeFolder` with `open`, `defaultOpen`, `onOpenChange` |
| State selected | The file whose `value` matches the tree's `value` |
| Icon | `icon` on both |

Folders and files are buttons, so Tab goes through them one by one, as in shadcn's example. There are no arrow keys yet.
