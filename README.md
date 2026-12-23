

# Media Search

A React-based media search application that lets users discover photos, videos, and GIFs using different APIs.

## Live Demo

**[View Live Project](https://tapishbhardwaj.github.io/media-search/)**

## Features

- Search media using keywords.
- Browse photos, videos, and GIFs.
- Fetch photos from Unsplash.
- Fetch videos from Pixabay.
- Fetch GIFs from GIPHY.
- Save photos and GIFs to a personal collection.
- Remove individual items or clear the entire collection.
- Persist saved items using Local Storage.
- Loading states and toast notifications.

## Tech Stack

- React.js
- Redux Toolkit
- React Router
- Tailwind CSS
- Axios
- React Toastify
- Vite

## APIs Used

- Unsplash API
- Pixabay API
- GIPHY API

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/tapishbhardwaj/media-search.git
   ```

2. Navigate to the project folder:

   ```bash
   cd media-search
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root folder and add your API keys:

   ```env
   VITE_UNSPLASH_KEY=your_unsplash_api_key
   VITE_PIXABAY_KEY=your_pixabay_api_key
   VITE_GIPHY_KEY=your_giphy_api_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

## Build

To create a production build:

```bash
npm run build
```

## Author

**Tapish Bhardwaj**

- GitHub: https://github.com/tapishbhardwaj

