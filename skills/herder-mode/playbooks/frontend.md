# Review the rendered experience

- Identify the primary action, representative real content, design constraints and supported viewports. Preserve the app's typography, spacing and interaction patterns. A sketch communicates intent; only an explicit visual baseline warrants pixel matching.
- Render the actual route. Use the project's browser tooling or an available preview. Walk the main path using real controls. Inspect initial, loading, empty, failure and success states where applicable. Check keyboard focus, labels, text contrast and clipping with long content.
- Inspect desktop and narrow layouts when relevant. Check the console and failed requests. Compare captured renders with the reference. For a meaningful redesign, give a fresh reviewer the reference and screenshots without steering their verdict. Ask for concrete, visible defects, not a new design direction.
- Fix what matters, then re-render affected states at the same widths. Don't commit screenshots or expose private data unless requested. Without browser or visual access, report which checks are missing; markup and a passing build are not visual proof.
