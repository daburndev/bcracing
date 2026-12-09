# Separate 3D experience — navigation and return journey

Prepared 16 November 2026. Status: proposed integration plan; no application or hosting changes made.

## What was inspected

- The landing site's shared navigation in `src/content/site.ts`, `DesktopNav.tsx`, `MobileMenu.tsx`, and `Footer.tsx`.
- Its root layout, metadata URL configuration and Next.js hosting configuration.
- There is currently no 3D route, external-viewer URL, iframe, return-link contract or external-app routing configured in this project.
- The other local B.C Racing project at `/Users/oil/Desktop/B.C Racing/bcracingweb` contains a photo-based livery map and no identified 3D runtime in the inspected files. It has not been established as the other team's 3D application.
- The actual 3D application's URL/repository, hosting headers, features and edit access are still needed before selecting and testing the final implementation.

## The problem

An external link navigates away from the landing site. Its header is no longer part of the displayed document. The return journey needs to be owned either by the 3D application itself or by an enclosing page that remains on the landing site.

Browser Back is a useful secondary route, but it is not a dependable product-level exit: visitors can arrive directly at the 3D URL, and the viewer may add its own history entries. A subdomain or rewrite by itself does not add a visible return control.

## Recommended starting point: independent applications with a small return bar

Use this when the other team can make a small change to their application. Keep both repositories, dependencies and deployment pipelines separate.

```mermaid
flowchart LR
  A[Website: 3D Experience link] --> B[Separately deployed 3D app]
  B --> C[Persistent Back to B.C Racing link]
  C --> D[Website homepage]
```

### User experience

1. Add **3D Experience** to the desktop and mobile navigation.
2. Open the viewer in the same tab. Use the same B.C logo, dark neutral background and white return control in the viewer's navigation bar.
3. Reserve a slim strip above the canvas for **Back to B.C Racing**. It must remain available while loading, after an error, during ordinary interaction and for direct arrivals.
4. Use an ordinary link to the real canonical homepage. The destination is configured in the 3D app; do not rely on `history.back()`, `document.referrer` or `window.opener`.
5. Treat fullscreen as a designed state: keep the exit control within the fullscreen surface where possible, or provide a clear way to exit fullscreen and reveal the return bar. Verify on the actual viewer and target mobile browsers.

The bar should be laid out outside the canvas, so it does not collide with rotate/zoom controls or capture drag gestures. On phones, prioritize a readable return link and the brand over a full desktop navigation menu. Respect safe areas and provide at least 44px effective touch targets.

### Small integration contract

- Website owns the main site URL and viewer entry URL.
- 3D team owns the viewer and its persistent return bar.
- Keep the website origin as explicit viewer configuration, with environment-specific preview/production values.
- A fixed homepage return solves the initial requirement. Optionally add a known return key, such as `from=racing`, mapped to approved website routes when entry from multiple contexts matters.
- If using a return parameter, validate it against approved website destinations; do not redirect to an arbitrary supplied URL. Direct visits and invalid values fall back to the homepage.
- Render the return link independently of successful model loading. A broken model must not strand the visitor.
- Keep 3D dependencies and model downloads out of the marketing site's homepage bundle.

A branded subdomain can improve continuity, but an existing viewer hostname also works. Domain setup is optional for the return-link fix and requires the actual deployment details.

## Alternative: a website-owned experience page containing an iframe

Use this when keeping the landing site's navigation visible is a priority and the viewer supports embedding. The website serves `/experience`; the independently deployed 3D application runs inside its iframe. The outer page owns the return control.

### Before choosing it

- Inspect the viewer's actual response headers and test the real application. Its `Content-Security-Policy: frame-ancestors` must permit the website origin, and any `X-Frame-Options` policy must be compatible. The landing site's own framing policy must also allow the viewer. These are framing policies, not an issue solved by enabling CORS. See [MDN frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors).
- Test model loading, touch rotation, zoom, keyboard focus, fullscreen and any actual upload/export or authentication functions. Choose iframe permissions to support verified features. See [MDN iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe).
- This site's current root layout always renders its header and footer. Decide the experience layout explicitly: reserve useful viewport space, keep a visible exit, and avoid hidden-but-focusable footer controls or two stacked navigation bars.

### If both teams can cooperate

Add an embed mode that removes duplicate child navigation while keeping a native return bar for standalone visits. A small, versioned message contract can communicate `READY`, `ERROR`, and `REQUEST_EXIT`. The parent retains the actual navigation decision. Verify exact origins, source window and message shape, and send to a specific target origin. See [MDN postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage).

Do not claim the model is ready merely because the iframe emitted `load`; that does not establish successful 3D rendering. Without a readiness contract, provide honest loading guidance and a direct-open fallback without promising precise cross-origin error detection.

## Other approaches

| Approach | What it solves | Limitation / recommendation |
|---|---|---|
| Separate viewer + persistent return bar | Reliable explicit return with independent deployments | Recommended first when the other team can edit the viewer. |
| Website `/experience` + iframe | Keeps website-owned navigation around the viewer | Good after actual embedding, feature and mobile tests pass. |
| Same domain, different application routes | One public URL structure with independent deployments | More routing/asset configuration; still needs navigation in each application. |
| Open external viewer in a new tab | Preserves the original website tab | Label it clearly; fallback when the viewer cannot be changed or embedded. |

Next.js supports separate applications under one domain using Multi-Zones. Cross-zone navigation is a full document navigation, and the documented linking pattern uses ordinary anchors. Rewrites do not automatically wrap another app in this project's root layout. See [Next.js Multi-Zones](https://nextjs.org/docs/app/guides/multi-zones). Use this only if one-domain routing is an actual requirement, rather than as the first response to a missing return link.

If the viewer cannot be edited and refuses embedding, the landing site cannot add controls to the external page after navigation. Preserve the website in a clearly labelled new tab while coordinating a proper return path with the other team.

## Implementation sequence

1. **Confirm the actual application.** Obtain its live URL, source/stack, hosting access, owner and any unusual browser requirements. Inspect the rendered desktop/mobile UI and response headers.
2. **Choose the smallest integration.** Default to the native return bar; choose a wrapper only after embedding tests pass. Set real preview and production URLs.
3. **Update navigation here.** Extend the content-driven nav with the experience entry. Check spacing at the current 1280px desktop breakpoint; five labels already use wide Syncopate type and 48px gaps. Test the mobile menu and footer intentionally.
4. **Implement the other side of the journey.** The other team adds its return bar or embed support. Keep a default homepage exit on direct visits. Match the relevant brand tokens without combining applications.
5. **Validate end to end.** Start from the homepage and Racing Programme; launch the viewer; operate it; return explicitly. Repeat with direct links, refresh, browser Back/Forward, model failure, fullscreen, slow loading and narrow mobile viewports. Verify any actual editing/export features survive the integration.
6. **Release the return path before the entry link.** Confirm the viewer-side exit works, then expose the website navigation entry. Preview-test both deployments. Keep the direct-open fallback ready if embedding is selected.

## Definition of success

- Both codebases and deployment pipelines remain independent.
- A visitor can always find a visible, labelled route back to the website, including on first arrival and after viewer failures.
- The return control does not obstruct 3D interaction or depend on browser-history assumptions.
- Mobile users can enter, interact and leave without managing hidden tabs or sideways website navigation.
- The actual feature set is tested; embedding and fullscreen support are verified rather than assumed.
- The website homepage does not download the 3D application merely to display a navigation link.

## Inputs still needed

The actual viewer URL or repository, whether the other team can make the small navigation change, the intended production website domain, and whether return should always mean Homepage or sometimes the originating website page. These determine the implementation details; they do not require a codebase merge.
