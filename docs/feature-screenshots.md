# Feature screenshots

Use genuine product screenshots beside the step they explain. Keep the written instructions complete without the image.

- Keep the mouse pointer and automation cursor outside the capture. Saved images must contain no cursor, click halo, inspection overlay, accidental hover tooltip, or text caret.
- Capture the relevant panel or form cleanly. Exclude browser chrome, developer tools, unrelated account details, credentials, and customer contact information.
- Prefer Chrome's **Capture screenshot** or **Capture node screenshot** commands for cursor-free captures. Inspect the saved PNG before adding it; the automation preview can show a cursor even when the downloaded PNG does not.
- Preserve real product behavior and content. Do not reconstruct the interface or change published templates, send notifications, or change service subscriptions just to obtain an image.
- Follow the existing apparent text scale, with approximately 2× source resolution. Match the nearby feature examples instead of stretching every crop to the same width.

| Screenshot content | Existing maximum display width |
| --- | --- |
| Forms and side sheets | 600 px |
| Wide panels and lists | 736 px |
| Full template editor | 794.88 px |
| Narrow variable or field panel | 440.64 px |
| Navigation crop | 236 px |

Use the shared `<Image>` component with the actual PNG `width` and `height`, responsive `sizes`, a centered bounded `figureClassName`, and descriptive alt text. Store images under `public/images/<feature>/` with descriptive lowercase, hyphenated names. Reuse an image only when it explains the same product state.

Before finishing, verify that every image path resolves, intrinsic dimensions match the file, and the page remains readable on desktop and mobile. Remove unused trial captures from the repository.
