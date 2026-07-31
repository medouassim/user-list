# API Checkpoint - User List

A React (Vite) app that fetches and displays a list of users from an external API using axios.

## Tech Stack
- React (Vite)
- Axios

## Project Structure
src/
  UserList.jsx
  App.jsx

## Setup

1. Install dependencies
npm install

2. Run the dev server
npm run dev

## How It Works
- Fetches user data inside a useEffect hook using axios
- Stores the data in a listOfUser state (useState)
- Maps over listOfUser to render each user's name, email, phone, and city

## API Used
https://dummyjson.com/users
