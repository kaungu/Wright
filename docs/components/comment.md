# Comment

Wright's Comments set, from the Figma kit (Comments page in the Alpha file: `Comment` `349:58`, `Comment input` `349:124`, `Comment menu` `349:62`, `Comment list` `349:224`). Wright-only, built from Avatar, Fancy button, Dropdown menu and Input Group.

```bash
npx shadcn add kaungu/Wright/comment
```

```tsx
<CommentInput onPost={(text) => addComment(text)} />

<CommentList>
  <CommentListToolbar>{/* sort menu, filters */}</CommentListToolbar>
  <CommentListItems>
    <Comment>
      <CommentAvatar>
        <Avatar size="xs"><AvatarFallback>QM</AvatarFallback></Avatar>
      </CommentAvatar>
      <CommentBody>
        <CommentHeader>
          <CommentMeta>
            <CommentAuthor>quietmoon</CommentAuthor>
            <Badge size="xs">Author</Badge>
            <CommentTime dateTime="2026-12-09T02:00">5h ago</CommentTime>
          </CommentMeta>
          <CommentMenu onShare={share} onReport={report} />
        </CommentHeader>
        <CommentContent><p>Which feed settles this market?</p></CommentContent>
        <CommentActions>
          <CommentLike liked={liked} count={likes} onClick={toggleLike} />
          <CommentReply onClick={reply} />
        </CommentActions>
      </CommentBody>
    </Comment>
  </CommentListItems>
</CommentList>
```

| Figma | Code |
|---|---|
| Comment: Avatar (xs, 28) 12 from the body | `CommentAvatar` with an `Avatar size="xs"` |
| Name 3. Label/Small · Time 4. Paragraph/X Small in content-secondary, 8 apart | `CommentAuthor`, `CommentTime` in `CommentMeta` |
| Show position (a Badge subtle X Small) | any `Badge` inside `CommentMeta` |
| More: ghost Button X Small square, 12px ellipsis | `CommentMenu` (its trigger) |
| Text 4. Paragraph/Small | `CommentContent` |
| Like and Reply, 16 apart; 16px icons 8 from their labels in content-secondary | `CommentActions` with `CommentLike` and `CommentReply` |
| Liked true: filled heart, count in content-negative | `CommentLike liked` (`aria-pressed`) |
| Comment menu: Share and Report, aligned to the end | `CommentMenu`, or pass your own `DropdownMenuItem`s as children |
| Comment input: 48 tall, radius-xl, 4. Paragraph/Medium, 16 in from the left | `CommentInput` (an Input Group) |
| Show sticker · Post disabled until there is text | `sticker` (default on), `onSticker`, `onPost`; `value` / `defaultValue` / `onValueChange` |
| Comment list: toolbar 12 apart, 8 above the comments, comments 16 apart | `CommentList`, `CommentListToolbar`, `CommentListItems` |

Checked against Figma: 0 mismatches. Two things follow Wright's other components rather than the Figma frame: the input's focus state adds the 3px border-focus-ring like every Input Group (Figma shows only the border-focus border), and Like and Reply darken to content-primary on hover (Figma has no hover state). The like count is Label/Small and the Reply label Label/X Small, as drawn.

The Figma descriptions mention shadcn's Item; Wright has no Item design, so the parts are plain elements with the same spacing.
