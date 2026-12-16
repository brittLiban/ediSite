# Accessibility

Target WCAG 2.2 AA. Use one h1, a skip link, visible keyboard focus and labeled native controls. Keep the process steps in reading order. Illustrations are decorative. Form results use a focusable live status and field-linked errors. With JavaScript disabled the form posts directly and returns a JSON response.

Automated tests cover Chromium axe checks at 390px and 1440px plus browser keyboard and overflow checks. Before release, manually traverse the skip link, mobile menu, FAQ, checklist, form errors and completion by keyboard. Check at 200% zoom and 400% reflow, forced colors and reduced motion. Verify labels, focus and live announcements in NVDA with Firefox and VoiceOver with Safari. Check touch targets and text spacing on physical phones. Document issues with route, viewport and assistive technology. Automated results alone cannot establish conformance.
