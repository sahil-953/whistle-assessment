# Whistle Frontend Assessment

This project is built using React and Vite as part of the Frontend Developer Take-Home Assessment.

I recreated the main sections from the provided Figma design and made them responsive for desktop and mobile screens.

## Features

- Sticky Navbar
- Hero Section
- Pricing Strip
- Happy Smilers Section
- Product Section with API
- FAQ Accordion
- Footer

## API Used

I used the DummyJSON Products API.

https://dummyjson.com/products

The Product Section includes:

- Fetching data using useEffect
- State management using useState
- Loading Skeleton
- Error Message
- Retry Button
- Pagination

## Interaction

The project includes:

- FAQ Accordion (Expand/Collapse)
- Product Card Hover Effect
- Animated Call Button

## Project Setup

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

The application runs at:

```
http://localhost:5173
```

## Folder Structure

```
src
│
├── components
├── data
├── App.jsx
├── main.jsx
```

## My Approach

I created each section as a separate React component to keep the code clean and easy to understand.

For the Product Section, I used a public API and displayed the data using React Hooks. I also added loading, error handling, and pagination for a better user experience.

The layout is responsive and works on desktop, tablet, and mobile devices.

## Notes

- Built with React and Vite
- Used custom CSS only
- No UI libraries were used
- Images are stored in the public/assets folder