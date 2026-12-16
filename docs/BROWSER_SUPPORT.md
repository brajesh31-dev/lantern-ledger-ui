# Browser and input support

The implementation uses browser-native custom elements and standard controls. This guide describes how to establish evidence; it does not promise a browser version floor, device coverage, or assistive-technology support that has not been checked.

## Contents

- [Requirements and claimed evidence](#requirements-and-claimed-evidence)
- [Review a browser and input combination](#review-a-browser-and-input-combination)

## Requirements and claimed evidence

Serve ES modules over HTTP locally or HTTPS in production. The host needs native custom element support and the platform features used by the actual detail implementation. A good first render is not evidence that the dialog, focus restoration, touch navigation, and reduced-motion mode work.

| Evidence | Report it as | Do not generalize to |
| --- | --- | --- |
| Automated Chromium desktop | Named runner, actual Chromium version, revision, exact route, and input tested | Other browser engines or all retail Chromium variants |
| Narrow browser context with touch emulation | Emulator, viewport, input, and checked outcomes | iOS, Android hardware, touch latency, or platform screen readers |
| Real device and browser | Exact device, system and browser version, and reproduction | Other builds or accessibility-service combinations |
| Named browser plus screen reader | Focus, spoken output, and the interaction actually checked | A general accessibility certification |

## Review a browser and input combination

Open the standalone demo from the staged output. Verify images and labels, then change categories, open a lantern and close it. Check keyboard focus at each boundary, screen zoom, no unexpected scrolling, and behavior with reduced motion. Test touch on actual hardware if making a hardware claim. For a report, include viewport, input method, zoom, reduced motion, expected focus, and where focus was found. Follow [Accessibility](ACCESSIBILITY.md) and [Testing](TESTING.md).
