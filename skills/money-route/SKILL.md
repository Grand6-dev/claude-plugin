---
name: money-route
description: Plan how to earn money in GTA 6 in the time the user has. Use for money routes, robbery plans and "what should I do next to get cash".
---

Ask only for what is missing and matters: the time, the story chapter and solo or with friends. Without an answer assume 60 minutes, solo and no spoilers.

1. Call `list_entries` of the grand6 MCP server with the kind `robbery`. Each entry has what it pays, what you need, the chapter and the steps. Read one with `get_entry` when you need more.
2. Drop what the user cannot do yet: a later chapter, friends they do not have, things they cannot afford.
3. Order the rest by pay and effort. When a step needs a shop, find it with `places_near`, so that the route goes from one stop to the next.
4. Show the route as a numbered list: what to do, what to bring, what it pays. End with a link from `map_link`.

Give pay as the ranges of the entries. Do not add up a total as if it were certain, and do not invent durations: the data has none.
