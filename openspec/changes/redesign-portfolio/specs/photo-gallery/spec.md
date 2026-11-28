# Spec Delta

## Purpose

Shows a small set of the owner's own photographs, giving a view of interests beyond code.

## ADDED Requirements

### Requirement: Camera that comes apart
Before the photos, a 3D camera SHALL come apart as the visitor scrolls, and small pictures of its parts SHALL then pop out of the top left corner of chosen photos.

#### Scenario: Reduced motion or no WebGL
- **WHEN** reduced motion is requested, or the 3D scene cannot start
- **THEN** the camera is shown assembled and unpinned, or left out, and every photo stays visible

### Requirement: Photography introduction
The gallery SHALL say that the owner works as a freelance photographer, and SHALL say that photos are coming while none are supplied.

#### Scenario: No photos yet
- **WHEN** no photographs exist
- **THEN** the section shows the introduction and a "coming soon" note

### Requirement: Captioned photo grid
The gallery SHALL show the supplied photographs in responsive columns without cropping them, each with a caption, date and alternative text.

#### Scenario: Photos supplied
- **WHEN** photographs exist
- **THEN** each appears with its caption and date

### Requirement: Efficient loading
Gallery images SHALL be served at sizes suited to the screen and loaded only when near view.

#### Scenario: Initial load
- **WHEN** a visitor opens the home page without scrolling
- **THEN** gallery images are not downloaded

### Requirement: Location privacy
Published photographs SHALL NOT contain GPS metadata.

#### Scenario: Downloaded photo
- **WHEN** a visitor downloads a published photograph
- **THEN** it contains no location data
