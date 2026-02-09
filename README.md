# Library Management System - Full Stack Application

A complete Library Management System with Node.js backend, MySQL database, and vanilla JavaScript frontend.

## 🚀 Features

- **Dashboard** - Real-time statistics and overview
- **Books Management** - Add, view, delete books with ISBN and publication details
- **Authors Management** - Manage book authors
- **Publishers Management** - Track publishers and their addresses
- **Users Management** - Handle library members, librarians, and admins
- **Branch Management** - Manage multiple library branches
- **Book Copies** - Track book copies across different branches with status
- **Issue/Return System** - Issue books to users and track returns
- **Reservations** - Book reservation system with confirmation workflow

## 📋 Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
- **npm** (comes with Node.js)

## 🛠️ Installation & Setup

### Step 1: Install MySQL

1. Download and install MySQL from [https://dev.mysql.com/downloads/mysql/](https://dev.mysql.com/downloads/mysql/)
2. During installation, set a root password pass-Root(remember this!)
3. Start MySQL server

### Step 2: Create Database

Open MySQL command line or MySQL Workbench and run:

```sql
mysql -u root -p
```

Enter your password, then run the SQL script from `database/schema.sql`:

```sql
source /path/to/database/schema.sql
```

Or manually copy and paste the contents of `database/schema.sql` into MySQL.

This will:
- Create the `library_management` database
- Create all necessary tables with relationships
- Insert sample data for testing

### Step 3: Install Node.js Dependencies

Navigate to the project directory and run:

```bash
npm install
```

This will install:
- express (web framework)
- mysql2 (MySQL driver)
- cors (Cross-Origin Resource Sharing)
- body-parser (request parsing)
- dotenv (environment variables)

### Step 4: Configure Database Connection

Edit the `.env` file with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=library_management
DB_PORT=3306

PORT=3000
```

**Important:** Replace `your_mysql_password_here` with your actual MySQL root password!

### Step 5: Start the Server

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

You should see:
```
✅ Successfully connected to MySQL database
🚀 Server is running on http://localhost:3000
📊 API endpoints available at http://localhost:3000/api
```

### Step 6: Open the Application

Open your web browser and navigate to:

```
http://localhost:3000
```

## 📁 Project Structure

```
library-management-system/
├── config/
│   └── database.js          # MySQL connection configuration
├── database/
│   └── schema.sql           # Database schema and sample data
├── public/
│   ├── index.html           # Frontend HTML
│   └── app.js               # Frontend JavaScript (API calls)
├── server.js                # Express server and API routes
├── package.json             # Node.js dependencies
├── .env                     # Environment variables (database credentials)
└── README.md                # This file
```

## 🔌 API Endpoints

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Authors
- `GET /api/authors` - Get all authors
- `POST /api/authors` - Create new author
- `DELETE /api/authors/:id` - Delete author

### Publishers
- `GET /api/publishers` - Get all publishers
- `POST /api/publishers` - Create new publisher
- `DELETE /api/publishers/:id` - Delete publisher

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `DELETE /api/users/:id` - Delete user

### Branches
- `GET /api/branches` - Get all branches
- `POST /api/branches` - Create new branch
- `DELETE /api/branches/:id` - Delete branch

### Book Copies
- `GET /api/copies` - Get all book copies
- `POST /api/copies` - Create new copy
- `DELETE /api/copies/:id` - Delete copy

### Issues
- `GET /api/issues` - Get all issues
- `POST /api/issues` - Issue a book
- `PUT /api/issues/:id/return` - Return a book
- `DELETE /api/issues/:id` - Delete issue

### Reservations
- `GET /api/reservations` - Get all reservations
- `POST /api/reservations` - Create reservation
- `PUT /api/reservations/:id/confirm` - Confirm reservation
- `DELETE /api/reservations/:id` - Delete reservation

## 🗄️ Database Schema

### Tables:
1. **user** - Library users (members, librarians, admins)
2. **author** - Book authors
3. **publisher** - Publishers with addresses
4. **book** - Books with ISBN, publication year, publisher
5. **library_branch** - Library branches with addresses
6. **book_copy** - Physical copies of books at branches
7. **book_author** - Many-to-many relationship between books and authors
8. **issue** - Book issue records with dates
9. **reservation** - Book reservations with status

### Key Relationships:
- Books belong to Publishers (one-to-many)
- Books have Authors (many-to-many via book_author)
- Book Copies belong to Books and Branches
- Issues link Users to Book Copies
- Reservations link Users to Books

## 🎯 Usage Guide

### Adding a Book
1. Go to "Books" tab
2. Fill in book details (title, ISBN, year, publisher)
3. Click "Add Book"

### Issuing a Book
1. First add book copies in "Book Copies" tab
2. Go to "Issues" tab
3. Select user, available copy, and dates
4. Click "Issue Book"

### Returning a Book
1. Go to "Issues" tab
2. Find the active issue
3. Click "Return" button

### Creating Reservations
1. Go to "Reservations" tab
2. Select user and book
3. Set reservation date
4. Click "Create Reservation"

## 🔧 Troubleshooting

### Can't connect to database
- Check MySQL is running: `mysql.server status` (Mac) or check Services (Windows)
- Verify credentials in `.env` file
- Check MySQL port (default 3306)

### Port 3000 already in use
- Change PORT in `.env` file to another number (e.g., 3001)
- Or kill the process using port 3000

### CORS errors
- Make sure you're accessing via `http://localhost:3000`
- Don't use `file://` protocol

### Sample data not showing
- Check if database was created: `SHOW DATABASES;`
- Verify tables: `USE library_management; SHOW TABLES;`
- Check data: `SELECT * FROM book;`

## 🚀 Advanced Features

### Testing with Sample Data
The database comes pre-populated with:
- 5 Publishers
- 7 Authors
- 7 Books
- 5 Users
- 4 Library Branches
- 9 Book Copies
- 3 Issues
- 2 Reservations

### Search Functionality
Each section has a search bar that filters results in real-time.

### Real-time Updates
All tables automatically refresh after add/edit/delete operations.

## 📝 Future Enhancements

- User authentication and login
- Fine calculation for overdue books
- Email notifications
- Reports and analytics
- Book ratings and reviews
- Advanced search and filters
- Export data to PDF/Excel

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes.

## 💡 Tips

- Keep the server running while using the application
- Check browser console (F12) for any errors
- Use MySQL Workbench for database management
- Backup your database regularly

## 📞 Support

If you encounter any issues:
1. Check the console output for error messages
2. Verify all dependencies are installed
3. Ensure MySQL is running
4. Check `.env` configuration

---

**Happy Library Managing! 📚**