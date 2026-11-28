# Spec Delta

## Purpose

Lets recruiters and collaborators obtain the owner's résumé and get in touch.

## ADDED Requirements

### Requirement: Résumé access
The Résumé section SHALL offer the CV as a PDF download when a CV file is provided, and otherwise a pre-addressed email request. While no working email address exists, the request SHALL go to LinkedIn, and the planned address SHALL be shown as coming soon without a mail link.

#### Scenario: CV provided
- **WHEN** a visitor selects the résumé action and a CV file exists
- **THEN** the PDF opens or downloads

#### Scenario: CV not provided
- **WHEN** no CV file exists
- **THEN** the action opens an email with the subject "CV request"

### Requirement: Contact channels
The Contact section SHALL offer email, LinkedIn and GitHub links. External links SHALL open in a new tab. The LinkedIn URL SHALL contain no tracking parameters.

#### Scenario: Email
- **WHEN** a visitor selects the email link
- **THEN** their mail client opens addressed to the owner
