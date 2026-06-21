# AI Travel Planner

## Project Overview

AI Travel Planner is a full-stack web application that helps users generate personalized travel itineraries using artificial intelligence. Users can register, log in, enter trip details such as destination, budget, duration, and travel preferences, and receive AI-generated travel plans.

## Features

* User Registration and Login
* JWT Authentication
* AI-Powered Trip Planning
* Personalized Travel Recommendations
* Create and Manage Trips
* Responsive User Interface
* MongoDB Data Storage

## Tech Stack

### Frontend

* React.js
* React Router DOM
* CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas

### Authentication

* JSON Web Tokens (JWT)

### AI Integration

* Google Gemini API

## Why This Tech Stack

React provides a fast and interactive user interface. Express and Node.js offer efficient backend development. MongoDB Atlas provides scalable cloud-based storage. Gemini API enables intelligent itinerary generation.

## Setup Instructions

### Clone Repository

git clone <repository-url>

### Install Dependencies

Frontend:

npm install

Backend:

npm install

### Configure Environment Variables

Create a .env file in the backend folder and add:

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

GEMINI_API_KEY=your_api_key

### Run Application

Backend:

npm start

Frontend:

npm start

## Deployment

Frontend is deployed on Vercel.

Backend is deployed on Render.

MongoDB Atlas is used for cloud database storage.

## High-Level Architecture

1. React frontend collects user inputs.
2. Requests are sent to Express APIs.
3. Backend validates authentication tokens.
4. Gemini API generates travel itineraries.
5. MongoDB stores user and trip data.
6. Results are displayed to the user.

## Authentication and Authorization

Users register using email and password. After successful login, a JWT token is generated and stored. Protected routes require valid authentication tokens. Users can only access their own trip information.

## AI Agent Design and Purpose

The AI agent generates personalized travel plans based on destination, travel duration, budget, and user preferences. It improves planning efficiency and provides customized recommendations.

## Creative Feature

A custom itinerary generation system allows users to receive travel suggestions tailored to their preferences. Users can save and revisit previously generated travel plans.

## Key Design Decisions

* MERN architecture for scalability.
* JWT-based authentication for security.
* Cloud-hosted MongoDB Atlas database.
* AI integration using Gemini API.
* Modular React component structure.

## Trade-Offs

* AI responses depend on external API availability.
* Free hosting services may introduce startup delays.
* Recommendation quality depends on user input quality.

## Known Limitations

* No offline support.
* Limited third-party travel integrations.
* AI-generated recommendations may occasionally require manual adjustments.

## Future Improvements

* Hotel and flight booking integration.
* Map-based trip visualization.
* Collaborative trip planning.
* Advanced recommendation engine.

## Author

Nandini Marathe
