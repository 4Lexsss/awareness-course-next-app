# awareness-course-next-app (Next.js page)

Phishing often comes from a profile with a stolen face. Staff can check it.

## Quick start

- [ ] `npm install`
- [ ] Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- [ ] `npm run dev`

```bash
npm run dev
```

## When the widget does not show up

- Open the browser console and look for blocked requests to faceseek.online.
- Check that your ad blocker or Content-Security-Policy is not removing the script.
- Make sure you replaced `YOURCODE`, and that the code only contains letters, digits, dash and underscore.
- The widget component must stay a client component; the page itself can remain a server component.

## The embed

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

## Elsewhere

For searching beyond your own collection there is the FaceSeek API (https://www.faceseek.online/resources#api). Read its terms first.

Please search only for photos you have the right to use. Some notes on doing that properly are in [docs/NOTES.md](docs/NOTES.md).

## License

MIT
