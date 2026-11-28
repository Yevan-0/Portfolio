# Spec Delta

## Purpose

Lets the owner change everything the portfolio displays by editing JSON files, without touching application code.

## ADDED Requirements

### Requirement: Displayed content comes from JSON
All visible text, details, links, image paths, alternative text, accessibility labels and page metadata SHALL be read from JSON files. Live data fetched from GitHub is the exception.

#### Scenario: Editing a string
- **WHEN** the owner changes a value in a JSON file and rebuilds the site
- **THEN** the new value is shown wherever it is used, with no code change

### Requirement: Entries are managed in JSON
Adding, removing or reordering an entry in a list (such as projects, timeline entries, stack items, links or photos) SHALL require only JSON edits and any referenced asset files.

#### Scenario: Adding a project
- **WHEN** the owner adds a featured project entry and its image
- **THEN** it appears in Selected Work and has its own case-study page

### Requirement: Invalid content is rejected
The build SHALL fail on malformed JSON or a missing or wrongly typed required field, and the error SHALL name the file and field.

#### Scenario: Missing title
- **WHEN** a project entry has no title and the site is built
- **THEN** the build fails and names the projects file and the title field
