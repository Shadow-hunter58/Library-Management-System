-- Library Management System Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS library_management;
USE library_management;

-- User table
CREATE TABLE user (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    role VARCHAR(50) DEFAULT 'member',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Author table
CREATE TABLE author (
    author_id INT PRIMARY KEY AUTO_INCREMENT,
    author_name VARCHAR(255) NOT NULL
);

-- Publisher table
CREATE TABLE publisher (
    publisher_id INT PRIMARY KEY AUTO_INCREMENT,
    publisher_name VARCHAR(255) NOT NULL,
    address VARCHAR(500)
);

-- Book table
CREATE TABLE book (
    book_id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(500) NOT NULL,
    isbn VARCHAR(50),
    publication_year INT,
    publisher_id INT,
    FOREIGN KEY (publisher_id) REFERENCES publisher(publisher_id) ON DELETE SET NULL
);

-- Library Branch table
CREATE TABLE library_branch (
    branch_id INT PRIMARY KEY AUTO_INCREMENT,
    branch_name VARCHAR(255) NOT NULL,
    address VARCHAR(500)
);

-- Book Copy table
CREATE TABLE book_copy (
    copy_id INT PRIMARY KEY AUTO_INCREMENT,
    no_of_copy INT DEFAULT 1,
    book_id INT,
    branch_id INT,
    status VARCHAR(50) DEFAULT 'available',
    FOREIGN KEY (book_id) REFERENCES book(book_id) ON DELETE CASCADE,
    FOREIGN KEY (branch_id) REFERENCES library_branch(branch_id) ON DELETE CASCADE
);

-- Book-Author junction table (many-to-many relationship)
CREATE TABLE book_author (
    book_id INT,
    author_id INT,
    PRIMARY KEY (book_id, author_id),
    FOREIGN KEY (book_id) REFERENCES book(book_id) ON DELETE CASCADE,
    FOREIGN KEY (author_id) REFERENCES author(author_id) ON DELETE CASCADE
);

-- Issue table
CREATE TABLE issue (
    issue_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    copy_id INT,
    issue_date DATE NOT NULL,
    due_date DATE NOT NULL,
    return_date DATE,
    FOREIGN KEY (user_id) REFERENCES user(user_id) ON DELETE CASCADE,
    FOREIGN KEY (copy_id) REFERENCES book_copy(copy_id) ON DELETE CASCADE
);

-- Reservation table
CREATE TABLE reservation (
    reservation_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    book_id INT,
    reservation_date DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    FOREIGN KEY (user_id) REFERENCES user(user_id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES book(book_id) ON DELETE CASCADE
);

-- Insert sample data

-- Publishers
INSERT INTO publisher (publisher_name, address) VALUES
('Penguin Random House', 'New York, NY'),
('HarperCollins', 'London, UK'),
('Simon & Schuster', 'New York, NY'),
('Macmillan Publishers', 'London, UK'),
('Hachette Book Group', 'New York, NY');

-- Authors
INSERT INTO author (author_name) VALUES
('J.K. Rowling'),
('George R.R. Martin'),
('Stephen King'),
('Agatha Christie'),
('Dan Brown'),
('J.R.R. Tolkien'),
('Jane Austen');

-- Users
INSERT INTO user (name, email, role) VALUES
('John Doe', 'john.doe@example.com', 'member'),
('Jane Smith', 'jane.smith@example.com', 'librarian'),
('Alice Johnson', 'alice.j@example.com', 'member'),
('Bob Wilson', 'bob.w@example.com', 'admin'),
('Carol White', 'carol.white@example.com', 'member');

-- Books
INSERT INTO book (title, isbn, publication_year, publisher_id) VALUES
('Harry Potter and the Philosopher''s Stone', '978-0747532699', 1997, 1),
('A Game of Thrones', '978-0553103540', 1996, 2),
('The Shining', '978-0385121675', 1977, 3),
('Murder on the Orient Express', '978-0062693662', 1934, 2),
('The Da Vinci Code', '978-0307474278', 2003, 1),
('The Lord of the Rings', '978-0544003415', 1954, 4),
('Pride and Prejudice', '978-0141439518', 1813, 1);

-- Book-Author relationships
INSERT INTO book_author (book_id, author_id) VALUES
(1, 1), -- Harry Potter by J.K. Rowling
(2, 2), -- Game of Thrones by George R.R. Martin
(3, 3), -- The Shining by Stephen King
(4, 4), -- Murder on Orient Express by Agatha Christie
(5, 5), -- Da Vinci Code by Dan Brown
(6, 6), -- Lord of the Rings by J.R.R. Tolkien
(7, 7); -- Pride and Prejudice by Jane Austen

-- Library Branches
INSERT INTO library_branch (branch_name, address) VALUES
('Central Library', '123 Main St, City Center'),
('East Branch', '456 East Ave, East District'),
('West Branch', '789 West Blvd, West Side'),
('North Branch', '321 North Rd, North Quarter');

-- Book Copies
INSERT INTO book_copy (no_of_copy, book_id, branch_id, status) VALUES
(5, 1, 1, 'available'),
(3, 1, 2, 'available'),
(4, 2, 1, 'available'),
(2, 2, 3, 'available'),
(3, 3, 2, 'available'),
(2, 4, 1, 'available'),
(5, 5, 1, 'available'),
(3, 6, 3, 'available'),
(4, 7, 2, 'available');

-- Issues
INSERT INTO issue (user_id, copy_id, issue_date, due_date, return_date) VALUES
(1, 1, '2026-02-01', '2026-02-15', NULL),
(3, 4, '2026-02-05', '2026-02-19', NULL),
(5, 7, '2026-01-28', '2026-02-11', '2026-02-10');

-- Reservations
INSERT INTO reservation (user_id, book_id, reservation_date, status) VALUES
(2, 1, '2026-02-08', 'pending'),
(4, 5, '2026-02-07', 'confirmed');
