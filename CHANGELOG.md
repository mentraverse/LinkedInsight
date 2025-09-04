# Changelog

## 1.0.0 – 2025-09-04

- Manifest cleanup: drop unused permissions, add icons and default action icon.
- CSP tightened for extension pages; sandbox policy removed.
- OpenAI calls: add simple throttle (≥1.2s) and exponential backoff with jitter on 429/5xx.
- i18n: move remaining hardcoded messages (settings load fail, insert fallbacks, empty response) to translations (EN/TR).
- Security: add `rel="noopener noreferrer"` to all external links.
- LinkedIn extraction: add extra DOM selectors and improved blacklist keywords.

Notes:
- This is the first store-ready release. Tested on recent LinkedIn UI variants; selectors include fallbacks.
- Future: migrate to Chrome `_locales/` for native i18n, add optional rate/budget controls.

