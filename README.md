# Energy & Economic Data Visualization Dashboard

An interactive dashboard for visualizing energy and economic data across various sectors including oil, gas, and financial services. This project provides insights through intuitive visualizations and data analysis.

## Features

- Interactive data visualization of energy and economic metrics
- Filter data by sector, topic, and time period
- Real-time data updates and visualizations
- Responsive design for all device sizes

## Prerequisites

- Node.js (v16 or later) & npm (v8 or later)
- MongoDB (for backend data storage)
- [nvm (Node Version Manager)](https://github.com/nvm-sh/nvm#installing-and-updating) (recommended)

## Getting Started

### Backend Setup

1. Navigate to the project root directory:
   ```sh
   cd c:\Users\ASUS\OneDrive\Desktop\op
   ```

2. Install backend dependencies:
   ```sh
   npm install
   ```

3. Start the backend server:
   ```sh
   npm start
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```sh
   cd datavisual
   ```

2. Install frontend dependencies:
   ```sh
   npm install
   ```

3. Start the development server:
   ```sh
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

- `/` - Backend server (Node.js/Express)
  - `server.js` - Main server file
  - `importData.js` - Script to import data from JSON
- `/datavisual` - Frontend application (React/TypeScript)
  - `/src` - Source code
  - `/public` - Static assets

## Technologies Used

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- shadcn/ui for UI components
- Recharts/D3.js for data visualization

### Backend
- Node.js with Express
- MongoDB with Mongoose
- CORS for cross-origin requests
- dotenv for environment variables

## Available Scripts

### Frontend (from /datavisual directory)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend (from root directory)
- `npm start` - Start the backend server
- `npm run import` - Import data from JSON file

## Data Sources

The application uses a comprehensive dataset containing information about:
- Energy sector metrics (oil, gas, coal)
- Economic indicators
- Market trends
- Government policies
- And more...

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
