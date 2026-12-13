## Thiranex Internship – Portfolio (Tasks 1 & 2)

## Project contents
- `index.html` – Home page
- `about.html` – About page
- `projects.html` – Projects page
- `contact.html` – Accessible contact form
- `assets/styles.css` – Responsive styling and visible focus states
- `assets/script.js` – Accessible mobile navigation and form checks

## Run the website
1. Extract the ZIP file.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Use the navigation links to visit all four pages.

## Important personalisation before submission
1. Open `contact.html`.
2. Replace `YOUR_EMAIL@example.com` in the form's `action` with an email address you want visitors to contact.
3. Review the project descriptions and remove or change anything that does not accurately describe your work.
4. If you have GitHub or LinkedIn profile URLs, add them only after confirming the correct links.

## Accessibility features included
- Semantic HTML5 landmarks: `header`, `nav`, `main`, `section`, `article`, `aside`, and `footer`
- Skip-to-main-content link
- Descriptive page titles and meta descriptions
- Navigation labelled for assistive technology and current-page indication
- Keyboard-visible focus styles
- Labels associated with every form control
- Required-field and email input validation
- Status message announced using `role="status"` and `aria-live`
- Responsive navigation with `aria-expanded`
- Reduced-motion preference support

## Before claiming a Lighthouse score
Run Lighthouse in Chrome DevTools on the published website. The project is designed with accessibility and SEO best practices, but a score of 100 cannot be guaranteed until it is tested in the final hosting environment. Check all pages and fix any issues Lighthouse reports.

## Suggested submission evidence
Take screenshots of:
1. Home page in the browser
2. About page
3. Projects page
4. Contact form showing its labels and fields
5. Lighthouse Accessibility and SEO results

Submit the extracted project folder or ZIP using the upload/submission method shown in your Thiranex task portal.
## Task 2: Advanced CSS3 & Responsive Architecture

### Project Description
This task focuses on transforming a semantic portfolio website into a visually attractive, responsive website using modern CSS3 techniques.

### Technologies Used
- HTML5
- CSS3
- JavaScript
- GitHub Pages

### Features Implemented
- Responsive layouts for mobile, tablet, and desktop screens.
- CSS Grid for structured content layouts.
- Flexbox for navigation and flexible alignment.
- CSS variables for consistent styling.
- Light and dark theme toggle.
- Mobile-friendly navigation menu.
- Responsive typography and spacing.
- Interactive elements and hover effects.

### Lighthouse Performance Report

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 95 |
| Best Practices | 96 |
| SEO | 100 |

### Screenshots

**Desktop View**

![Desktop View](screenshots/desktop-view.png)

**Mobile View**

![Mobile View](screenshots/mobile-view.png)

**Tablet View**

![Tablet View](screenshots/tablet-view.png)

**Light Theme**

![Light Theme](screenshots/lightmode.png)

**Dark Theme**

![Dark Theme](screenshots/darkmode.png)

**Lighthouse Report**

![Lighthouse Report](screenshots/lighthouse-report.png)

### Live Website
https://malathyrr2025csbs-ship-it.github.io/Thiranex-Task-1-Portfolio/

### GitHub Repository
https://github.com/malathyrr2025csbs-ship-it/Thiranex-Task-1-Portfolio
---

# Task 3: JavaScript Logic & State Management

## Project Description

Developed an interactive To-Do List application using HTML, CSS, and JavaScript. The application allows users to manage daily tasks with automatic data storage using browser Local Storage.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser Local Storage
- GitHub Pages

## Features Implemented

- Create new tasks.
- Display all tasks dynamically.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed.
- Filter tasks by All, Active, and Completed.
- Automatically save tasks using `window.localStorage`.
- Retain saved tasks after refreshing the browser.
- Dynamically update task counters.
- Responsive user interface.

## Screenshots

### 1. Application View
![To-Do List Application](task-3-todo/view-page.png)

### 2. Tasks Added
![Tasks Added](task-3-todo/Tasks%20added.png)

### 3. Edit Functionality
![Edit Task](task-3-todo/edit%20page.png)

### 4. Completed Filter
![Completed Filter](task-3-todo/completed%20filter.png)

### 5. Active Filter
![Active Filter](task-3-todo/active%20filter.png)

### 6. Local Storage Persistence
![Data Persistence](task-3-todo/Data%20Persistence.png)

## Live Website

[Open Task 3 – To-Do List Application](https://malathyrr2025csbs-ship-it.github.io/Thiranex-Task-1-Portfolio/task-3-todo/)

## GitHub Repository

[View GitHub Repository](https://github.com/malathyrr2025csbs-ship-it/Thiranex-Task-1-Portfolio)
---

---

# Task 4: Asynchronous JavaScript & RESTful APIs

## Project Description

Developed a real-time Weather Dashboard using HTML, CSS, and JavaScript. The application fetches live weather information from the Open-Meteo REST API based on the city entered by the user.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- Async/Await
- RESTful APIs
- JSON
- Open-Meteo API
- GitHub Pages

## Features Implemented

- Search weather information by city name.
- Fetch live weather data using the Fetch API.
- Use async/await for asynchronous operations.
- Retrieve city coordinates using the Geocoding API.
- Process nested JSON weather data.
- Display current temperature.
- Display humidity and wind speed.
- Display feels-like temperature.
- Display weather conditions and icons.
- Dynamically update weather information.
- Handle invalid city names.
- Handle network errors.
- Responsive user interface.

## Screenshots

### 1. Chennai Weather

![Chennai Weather](task-4-weather/chennai%20whether.png)

### 2. Tokyo Weather

![Tokyo Weather](task-4-weather/tokyo%20whether.png)

### 3. Weather Dashboard – Temperature, Humidity and Wind Speed

![Weather Dashboard](task-4-weather/view%20page.png)

### 4. Invalid City Error

![Invalid City Error](task-4-weather/invalid%20city.png)

## Live Website

[Open Weather Dashboard](https://malathyrr2025csbs-ship-it.github.io/Thiranex-Task-1-Portfolio/task-4-weather/)

## GitHub Repository
------
---

# Task 5: Full-Stack Deployment & Project Architecture

## Project Description

Developed ShopNest, a responsive online shopping website using HTML, CSS, and JavaScript. The application allows users to explore products, search for items, filter products by category, sort products by price, manage a shopping cart, and maintain a wishlist.

Product information is dynamically retrieved using the Fake Store API.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- Fake Store API
- Browser Local Storage
- GitHub Pages

## Features Implemented

- Display products dynamically using the Fake Store API.
- Search products by name.
- Filter products by category.
- Sort products by price (Low to High and High to Low).
- Add products to the shopping cart.
- Remove products from the shopping cart.
- Manage product quantities.
- Calculate the total cart price.
- Add and remove products from the wishlist.
- Automatically save cart and wishlist data using `window.localStorage`.
- Retain saved data after refreshing the browser.
- Implement client-side routing.
- Responsive user interface for desktop, tablet, and mobile devices.
- Accessible form controls and keyboard focus indicators.

## Screenshots

### 1. Homepage

![ShopNest Homepage](./task-5-shopnest/s.homepage.png)

### 2. Products Page

![Products](./task-5-shopnest/s.products.png)

### 3. Search Functionality

![Search](./task-5-shopnest/s.search.png)

### 4. Category Filtering

![Category Filter](./task-5-shopnest/s.category%20filter.png)

### 5. Price Sorting

![Sorting](./task-5-shopnest/s.sorting.png)

### 6. Shopping Cart

![Shopping Cart](./task-5-shopnest/s.shopping%20cart.png)

### 7. Wishlist

![Wishlist](./task-5-shopnest/s.wishlist.png)

### 8. Desktop View

![Desktop View](./task-5-shopnest/s.desktop%20view.png)

### 9. Tablet View

![Tablet View](./task-5-shopnest/s.tablet%20view.png)

### 10. Mobile View

![Mobile View](./task-5-shopnest/s.mobile%20view.png)

### 11. Lighthouse Report

![Lighthouse Report](./task-5-shopnest/s.report.png)

## Lighthouse Performance Report

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 100 |

## Live Website

[Open Task 5 – ShopNest Online Shopping Website](https://malathyrr2025csbs-ship-it.github.io/Thiranex-Task-1-Portfolio/task-5-shopnest/)

## GitHub Repository

[View Task 5 GitHub Repository](https://github.com/malathyrr2025csbs-ship-it/Thiranex-Task-1-Portfolio/tree/main/task-5-shopnest)
