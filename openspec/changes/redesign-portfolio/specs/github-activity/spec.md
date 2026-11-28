# Spec Delta

## Purpose

Shows live evidence of the owner's coding activity on GitHub without risking the rest of the page.

## ADDED Requirements

### Requirement: Live GitHub summary
The GitHub section SHALL show the profile, public repository, star and follower counts, the last year's contribution graph and up to six top repositories linking to GitHub. Data SHALL be no more than about one hour stale under normal traffic.

#### Scenario: Data available
- **WHEN** GitHub responds successfully
- **THEN** all listed data is shown

### Requirement: Graceful failure
A failed, rate-limited or unconfigured GitHub request SHALL NOT break the build or the page.

#### Scenario: GitHub unavailable
- **WHEN** GitHub data cannot be fetched
- **THEN** the section shows a link to the GitHub profile and all other sections render normally

### Requirement: Token stays private
The GitHub access token SHALL NOT be sent to the browser.

#### Scenario: Inspecting the page
- **WHEN** a visitor inspects page source, scripts and network requests
- **THEN** the token does not appear
