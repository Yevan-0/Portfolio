# Spec Delta

## Purpose

Presents the owner's projects as evidence of engineering ability, from a summary list down to a detailed case study.

## ADDED Requirements

### Requirement: Selected Work list
The home page SHALL list each featured project with number, image, title, technology tags and a one-line summary. Each item SHALL link to its case study. All details MUST be visible without hovering.

#### Scenario: Touch device
- **WHEN** a visitor views Selected Work on a touch screen
- **THEN** every project's details are visible and tapping it opens its case study

#### Scenario: Images load
- **WHEN** the list is rendered
- **THEN** every project that has an image displays it

#### Scenario: Project without image
- **WHEN** a project has no image
- **THEN** a line-art placeholder is shown in its place, in the list and on its case study

### Requirement: Featured selection and order
Which projects are featured or archived, and their order, SHALL be set by the project content file.

#### Scenario: Promoting a project
- **WHEN** the owner moves an archive entry to the featured list with the required case-study fields
- **THEN** it appears in Selected Work with a case-study page

### Requirement: Project archive
Below the featured projects, Selected Work SHALL show a compact list of archive projects with name, one-line summary, main technology and a GitHub link.

#### Scenario: Opening an archive project
- **WHEN** a visitor selects an archive entry
- **THEN** its GitHub repository opens in a new tab

### Requirement: Case-study pages
Each project SHALL have its own page at a stable URL showing title, overview, problem, approach, technology, image, repository link, and a live demo link when one exists.

#### Scenario: Project without live demo
- **WHEN** a visitor opens a project that has no live demo
- **THEN** no live demo link is shown

#### Scenario: Unknown project
- **WHEN** a visitor opens a project URL that matches no project
- **THEN** a not-found page is shown with a link home

#### Scenario: Moving on
- **WHEN** a visitor reaches the end of a case study
- **THEN** links to the next project and back to Selected Work are available

### Requirement: Page metadata
Each case-study page SHALL have its own title and description.

#### Scenario: Shared link
- **WHEN** a case-study URL is shared
- **THEN** the preview names that project
