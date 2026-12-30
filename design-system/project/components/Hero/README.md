Opens the home page with role, name, a typed introduction and a photo.

Two equal columns from 768px; the photo comes first on phones. Copied from `app/page.tsx`, where it is written inline and takes no props.

- The employer is shown as its own logo in its own colour, sized in `em` so it follows the text (1.15em high, on the baseline).
- Leave room for the typed text: it starts empty and grows to four lines, so the column shifts slightly while typing.
