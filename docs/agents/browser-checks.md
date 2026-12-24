# Browser integration checks

Read this when a ticket affects browser behavior, a real SDK/API contract, script loading, async lifecycle, storage, routing or outbound requests. Use the ticket's agreed testing decisions and public interfaces. Prefer the installed Playwright MCP; do not introduce a new test framework without approval.

## Short, reproducible scenarios

- Developer: before first review, execute the smallest automated browser smoke check for each risky integration assumption. A stub is useful for deterministic failure paths but does not prove a real SDK contract. Use an official SDK or the agreed safe contract test, and verify an observable effect.
- QA: independently run the applicable scenario against the correct current app and extend it to acceptance behavior and affected regressions. Reuse steps, browser script and a matching test build if available; independently verify the result. Combine related assertions in one browser run, isolating scenarios whose state differs.
- Record the ticket/revision, relevant files/config, build or local server URL, browser/profile, scenario steps, test fixture/config and expected vs observed outcomes. Use concise evidence such as request counts, console errors and screenshots only where helpful. Redact secrets and personal information.
- Run against a local or isolated test environment; never send test events to production statistics or mutate production accounts. For an external SDK, block real outgoing data before page load and permit only the necessary approved script retrieval or locally supplied artifact. If isolation cannot be guaranteed, stop and report BLOCKED. Do not install tools, change environment or publish test settings without approval.

## Yandex Metrica consent smoke recipe

For changes to analytics loading, queue, consent, route filters or counter lifecycle, use the relevant `Testing Decisions` in `.scratch/privacy-cookie-consent/spec.md` as the source of expected behavior. Test in an isolated browser context with a test ID and non-local test host when required by the app's environmental gate; record exact config and revision. Do not use the production counter ID.

1. Intercept or block every analytics data request before visiting the page, allowing only the required official SDK asset where safe. Observe actual attempted requests; fulfill them locally or abort them before transmission. Do not rely only on a fake `window.ym` or its queue.
2. Open a relevant route in a clean context. Assert the expected absence of SDK/network activity before consent and after decline; assert choice and UI behavior separately. Use separate clean contexts for accept vs decline.
3. Accept and verify the actual official SDK contract with a test ID: exactly the expected current allowed pageview, not earlier queued events. If routing or lifecycle is affected, delay SDK load and change routes to exercise stale handler protection; verify stop/restart and goals only where required by the ticket/spec.
4. Simulate blocked/failed SDK load where applicable. Verify the app remains navigable and consent behavior is correct. Capture request evidence and check console, and close only the browser context you created.

On a corrective change, rerun the dependent steps and regressions only, unless the affected SDK contract or shared state invalidates broader evidence. QA must run independent observations for all affected criteria; a Developer smoke-test pass is not approval of the user-facing behavior.
