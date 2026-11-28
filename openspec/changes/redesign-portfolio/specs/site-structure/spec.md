# Spec Delta

## Purpose

Defines the pages of the portfolio, the sections they contain, how visitors move between them, and the profile facts they present.

## ADDED Requirements

### Requirement: Home page section order
The home page SHALL present, in order: Hero, About, Experience and Timeline, Stack, Selected Work, GitHub, Résumé, Photo Gallery, Contact, then a footer.

#### Scenario: Visitor scrolls the home page
- **WHEN** a visitor scrolls from top to bottom
- **THEN** the sections appear in the stated order, each with a visible number and heading, except the Hero and footer

### Requirement: Hero identifies a software engineer
The Hero SHALL show the owner's name, a software engineering role line, location (Sri Lanka) and a short introduction, without any loading screen before it.

#### Scenario: First visit
- **WHEN** a visitor opens the home page
- **THEN** the name and role are readable immediately, with no intro or progress animation blocking them

### Requirement: Hero portrait pixel reveal
The Hero SHALL show the owner's portrait. When first in view, a box SHALL be drawn in the middle of the Hero holding all the tiny pixels, the pixels SHALL then disperse at random across the Hero, and then gather to form the portrait, ending as the complete, sharp photograph with smooth edges.

#### Scenario: First visit
- **WHEN** a visitor opens the home page
- **THEN** a box of pixels opens, the pixels disperse, then gather into the full portrait, while the name and role stay readable

#### Scenario: Reduced motion or no animation support
- **WHEN** reduced motion is requested or the animation cannot run
- **THEN** the complete portrait is shown without animation

### Requirement: Hero portrait hover
After the reveal, pointing a mouse at the person in the portrait SHALL break it into floating pixels, and moving away SHALL re-form it.

#### Scenario: Hover and leave
- **WHEN** a visitor moves the mouse over the person and then away
- **THEN** the pixels float apart and then gather back into the photograph

#### Scenario: Reduced motion
- **WHEN** reduced motion is requested
- **THEN** hovering leaves the photograph unchanged

### Requirement: Hero motion
The Hero SHALL animate in the manner of the Shopify Editions Winter '26 opening, using lines and type only. On load the construction lines SHALL draw in sequence and the name SHALL assemble letter by letter. The layers SHALL shift at different depths with the pointer. While the visitor scrolls, the Hero SHALL stay pinned, zoom through its layers, fade the text and break the portrait into pixels before the next section.

#### Scenario: Scroll through the Hero
- **WHEN** a visitor scrolls down from the top and back up
- **THEN** the portrait breaks into pixels on the way down and re-forms on the way up

#### Scenario: Reduced motion or short screen
- **WHEN** reduced motion is requested
- **THEN** the Hero shows complete and still, is not pinned, and takes one screen of scrolling
- **AND** a screen shorter than the Hero is not pinned either

### Requirement: Hero backdrop and tear transition
The Hero SHALL have a backdrop of soft nebula light, stars and golden-ratio geometry, without paintings. Near the end of the pinned scroll a light SHALL flash in the middle of the screen and rip the Hero open from the centre, revealing the next section underneath. The torn edge SHALL crumble into grain with no outline line, a starry sky SHALL show inside the opening before it clears, and the remaining Hero SHALL lose its colour.

#### Scenario: Tear and return
- **WHEN** a visitor scrolls through the Hero and back
- **THEN** the light flashes, the screen tears open onto the next section, and closes again on the way back
- **AND** the next section can be clicked once revealed

#### Scenario: Reduced motion or no script
- **WHEN** reduced motion is requested or script does not run
- **THEN** there is no flash or tear and the next section follows the Hero normally

### Requirement: Hero layout
The Hero SHALL fill the screen, with the portrait (background removed) centred, the name in large italic serif across the bottom, and the introduction and a scroll link above the name. On wide screens the header SHALL show current role, location with local time, and navigation in labelled columns.

#### Scenario: Wide screen
- **WHEN** a visitor opens the home page on a desktop
- **THEN** the full name, introduction, portrait and header columns are visible without scrolling

#### Scenario: Narrow screen
- **WHEN** a visitor opens the home page on a phone
- **THEN** the name wraps to two lines and nothing overflows horizontally

### Requirement: Current profile facts
The site SHALL describe the owner as a student at the Informatics Institute of Technology (affiliated with the University of Westminster) and a Technical Marketing Engineer Intern at Panaceata US. It SHALL NOT present IMI Games as the current role.

#### Scenario: Reading About and Experience
- **WHEN** a visitor reads the About and Experience sections
- **THEN** the Panaceata US internship is shown as the current role

### Requirement: Section navigation
Navigation SHALL be available on every page and link to the home page sections, on both narrow and wide screens.

#### Scenario: Jump from a project page
- **WHEN** a visitor on a case-study page selects "Contact"
- **THEN** the home page opens at the Contact section

#### Scenario: Mobile menu
- **WHEN** a visitor on a narrow screen opens the menu and selects a section
- **THEN** the menu closes and the page moves to that section

### Requirement: No unfinished content
The published site SHALL NOT show placeholder or invented content. A section or entry without real content MUST be omitted, along with its navigation link.

#### Scenario: Content not yet supplied
- **WHEN** a section has no content
- **THEN** neither the section nor its navigation link is rendered
