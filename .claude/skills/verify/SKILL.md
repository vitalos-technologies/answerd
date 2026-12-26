---
name: verify
description: Prove that a change works by using it, not only by its unit tests. Use before you call any change done, commit it, mark a pull request ready or tell someone it's fixed; also when asked to check, try out, test end to end or take screenshots.
---

# Verify

Tests say the code does what you wrote. This says it does what was asked. Do it after the last edit, on the thing itself.

1. **Say what would prove it**, in one line, before you run anything. Take it from the request, not from your diff.
2. **Start what you changed.** Both apps run on mock data: no account, key or `.env` file. Leave
   `NEXT_PUBLIC_ANSWERD_API_URL` unset.

   ```bash
   # the prototype (app, business mode, dashboard, admin)
   pnpm install && pnpm build && pnpm start -p 3300        # http://localhost:3300/hub
   # the website
   cd marketing-site && pnpm install && pnpm build && pnpm start -p 3400
   ```

   Keep the server in the background and stop it when you are done. In a Claude session the first `next build` of a checkout
   can finish and still exit with 1 and a reminder from Next.js: run the same command again. Build again after each edit, or
   use `pnpm dev -p 3300` while you work.
3. **Use the part you changed:**

   | You changed | Do this |
   | --- | --- |
   | A screen | `BASE_URL=http://localhost:3300 pnpm screenshots C-09 W-13` (IDs in `COVERAGE.md`; it signs in as the right person), then open `docs/screens/C-09.png`. Those pictures are in git: keep the ones the change is meant to alter, `git checkout -- docs/screens/<ID>.png` for the rest |
   | An action or a journey | `BASE_URL=http://localhost:3300 pnpm exec playwright test j4` (the one of `tests/e2e/j*.spec.ts` that passes through it), and by hand from `/hub`: pick the person, do it, then look at the other side (customer, business, dashboard) |
   | Time: reminders, expiry, trials | `/hub`, **+2 hours** or **+1 day**, and look at what came due |
   | The AI desk | `/hub`, **Simulate**, the behaviour (D-01 to D-10), then the business's inbox as Sam. The three emergency variants show the safety line and no booking |
   | Ask Answerd | `pnpm screenshots Q-05` as above ("I can smell gas" gives the safety card and nothing else), then a question of your own at `/app/ask` |
   | Prices or plans | the same plan in three places: `/app/biz/billing`, the website's `/pricing` and its `/billing` |
   | A website page | the page at 390 and at 1280 wide, its `<title>` and canonical address, and an address that does not exist (404) |
   | The contact form | send it on your own machine: with no secret set it must say it can't send and show the email address. Never set the real secret |
   | The cookie banner or the chat | a fresh browser: nothing from another host loads before **Accept all** |
   | API mode | leave it to CI's `Prototype journeys against staging`; it uses a shared service and limited sign-in codes |
   | A workflow | a pull request that touches it runs it; read the job's log to the end, not its tick. `deploy.yml` only runs after a merge: read it line by line instead |

4. **Try to break it once:** the hub's Loading, Empty and Error states and **Go offline**; a very long business name; Jo
   (staff) or Dan (support) instead of Sam or Ife; a second click; a reload half-way.
5. **Compare with step 1.** Look at the picture or the output yourself. A clean exit isn't proof, and neither is a page you
   didn't open.
6. **If it's wrong,** fix it and start again at step 3.

Before you push: `pnpm lint` in the app you changed, and `pnpm coverage` if you added or renamed a screen.

Write in the pull request what you ran and what you saw, and name what you couldn't check here and who can. Never check on
the live site or with a live key.
