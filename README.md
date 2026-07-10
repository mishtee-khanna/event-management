# EventHub 🎉

A clean, responsive event management landing page built with plain HTML, CSS, and JavaScript. Browse upcoming events, filter them by category, and register — all in a single-page experience with no backend or build tools required.

**[Live Demo](#)** *(replace with your GitHub Pages / hosting link)*

---

## Features

- **Responsive navigation** with a glassmorphic, blurred navbar and an animated mobile hamburger menu
- **Hero section** with a smooth "Explore Events" scroll-to-section button
- **Upcoming events grid** displaying event cards with name, date, and location
- **Category filtering** — instantly filter events by *Concerts*, *Technology*, *Sports*, or view all
- **One-click registration** — clicking "Register" on an event card auto-selects that event in the registration form and scrolls you there
- **Registration form** with client-side validation (name, email, phone, event selection) and a success confirmation on submit
- **Contact section & footer** for reaching the organizers
- Fully responsive layout that adapts down to mobile screens

## Tech Stack

- **HTML5** — semantic page structure
- **CSS3** — custom properties (CSS variables), Flexbox, CSS Grid, and responsive media queries
- **Vanilla JavaScript** — DOM manipulation and event handling, no frameworks or libraries

## Project Structure

```
event-management/
├── index.html      # Page markup and structure
├── styles.css       # Styling, layout, and responsive design
├── script.js        # Interactivity: nav toggle, filtering, form handling
└── README.md
```

## Getting Started

No installation or build step is required — this is a static site.

1. Clone the repository
   ```bash
   git clone https://github.com/mishtee-khanna/event-management.git
   cd event-management
   ```
2. Open `index.html` directly in your browser, **or** serve it locally for the best experience:
   ```bash
   # using Python
   python3 -m http.server 8000

   # or using Node's http-server
   npx http-server .
   ```
3. Visit `http://localhost:8000` in your browser.

## Usage

- Click **Explore Events** on the homepage to jump to the events section.
- Use the **Event Categories** section to filter events by type, or select **Show All** to reset.
- Click **Register** on any event card to jump to the registration form with that event pre-selected.
- Fill out the registration form and submit — you'll see a confirmation message once it's submitted.

> **Note:** The registration form currently runs entirely client-side (no backend or database), so submissions are not persisted. Connecting it to a backend or form service is a natural next step — see [Roadmap](#roadmap) below.

## Roadmap

Ideas for extending this project:

- [ ] Connect the registration form to a backend/API or a service like Formspree/Firebase to actually store submissions
- [ ] Add an admin view for creating and managing events dynamically
- [ ] Persist events in a database instead of hardcoding them in `index.html`
- [ ] Add form validation feedback beyond native HTML5 validation
- [ ] Add event search
- [ ] Add unit/integration tests

## Contributing

Contributions are welcome! Feel free to fork this repo, create a feature branch, and open a pull request.

```bash
git checkout -b feature/your-feature-name
git commit -m "Add your feature"
git push origin feature/your-feature-name
```

## License

This project is currently unlicensed. Consider adding a [LICENSE](https://choosealicense.com/) file (e.g., MIT) if you plan to open it up for reuse.

## Contact

For questions, reach out via the contact details listed on the site, or open an issue in this repository.
