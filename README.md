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
# 🛍️ ShopNest – Online Shopping Website

## 📌 Project Overview

ShopNest is a responsive online shopping website developed as part of **Thiranex Internship – Task 5: Full-Stack Deployment & Project Architecture**.

The website allows users to explore products, search for items, filter products by category, sort products by price, add products to their shopping cart, and save their favourite products to a wishlist.

Product information is dynamically fetched using the Fake Store API.

## 🎯 Objectives

- Build a responsive online shopping website.
- Implement modular frontend architecture.
- Implement client-side routing.
- Fetch product information from an external API.
- Provide shopping cart and wishlist functionality.
- Store cart and wishlist data using Local Storage.
- Deploy the website for public access.

## 🛠️ Technologies Used

- HTML5 – Website structure.
- CSS3 – Styling and responsive design.
- JavaScript – Functionality and interactivity.
- Fake Store API – Product data.
- Local Storage – Saving cart and wishlist information.
- GitHub Pages – Website hosting.

## ✨ Features

### 1. Homepage
- Attractive landing page.
- Shop Now navigation button.
- Responsive layout.

### 2. Product Listing
- Dynamically fetches products from Fake Store API.
- Displays product images, titles, prices and details.

### 3. Search Functionality
- Search products by name.

### 4. Category Filtering
- Filter products based on available categories.

### 5. Price Sorting
- Sort products from low to high price.
- Sort products from high to low price.

### 6. Shopping Cart
- Add products to the cart.
- Remove products from the cart.
- Manage product quantities.
- Calculate the total price automatically.

### 7. Wishlist
- Add favourite products to the wishlist.
- Remove products from the wishlist.

### 8. Local Storage
- Saves cart information.
- Saves wishlist information.
- Retains saved data after refreshing the page.

### 9. Client-Side Routing
- Home page.
- Products page.
- Shopping cart page.
- Wishlist page.

### 10. Responsive Design
- Desktop compatibility.
- Tablet compatibility.
- Mobile compatibility.

## 📸 Project Screenshots

### 1. Homepage
![Homepage](s.homepage.png)

### 2. Product Listing
![Products](s.products.png)

### 3. Search Functionality
![Search](s.search.png)

### 4. Category Filtering
![Category Filter](s.category%20filter.png)

### 5. Price Sorting
![Sorting](s.sorting.png)

### 6. Shopping Cart
![Shopping Cart](s.shopping%20cart.png)

### 7. Wishlist
![Wishlist](s.wishlist.png)

### 8. Desktop View
![Desktop View](s.desktop%20view.png)

### 9. Mobile View
![Mobile View](s.mobile%20view.png)

### 10. Tablet View
![Tablet View](s.tablet%20view.png)

### 11. Lighthouse Report
![Lighthouse Report](s.report.png)

## 📊 Lighthouse Performance Report

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 100 |

## 🌐 Live Website

[Visit ShopNest](https://malathyrr2025csbs-ship-it.github.io/Thiranex-Task-1-Portfolio/task-5-shopnest/)

## 📸 Project Screenshots

### 1. Homepage
![Homepage](s.homepage.png)

### 2. Products
![Products](s.products.png)

### 3. Search
![Search](s.search.png)

### 4. Category Filter
![Category Filter](s.category%20filter.png)

### 5. Sorting
![Sorting](s.sorting.png)

### 6. Shopping Cart
![Shopping Cart](s.shopping%20cart.png)

### 7. Wishlist
![Wishlist](s.wishlist.png)

### 8. Desktop View
![Desktop View](s.desktop%20view.png)

### 9. Mobile View
![Mobile View](s.mobile%20view.png)

### 10. Tablet View
![Tablet View](s.tablet%20view.png)

### 11. Lighthouse Report
![Lighthouse Report](s.report.png)

## 🎓 Internship Task

**Organization:** Thiranex

**Task:** Task 5 – Full-Stack Deployment & Project Architecture

**Project Name:** ShopNest – Online Shopping Website

## 👩‍💻 Developed By

Malathy R R
