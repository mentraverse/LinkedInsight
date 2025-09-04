# LinkedInsight 1.0.0 – Release Notes

Highlights:
- Safer manifest: only `storage` permission, icons configured, tighter CSP.
- More robust generation: throttle (≥1.2s) + retry on 429/5xx with exponential backoff.
- Cleaner UI text: remaining hardcoded strings moved into i18n (EN/TR).
- Stronger privacy and security: `rel="noopener noreferrer"` for external links.
- Better extraction: extra LinkedIn DOM selectors and improved text filtering.

Upgrade guide:
- Load the unpacked extension again or update from the Web Store when available.
- Re-enter your OpenAI key if Chrome cleared sync storage.

Known limitations:
- LinkedIn DOM can change; report any missed posts so selectors can be extended.
- Native Chrome i18n (`_locales/`) not yet used; planned for a next minor.
