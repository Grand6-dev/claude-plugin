---
name: grand6-api
description: Write code that uses the Grand6 API for GTA 6 data, such as a website, bot, overlay or script with safe codes, vehicles, weapons, places or news.
---

Read the current docs before writing code, they are short plain text:

- https://developers.grand6.dev/llms.txt lists every page
- https://api.grand6.dev/v1/openapi.json describes every endpoint and field

Rules that save the user trouble:

- Base address `https://api.grand6.dev`. Without a key there are 60 requests an hour per IP address. Keep answers in a cache, at least for an hour.
- A key goes into the header `X-API-Key` and stays on a server. Never put it into a web page.
- Lists come in pages: follow `meta.next_cursor`, up to `limit=100` per page.
- After a 429 wait for the seconds in `Retry-After`.
- Positions are game metres, x to the east and y to the north, not longitude and latitude.
- Show "Data by Grand6" with a link to https://grand6.dev where people see the data.
- Put text from the API into pages as text, never as HTML.

Ready clients: TypeScript https://github.com/Grand6-dev/grand6-js, Python https://github.com/Grand6-dev/grand6-python.
