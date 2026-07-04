# Whistle Frontend Assessment

This project is built using React and Vite for the Frontend Developer Take-Home Assessment.

I recreated sections from the provided Whistle Figma design and made the page responsive for desktop, tablet, and mobile screens.

## Features

- Sticky Navbar
- Animated Call Button
- Pricing Offer Strip
- Hero Section
- Free Scan Form
- Why Whistle Section
- Clinic Banner
- Happy Smilers Section
- Product Section with API data
- FAQ Accordion
- Footer

## API Used

I used the DummyJSON Products API:

`https://dummyjson.com/products`

The Product Section includes:

- Data fetching using `useEffect`
- State management using `useState`
- Skeleton loading state
- Error handling
- Retry button
- Pagination
- Responsive product cards

## Interactions

The project includes a few interactions:

- FAQ expand and collapse
- Product card hover effect
- Animated call button in the navbar
- Free Scan form inputs and radio buttons
- Form checkbox interaction
- Find Clinic button hover effect

## Project Setup

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

The project will run locally at:

```text
http://localhost:5173
```

## Project Structure

```text
src/
├── components/
│   ├── ClinicBanner.jsx
│   ├── ClinicBanner.css
│   ├── FaqAccordion.jsx
│   ├── FaqAccordion.css
│   ├── Footer.jsx
│   ├── Footer.css
│   ├── HappySmilers.jsx
│   ├── HappySmilers.css
│   ├── Hero.jsx
│   ├── Hero.css
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── PricingStrip.jsx
│   ├── PricingStrip.css
│   ├── ProductSection.jsx
│   ├── ProductSection.css
│   ├── ScanForm.jsx
│   ├── ScanForm.css
│   ├── WhyWhistle.jsx
│   └── WhyWhistle.css
│
├── data/
│   └── faqData.js
│
├── App.jsx
├── index.css
└── main.jsx
```

## My Approach

I created each section as a separate React component so the code is easier to read and maintain.

I used custom CSS to match the Figma design and added responsive styles for different screen sizes. For the dynamic section, I used the DummyJSON Products API with loading, error, retry, and pagination states.

I also added interactions such as the FAQ accordion, navbar call button animation, form controls, and card hover effects.

## Notes

- Built with React and Vite
- Used functional components and React Hooks
- Used custom CSS
- No UI component library was used
- Images are stored in the `public/assets` folder
- The layout is responsive for desktop, tablet, and mobile