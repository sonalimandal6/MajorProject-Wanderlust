# About the Project
WanderLust is a full-stack web application inspired by Airbnb. It allows users to explore different places to stay, create their own accommodation listings, and share reviews.
This project was developed to gain practical experience in backend development, database management, and building dynamic web applications.

# Key Features
- User Authentication: Users can register, log in, and log out securely.
- Create Listings: Users can add new accommodation listings with details such as title, description, price, location, and images.
- Manage Listings: Users can view, edit, and delete their own listings.
- Image Upload: Listing images can be uploaded and stored using Cloudinary.
- Review System: Users can add reviews and ratings to listings.
- Authorization: Only authorized users can modify or delete their own listings.
- Responsive Design: Provides a user-friendly interface across different screen sizes.

  # Technologies Used
  - Frontend development: HTML, CSS, JavaScript
  - Responsive user interface: Bootstrap
  - Dynamic page rendering: EJS
  - Backend runtime environment: Node.js
  - Server-side routing and application logic: Express.js
  - Database management: MongoDB
  - MongoDB object modeling: Mongoose
  - User authentication: Passport.js
  - Image storage: Cloudinary
  - Version control: Git & GitHub
 
 ##  Project Structure

```text
WanderLust/
├── controller/    # Handles application logic
├── models/        # Database schemas
├── routes/        # Application routes
├── views/         # EJS templates
├── public/        # CSS and static files
├── init/          # Initial/sample data
├── Utils/         # Utility functions
├── app.js         # Main application file
├── middleware.js  # Custom middleware
├── schema.js      # Validation schemas
└── package.json   # Project dependencies
```

# Installation and Setup
1. Clone the repository
- git clone https://github.com/sonalimandal6/MajorProject-Wanderlust.git
2. Navigate to the project directory
- cd MajorProject-Wanderlust
3. Install dependencies
- npm install
4. Configure environment variables
- Create a .env file in the root directory and add the required configuration:
- ATLASTDB_URL=your_mongodb_connection_string
- SECRET=your_session_secret
- CLOUD_NAME=your_cloudinary_name
- CLOUD_API_KEY=your_cloudinary_api_key
- CLOUD_API_SECRET=your_cloudinary_api_secret
- MAP_TOKEN=your_map_token
5. Run the application
- node app.js
- Open your browser and visit:
http://localhost:8080

# What I Learned
By developing this project, I gained practical experience in:
+ Building RESTful routes using Express.js.
+ Performing CRUD operations with MongoDB and Mongoose.
+ Implementing authentication and authorization.
+ Understanding relationships between database documents.
+ Handling image uploads and cloud storage.
+ Using middleware for request handling and error management.
+ Organizing a web application using MVC architecture.
