# Spec Delta

## Purpose

Defines the shared visual language of the portfolio so that every page reads as one professional, editorial design.

## ADDED Requirements

### Requirement: Lab page
A page at `lab.yevanda.com` (`/lab-yevanda` while developing), linked from the footer, SHALL show the site's effects and its 3D keyboard and camera for visitors to try.

#### Scenario: Visiting the lab
- **WHEN** a visitor follows the footer link
- **THEN** they see each effect with a short explanation, and can return to the portfolio

### Requirement: Pixel box loader
While the home page loads it SHALL show a box full of pixels. Once loaded, the pixels SHALL disperse and form the portrait. Phones SHALL do so as soon as the photograph has arrived. Scrolling SHALL never be locked.

#### Scenario: Opening further down
- **WHEN** a visitor arrives further down the page, or prefers reduced motion
- **THEN** the loader does not stay over the page

### Requirement: Light effects on phones
On phones and touch devices the site SHALL show its words without waiting for the opening animation, and SHALL use cheaper effects: fewer portrait pixels with no scroll dispersal, no ambient animation, floating stars or blur, a lighter tear, and a 3D keyboard at full quality that is redrawn only while scrolling.

#### Scenario: Desktop
- **WHEN** a visitor uses a wide screen with a mouse
- **THEN** the full effects remain

### Requirement: Phone layout
The site SHALL fit phone screens from 320 pixels wide, upright or on their side, without sideways scrolling or clipped text, and SHALL give links and buttons touch-sized targets on touch screens.

#### Scenario: Short screen
- **WHEN** the screen is too short for the desktop Hero
- **THEN** the portrait, introduction and full name are all visible within it

### Requirement: Product-style project showcase
Featured projects SHALL be presented as Shopify Editions presents products: a heading with a swash initial, a short serif description, small buttons, and a large offset screenshot with tag cards drifting at their own depths. A dark scene before them SHALL show a 3D mechanical keyboard that comes apart as the visitor scrolls, after which its keycaps spell each featured project name in turn.

#### Scenario: Reduced motion
- **WHEN** a visitor requests reduced motion
- **THEN** the keyboard is shown assembled, the scene does not pin and nothing drifts

#### Scenario: No script or no WebGL
- **WHEN** the 3D scene cannot be drawn
- **THEN** it is left out and every project remains available

### Requirement: Smooth scrolling
The site SHALL ease wheel and in-page link scrolling using Lenis. Touch scrolling SHALL stay native.

#### Scenario: Reduced motion
- **WHEN** a visitor requests reduced motion
- **THEN** scrolling is native and in-page links jump immediately

### Requirement: Editorial transitions
The site SHALL move between chapters in the manner of Shopify Editions: large titles whose letters rise from a mask and travel faster than the page, content blocks and list items that lift into view, swash initials on item headings, alternating cream chapters with torn paper edges, and a numbered chapter index on wide screens.

#### Scenario: Reduced motion or no script
- **WHEN** a visitor requests reduced motion or has no script
- **THEN** every title and block is visible in its final position

### Requirement: Interactive browsing
The site SHALL respond to the visitor in the manner of damiandc.com: a four-point sparkle cursor with a trailing sparkle for mouse users, a scroll progress line, the current section marked in the navigation, About words that light up on scroll, the stack in a terminal window that types its command, and a timeline whose line fills as it is read.

#### Scenario: Touch, reduced motion or no script
- **WHEN** a visitor uses touch, requests reduced motion or has no script
- **THEN** all text and links are fully visible, the system cursor remains and projects are readable in order


### Requirement: Floating stars
Every page SHALL show a few small stars that float with mouse movement. They SHALL NOT block clicks, and SHALL stay still under reduced motion.

#### Scenario: Mouse movement
- **WHEN** a visitor moves the mouse
- **THEN** the stars drift at different depths and links beneath them remain clickable

### Requirement: Dark editorial style
Every page SHALL use a black background, off-white text, thin low-contrast geometric construction lines as decoration, and sans-serif headings with italic serif accents.

#### Scenario: Any page
- **WHEN** a visitor views any page
- **THEN** it uses this style, with no purple or pink palette, game imagery or marquee banners

### Requirement: Decoration never obstructs
Construction lines SHALL NOT reduce text legibility, block pointer input or be announced by screen readers.

#### Scenario: Link over a line
- **WHEN** a link sits above decorative lines
- **THEN** it stays clickable and readable

### Requirement: Restrained scroll motion
Content and construction lines SHALL animate subtly as they enter view, without taking over native scrolling.

#### Scenario: Reduced motion
- **WHEN** the visitor's system requests reduced motion
- **THEN** all content is shown without movement

### Requirement: Responsive layout
Every page SHALL be usable from 360 px to 1920 px wide.

#### Scenario: Narrow screen
- **WHEN** a page is viewed at 360 px wide
- **THEN** there is no horizontal scrolling and no overlapping text

### Requirement: Accessibility
Pages SHALL meet WCAG 2.1 AA text contrast, be fully keyboard operable with visible focus, and give images meaningful alternative text.

#### Scenario: Keyboard only
- **WHEN** a visitor tabs through a page
- **THEN** every link and control is reachable and shows focus
