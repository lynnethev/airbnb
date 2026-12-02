# Spec: Weekend Stays

## User stories

### Story 1 — Search for a stay (Priority: P1)

As a user, I want to search for stays by place name so that I can find a weekend stay in a location I like.

Why P1: The search box is the main interaction on the Home page.

Acceptance scenarios:

1. Given I am on the Home page, When I type "Gangneung" in the search box, Then only the Gangneung stay card is shown.
2. Given I am on the Home page, When I type a place that has no matches, Then "No stays found." is shown.

### Story 2 — View stay details (Priority: P1)

As a user, I want to click a stay card so that I can see more details about that stay.

Why P1: Users need to see stay details before booking.

Acceptance scenarios:

1. Given I am on the Home page, When I click a stay card, Then I go to the /stay page for that stay.

### Story 3 — Save a stay to favorites (Priority: P2)

As a user, I want to click the heart icon on a stay card so that I can save it to my favorites.

Acceptance scenarios:

1. Given I am on the Home page, When I click the heart on a stay card, Then the heart turns full.
2. Given the heart is full, When I click it again, Then the heart turns empty.
3. Given I reload the page, When the page loads, Then the heart state is not saved (returns to empty).

### Story 4 — Navigate to About page (Priority: P2)

As a user, I want to click the "About" link so that I can learn more about the service.

Acceptance scenarios:

1. Given I am on the Home page, When I click the "About" link in the header, Then I go to the /about page.

### Story 5 — Reserve a stay (Priority: P1)

As a user, I want to click the "Reserve" button so that I can book a stay.

Why P1: Booking is the main goal of the site.

Acceptance scenarios:

1. Given I am on the /stay page, When I click the "Reserve" button, Then I see the message "Thanks! This is a demo — no booking was made."

## Edge cases

- No search results: shows "No stays found."
- Only 2 stays are provided (Gangneung and Jeonju), but the design shows 4 cards. Decision: duplicate the 2 stays to fill all 4 slots.

## Functional requirements

- FR-001: The site MUST show a list of stays available for weekend booking.
- FR-002: Users MUST be able to search for stays by typing a place name.
- FR-003: The search MUST filter stay cards by place name match.
- FR-004: Users MUST be able to click a stay card to go to the /stay page.
- FR-005: Users MUST be able to toggle the heart icon on stay cards.
- FR-006: The heart state MUST NOT persist after page reload.
- FR-007: The "Reserve" button MUST show a demo confirmation message.

## Key entities

- Stay: place, dates, price per night, rating, picture, heart state
- Search query: text input for filtering stays by place

## Success criteria

- SC-001: User can search for a stay by place name and see filtered results.
- SC-002: User can click a stay card and navigate to the stay details page.
- SC-003: User can click the "Reserve" button and see the demo confirmation.

## Clarifications

### Session 2026-11-19

- Q: How should the website talk? → A: Warm and casual (chosen in chat)
- Q: What mood words describe the look? → A: Clean and minimal (chosen in chat)
- Q: Who are the main users? → A: Tourists exploring new places (chosen in chat)
- Q: What should the other 2 stay cards show (only 2 stays provided but design shows 4)? → A: Duplicate to fill 4 slots (chosen in chat)
- Q: What is the page title for /stay? → A: Stay Details (chosen in chat)
- Q: What is the page title and content for /about? → A: Simple About section with title "About Weekend Stays" and a short paragraph (chosen in chat)
- Q: What placeholder text should the search box show? → A: "Where are you going?" (chosen in chat)
- Q: What content is shown on the stay details page? → A: Minimal details - picture, place, price, and Reserve button (chosen in chat)
