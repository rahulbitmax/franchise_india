# Admin Panel Backend

This project is an admin panel backend for managing franchisor details. It allows administrators to add, update, delete, and retrieve information about franchisors, including their logo images, which are stored in Cloudinary.

## Features

- CRUD operations for franchisor details
- Image uploads to Cloudinary
- Data storage in MongoDB Atlas
- Validation of input data

## Technologies Used

- Node.js
- Express.js
- MongoDB (Mongoose)
- Cloudinary
- dotenv

## Project Structure

```
admin-panel-backend
├── src
│   ├── app.js                # Entry point of the application
│   ├── config
│   │   ├── cloudinary.js     # Cloudinary configuration
│   │   └── db.js             # MongoDB connection setup
│   ├── controllers
│   │   └── franchisorController.js # Controller for franchisor operations
│   ├── models
│   │   └── franchisor.js      # Mongoose schema for franchisor details
│   ├── routes
│   │   └── franchisorRoutes.js # Routes for franchisor operations
│   ├── middlewares
│   │   └── upload.js          # Middleware for handling file uploads
│   └── utils
│       └── validators.js       # Validation functions
├── package.json               # NPM dependencies
├── .env                       # Environment variables
└── README.md                  # Project documentation
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd admin-panel-backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory and add your MongoDB and Cloudinary credentials:
   ```
   MONGODB_URI=<your_mongodb_connection_string>
   CLOUDINARY_URL=<your_cloudinary_url>
   ```

4. Start the server:
   ```
   npm start
   ```

## API Endpoints

- **POST /franchisors**: Add a new franchisor
- **GET /franchisors**: Retrieve all franchisors
- **GET /franchisors/:id**: Retrieve a specific franchisor by ID
- **PUT /franchisors/:id**: Update a franchisor by ID
- **DELETE /franchisors/:id**: Delete a franchisor by ID

## Usage Examples

### Adding a Franchisor

To add a new franchisor, send a POST request to `/franchisors` with the required fields in the request body, including the logo image file.

### Retrieving Franchisors

To retrieve all franchisors, send a GET request to `/franchisors`.

## License

This project is licensed under the MIT License.