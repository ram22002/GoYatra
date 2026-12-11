# GoYatra

**GoYatra** is a full-stack AI-powered travel planning application designed to streamline discovering, organizing, and managing travel experiences. Built with React, Vite, Node.js, Express, MongoDB, and Google Gemini AI, GoYatra lets users generate personalized itineraries, check trip weather, view trip history, and chat in real time.

## 🌐 Live Demo

👉 [GoYatra Live Preview](https://go-yatra-uyqb.vercel.app/)

## 📁 Project Structure

The project follows a monorepo architecture, separating the frontend and backend for modularity and scalability:

```
GoYatra/
├── client/       # Frontend application (React + Vite)
├── server/       # Backend application (Node.js + Express + Socket.IO)
└── vercel.json   # Vercel SPA rewrite configuration
```

## 🚀 Features

* **User Authentication**: Secure sign-in and sign-up powered by Clerk.
* **AI Itinerary Generation**: Generate customized travel plans using Google Gemini AI based on travel preferences.
* **Trip Management & History**: View generated trip plans and browse past trips.
* **Destination Autocomplete & Weather**: Search destinations with Google Places Autocomplete and check trip weather forecasts.
* **Real-Time Chat**: Live messaging powered by Socket.IO with Clerk token authentication.
* **Themeable & Responsive UI**: Built with Tailwind CSS, DaisyUI, and smooth animations for desktop and mobile devices.

## 🛠️ Tech Stack

### Frontend

* **React (v18) & Vite**: Component-based UI and fast development/build tooling.
* **React Router (v7)**: Client-side routing.
* **Clerk (`@clerk/clerk-react`)**: Authentication and user session management.
* **Context API**: Theme state management.
* **Axios**: HTTP client for API requests.
* **Tailwind CSS (v4), DaisyUI & Material Tailwind**: Styling and UI components.
* **Framer Motion & GSAP**: UI animations.
* **Google Generative AI & Google Places Autocomplete**: AI integration and location search.

### Backend

* **Node.js & Express.js**: Runtime and REST API framework.
* **Socket.IO**: Real-time WebSocket communication.
* **Google Generative AI (`@google/generative-ai`)**: AI-powered itinerary generation.
* **Clerk SDK (`@clerk/clerk-sdk-node`)**: Server-side token verification.
* **MongoDB & Mongoose**: NoSQL database and ODM for storing user and trip data.
* **JWT & bcrypt/bcryptjs**: Token and password utilities.

## 🧑‍💻 Getting Started

### Prerequisites

* **Node.js** (v18 or above recommended)
* **npm** or **yarn**
* **MongoDB** instance (local or MongoDB Atlas)
* **Clerk** account and API keys
* **Google Gemini API** key

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/ram22002/GoYatra.git
   cd GoYatra
   ```

2. **Setup Backend:**

   ```bash
   cd server
   npm install
   ```

   * Create a `.env` file in the `server` directory with the following variables:

     ```env
     PORT=5000
     MONGO_URL=your_mongodb_connection_string
     CORS_URI=http://localhost:5173
     CLERK_SECRET_KEY=your_clerk_secret_key
     GOOGLE_API_KEY=your_google_api_key
     GOOGLE_GEMINI_AI_API_KEY=your_gemini_api_key
     ```

   * Start the backend server:

     ```bash
     # Development (with nodemon)
     npm run dev

     # Production
     npm start
     ```

3. **Setup Frontend:**

   ```bash
   cd ../client
   npm install
   ```

   * Create a `.env` file in the `client` directory with the following variables:

     ```env
     VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
     VITE_WEATHER_API_KEY=your_weather_api_key
     ```

   * Start the frontend development server:

     ```bash
     npm run dev
     ```

   * The application will be accessible at `http://localhost:5173`.

## 📦 Deployment

To deploy GoYatra:

1. **Frontend**: Build the Vite React application.

   ```bash
   cd client
   npm run build
   ```

   * Deploy the `dist` folder to a static hosting service like **Vercel** (configured via `vercel.json`), **Netlify**, or **GitHub Pages**.
   * Configure the `VITE_*` environment variables on your hosting platform.

2. **Backend**: Deploy the Express server to a platform like **Render**, **Railway**, or **DigitalOcean**.

   * Ensure all required `server/.env` environment variables (including `CORS_URI` pointing to your deployed frontend URL) are set on the hosting platform.

## 🧪 Linting & Testing

* **Frontend Linting**:

  ```bash
  cd client
  npm run lint
  ```

*Automated unit/integration test scripts are not yet configured and will be added in future updates.*

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository.
2. Create a new branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Commit your changes:

   ```bash
   git commit -m "Add your message here"
   ```

4. Push to the branch:

   ```bash
   git push origin feature/your-feature-name
   ```

5. Open a pull request.

Please ensure your code adheres to the project's coding standards and passes linting checks.

## 📄 License

This project is licensed under the [MIT License](LICENSE).

## 📧 Contact

For any inquiries or feedback:

* **GitHub**: [ram22002](https://github.com/ram22002)
