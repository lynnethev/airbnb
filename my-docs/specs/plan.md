# Plan

## Design system (Storybook)

### Brand

- Figma file: none (using Airbnb tokens already imported)
- Mood words: Clean and minimal

### Token intent

- Main action: Primary color (#FF385C) for booking actions and search
- Text: Dark text (#222222) for readability
- Notes from the documents: No specific token intent provided. Using the Airbnb palette already imported.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Header | Site logo and navigation links | FR-004 (About link) |
| Search | Search box for filtering stays | FR-002, FR-003 (search functionality) |
| Card | Stay cards showing place, dates, price, rating, heart | FR-001, FR-004, FR-005 |
| Button | "Reserve" button on stay details page | FR-007 (booking) |
| Text | Headings and body text | All pages |
| Footer | Copyright notice | Site-wide |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Weekend Stays | Showing stays you can book this weekend | Story 1, 2, 3, 4 / FR-001 to FR-006 |
| StayDetails | /stay | Stay Details | Showing details of one stay and booking it | Story 2, 5 / FR-004, FR-007 |
| About | /about | About Weekend Stays | Learning more about the service | Story 4 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Header | Logo: "Weekend Stays", Links: "Home", "About" |
| Hero | Hero, Search, Button | Title: "Find a quiet weekend", Subtitle: "Small stays, two hours from the city.", Search placeholder: "Where are you going?", Button: "Dates" |
| Stay list | Card (4 cards) | Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91 · picture stay-1.jpg; Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78 · picture stay-2.jpg (duplicated to fill 4 slots) |
| Footer | Footer | "© 2026 Weekend Stays" |

#### StayDetails (/stay)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Header | Logo: "Weekend Stays", Links: "Home", "About" |
| Stay details | Card, Button, Text | Picture, place, price, Reserve button |
| Book | Button | Button: "Reserve", Message: "Thanks! This is a demo — no booking was made." |
| Footer | Footer | "© 2026 Weekend Stays" |

#### About (/about)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Header | Logo: "Weekend Stays", Links: "Home", "About" |
| Content | Text | Title: "About Weekend Stays", Paragraph: A short description of the service |
| Footer | Footer | "© 2026 Weekend Stays" |

### Data and actions

- Search box: filters stay cards by place name (demo data, 2 stays provided)
- Heart icon: toggles full/empty state (not persisted)
- "Reserve" button: shows demo confirmation message
- Stay cards: link to /stay page (demo data)

### Design rules

- Left and right page margin: 80px on computer, 24px on phone
- Space between sections: 64px
- Space between cards (gap): 24px
- Widest content: 1120px
- Cards in one row: 4 on computer, 2 on tablet, 1 on phone
