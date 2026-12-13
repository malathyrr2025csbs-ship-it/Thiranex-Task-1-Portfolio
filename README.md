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

[View GitHub Repository](https://github.com/malathyrr2025csbs-ship-it/Thiranex-Task-1-Portfolio)
# ShopNest – Online Shopping Website

## Project Overview

ShopNest is a responsive online shopping website developed as part of Task 5 – Full-Stack Deployment & Project Architecture during my Thiranex internship.

The website allows users to explore products, search and filter items, sort products by price, add products to a shopping cart, and save their favourite products to a wishlist.

Product information is dynamically retrieved using the Fake Store API.

## Live Demo

[View ShopNest Website](https://malathyrr2025csbs-ship-it.github.io/Thiranex-Task-1-Portfolio/task-5-shopnest/)

## Technologies Used

- HTML5 – Website structure
- CSS3 – Styling and responsive design
- JavaScript – Functionality and interactivity
- Fake Store API – Dynamic product data
- Local Storage – Saving cart and wishlist data
- GitHub – Version control and hosting

## Features

### 1. Product Display
- Displays products dynamically using an external API.
- Shows product images, names, prices, and details.

### 2. Search Functionality
- Allows users to search for products by name.

### 3. Category Filtering
- Filters products based on their categories.

### 4. Price Sorting
- Sorts products from low to high price.
- Sorts products from high to low price.

### 5. Shopping Cart
- Add products to the cart.
- Remove products from the cart.
- Manage product quantities.
- Automatically calculates the total price.

### 6. Wishlist
- Add favourite products to the wishlist.
- Remove products from the wishlist.

### 7. Local Storage
- Saves cart and wishlist information.
- Maintains saved items after refreshing the page.

### 8. Client-Side Routing
- Separate navigation for Home, Products, Cart, and Wishlist.
- Uses hash-based navigation.

### 9. Responsive Design
- Supports desktop, tablet, and mobile screens.
- Uses CSS Grid, Flexbox, and responsive media queries.

## Project Structure

```text
task-5-shopnest/
│
├── index.html
├── style.css
├── script.js
│
├── s.homepage.png
├── s.products.png
├── s.search.png
├── s.category filter.png
├── s.sorting.png
├── s.shopping cart.png
├── s.wishlist.png
├── s.mobile view.png
├── s.tablet view.png
├── s.desktop view.png
├── s.report.png
│
└── README.md
```

## Screenshots

### Homepage
![Homepage](s.homepage.png)

### Products
![Products](s.products.png)

### Search
![Search](s.search.png)

### Category Filter
![Category Filter](s.category%20filter.png)

### Price Sorting
![Sorting](s.sorting.png)

### Shopping Cart
![Shopping Cart](s.shopping%20cart.png)

### Wishlist
![Wishlist](s.wishlist.png)

### Responsive Views

**Desktop View**

![Desktop](s.desktop%20view.png)

**Tablet View**

![Tablet](s.tablet%20view.png)

**Mobile View**

![Mobile](s.mobile%20view.png)

### Lighthouse Report

![Lighthouse Report](s.report.png)

## Lighthouse Performance Results

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 100 |

## Learning Outcomes

Through this project, I gained practical experience in:

- Developing responsive web applications.
- Working with external APIs using JavaScript Fetch.
- Implementing asynchronous JavaScript.
- Managing application data using Local Storage.
- Creating client-side navigation.
- Organizing project files and maintaining a GitHub repository.
- Testing website performance and accessibility using Lighthouse.

## Conclusion

ShopNest demonstrates the development of a responsive and interactive online shopping website using HTML, CSS, and JavaScript. The project helped me understand API integration, client-side routing, data persistence, responsive architecture, and website performance optimization.

**Developed as part of Thiranex Internship – Task 5.**
