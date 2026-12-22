#  Full-Stack Task Manager

A full-stack task management application built with React, Node.js, Express, and PostgreSQL. It allows users to create, organize, update, delete, and track their daily tasks. Users can also upload images to their tasks and provide image proof when marking a task as completed.

## Features

- Create new tasks with a title and description.
- Upload images when creating tasks.
- View all tasks in one dashboard.
- Filter tasks by All, Pending, and Completed.
- Edit existing tasks and replace their images.
- Delete tasks.
- Mark tasks as completed with image proof.
- Cloudinary image storage and image optimization.
- User-specific task management.
- Responsive interface for desktop and mobile devices.
- Loading indicators and error handling.

## Technologies Used

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- Axios
- React Router DOM
- Vite

### Backend
- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL
- Multer
- Multer Storage Cloudinary

### External Services
- Neon – PostgreSQL database hosting.
- Cloudinary – Image storage and optimization.

## Project Structure

```text
task-manager/
│
├── Backend/
│   ├── config/
│   ├── controller/
│   ├── middleWare/
│   ├── model/
│   ├── routes/
│   ├── service/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   └── task-manager-client/
│       ├── src/
│       ├── public/
│       ├── package.json
│       └── vite.config.js
│
└── README.md
```



## Requirements

Before running the project, install:

- Node.js (LTS recommended)
- npm
- Git
- A Neon PostgreSQL account or another PostgreSQL database.
- A Cloudinary account.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Chineduk261/task-manager.git
```

Move into the project directory:

```bash
cd task-manager
```

### 2. Configure the Backend

Open the backend directory:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the Backend directory.

Add the following environment variables:

```env
PORT=5000

DATABASE_URL=your_neon_postgresql_connection_string

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Replace the placeholder values with your own credentials.

**Important:** Keep your `.env` file private. Never commit database credentials or Cloudinary secrets to GitHub.

### 3. Start the Backend

Run:

```bash
npm run dev
```

Or, if nodemon is not configured:

```bash
npm start
```

The backend should be available at:

```text
http://localhost:5000
```

### 4. Configure the Frontend

Open another terminal from the project root:

```bash
cd frontend/task-manager-client
```

Install frontend dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Ensure your Axios configuration uses this environment variable.

Example:

```javascript
import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});
```

### 5. Start the Frontend

Run:

```bash
npm run dev
```

Vite will display a local development URL, usually:

```text
http://localhost:5173
```

Open that address in your browser.

## Running the Application

You need two terminals:

**Terminal 1 – Backend**

```bash
cd Backend
npm run dev
```

**Terminal 2 – Frontend**

```bash
cd frontend/task-manager-client
npm run dev
```

The frontend communicates with the backend through the configured API URL.

## API Endpoints

Base URL:

```text
http://localhost:5000/api
```

| Method        | Endpoint     | Description |

| POST          | `/tasks`     | Create a task |
| GET           | `/tasks`     | Retrieve tasks |
| PUT           | `/tasks/:id` | Update a task |
| DELETE        | `/tasks/:id` | Delete a task |

### Task Filtering

The GET endpoint supports filtering by user and task status.

Example:

```text
GET /tasks?userId=1
GET /tasks?userId=1&status=Pending
GET /tasks?userId=1&status=Completed
```

## Image Uploads

TaskFlow uses Cloudinary for image storage.

Images are uploaded through the backend using Multer and Cloudinary storage.

The application also optimizes image delivery using Cloudinary URL transformations to reduce image size and improve loading performance.

## Database

The application uses PostgreSQL hosted on Neon and Sequelize as its ORM.

The database connection is configured through the `DATABASE_URL` environment variable.

The task model includes:

- `id`
- `title`
- `description`
- `status`
- `imageUrl`
- `userId`
- `createdAt`
- `updatedAt`

Task status values:

- Pending
- Completed

## Deployment

The application can be deployed using:

| Component             |   Suggested Platform |

| React frontend                 | Vercel |
| Express backend                | Render |
| PostgreSQL                     |Neon    |
| Image storage                  |Cloudinary |

For deployment:

1. Deploy the backend and configure its environment variables.
2. Set the frontend `VITE_API_URL` to your deployed backend API URL.
3. Deploy the frontend to Vercel.
4. Configure backend CORS to allow your deployed frontend domain.
5. Ensure your Neon database and Cloudinary credentials are configured correctly.

## Security Notes

- Do not upload `.env` files to GitHub.
- Use environment variables for database and Cloudinary credentials.
- Configure CORS to allow trusted frontend origins.
- Validate uploaded files on the backend.
- Add authentication and authorization before using the application with sensitive or production data.

## Future Improvements

- JWT authentication and password hashing.
- Redis caching for frequently accessed tasks.
- Pagination for large task collections.
- Task deadlines and reminders.
- Search functionality.
- Dashboard statistics.
- Improved access control.

## Author

**Chinedu Kingsley**

Full-Stack Developer

GitHub: [@Chineduk261](https://github.com/Chineduk261)



*TaskFlow – Plan your work. Track your progress. Get things done.*