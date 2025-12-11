# Book Recommendation Frontend

A React-based frontend application for the Book Recommendation Agent for Children.

## Features

- 🎨 Beautiful, modern UI with responsive design
- 🔍 Book search functionality
- 👶 Child profile management
- 🤖 AI-powered personalized recommendations
- 📚 Book details view
- ⚡ Fast and optimized with React best practices

## Tech Stack

- **React 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with gradients and animations

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/book-recommendation-frontend.git
cd book-recommendation-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.development
```

4. Update the `.env.development` file with your backend API URL:
```
REACT_APP_API_URL=http://localhost:8000
REACT_APP_ENV=development
```

### Running Locally

Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

### Building for Production

Build the optimized production bundle:
```bash
npm run build
```

The build files will be in the `build/` directory.

## Docker Deployment

### Build Docker Image

```bash
docker build -t book-recommendation-frontend .
```

### Run Docker Container

```bash
docker run -p 80:80 book-recommendation-frontend
```

Access the app at `http://localhost`

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Page-level components
├── services/        # API service layer
├── hooks/           # Custom React hooks
├── utils/           # Utility functions and constants
├── App.jsx          # Main app component
└── index.jsx        # Entry point
```

## Environment Variables

- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_ENV` - Environment (development/production)

## Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (not recommended)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

