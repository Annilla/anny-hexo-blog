## ADDED Requirements

### Requirement: Responsive home hero composition
The Nuxt home page SHALL render the Figma-approved Hero as one coordinated composition while adapting its content hierarchy for the available viewport, including viewports wider than the 1280 px design reference. The Hero background, overlay, decorative layer, independent handwritten name, profile, quote, and scroll affordance SHALL preserve their approved relationships without introducing horizontal overflow or obscuring interactive content.

#### Scenario: Display the desktop Hero
- **WHEN** the home page is displayed at the 1280 px desktop design reference
- **THEN** the backdrop, overlay, and decorations cover the Hero viewport
- **AND** the handwritten name is split into two rotated lines and renders above the other Hero content
- **AND** the profile spans the transition into the following white section while the quote remains entirely within the white region
- **AND** the scroll affordance points downward

#### Scenario: Display the Hero on a wide desktop viewport
- **WHEN** the home page is displayed at a 1920 px wide and 1080 px tall viewport
- **THEN** the backdrop, overlay, and decorations cover the full Hero viewport
- **AND** the handwritten name, Hero copy, CTA, profile, quote, and scroll affordance remain readable in one visually coherent composition without scaling beyond the approved 1280 px reference limits
- **AND** the profile retains its transition across the white section, the quote remains entirely in the white region, and the scroll affordance continues to point downward
- **AND** the page has no horizontal scrollbar

#### Scenario: Display the Hero on a narrow viewport
- **WHEN** the home page is displayed at a mobile viewport
- **THEN** the Header, handwritten name, Hero copy, CTA, profile, and quote reflow without horizontal scrolling
- **AND** the content remains readable and interactive without relying on the desktop overlap geometry
- **AND** the profile retains its visual connection to the white section

##### Example: 390 px mobile composition
- **GIVEN** the page viewport is 390 px wide and 844 px tall
- **WHEN** the home page finishes its initial render
- **THEN** the Header links and Hero actions remain operable
- **AND** the page has no horizontal scrollbar
- **AND** the handwritten name, copy, CTA, profile, and quote are all visible in document order

#### Scenario: Respect reduced motion preference
- **WHEN** the user has enabled `prefers-reduced-motion: reduce`
- **THEN** the Hero's fixed-background parallax, entrance motion, and hover translation SHALL NOT animate
- **AND** activating the Hero `My Work` anchor SHALL NOT produce an animated smooth scroll
- **AND** the content and navigation remain fully functional

### Requirement: Home portfolio CTA navigation
The home page SHALL distinguish navigation within the page from navigation to the complete portfolio page. The Hero `My Work` CTA SHALL scroll to the home page's `#portfolio` section without leaving the home route, and the Portfolio section CTA SHALL be labeled `View All Works` and navigate to `/projects/`.

#### Scenario: Scroll from Hero to Portfolio
- **WHEN** a user activates the Hero `My Work` CTA
- **THEN** the browser remains on the home route and updates the URL fragment to `#portfolio`
- **AND** the home page scrolls to the Portfolio section

##### Example: Hero CTA keeps the home route
- **GIVEN** the home page is at `/`
- **WHEN** the user activates `My Work` in the Hero
- **THEN** the resulting URL is `/#portfolio`
- **AND** the Portfolio heading is visible in the viewport

#### Scenario: Open the complete portfolio listing
- **WHEN** a user activates `View All Works` in the home page Portfolio section
- **THEN** the browser navigates to `/projects/`
- **AND** the action does not only scroll within the home page

### Requirement: Accessible brand navigation states
The global Header SHALL preserve link destinations and keyboard operation while representing active, pointer hover, and keyboard focus states with the Figma-approved green and pink Menu decoration. The Search destination SHALL be represented by the approved icon while retaining an accessible name.

#### Scenario: Use Menu interaction states
- **WHEN** a Header text link is active, hovered, or focused by keyboard
- **THEN** the green and pink Menu decoration is visible for that state
- **AND** the text link retains a perceivable focus indicator and its existing destination

##### Example: keyboard focus on Portfolio
- **GIVEN** the desktop Header is visible and Portfolio navigates to `/projects/`
- **WHEN** the user moves keyboard focus to the Portfolio link
- **THEN** the green and pink Menu decoration becomes visible
- **AND** the focus indicator remains perceivable
- **AND** activating the link navigates to `/projects/`

#### Scenario: Open the Search destination
- **WHEN** a user activates the Search icon with pointer or keyboard
- **THEN** navigation opens `/search/`
- **AND** the icon-only link exposes an accessible name describing Search

#### Scenario: Use the mobile navigation control
- **WHEN** a user opens or closes the Header menu on a mobile viewport
- **THEN** the control updates `aria-expanded` and exposes the same navigation destinations as the desktop Header
- **AND** route changes close the mobile menu

### Requirement: Local approved visual assets
The Hero and Header SHALL load all approved visual assets from local Nuxt static files. Temporary Figma asset URLs SHALL NOT be used at runtime or committed into source files.

#### Scenario: Build with Figma-derived assets
- **WHEN** the Nuxt site is generated after the Figma asset handoff
- **THEN** the Menu stripe, Search icon, Hero imagery, and decoration references resolve from `nuxt-site/public/images/brand/`
- **AND** static generation completes without contacting a Figma MCP asset URL
