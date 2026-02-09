const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./config/database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// ==================== DASHBOARD API ====================
app.get('/api/dashboard/stats', async (req, res) => {
    try {
        const [books] = await db.query('SELECT COUNT(*) as count FROM book');
        const [users] = await db.query('SELECT COUNT(*) as count FROM user');
        const [issues] = await db.query('SELECT COUNT(*) as count FROM issue WHERE return_date IS NULL');
        const [branches] = await db.query('SELECT COUNT(*) as count FROM library_branch');

        res.json({
            totalBooks: books[0].count,
            totalUsers: users[0].count,
            activeIssues: issues[0].count,
            totalBranches: branches[0].count
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== BOOKS API ====================
app.get('/api/books', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT b.*, p.publisher_name,
                   GROUP_CONCAT(a.author_name SEPARATOR ', ') as authors
            FROM book b
            LEFT JOIN publisher p ON b.publisher_id = p.publisher_id
            LEFT JOIN book_author ba ON b.book_id = ba.book_id
            LEFT JOIN author a ON ba.author_id = a.author_id
            GROUP BY b.book_id
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/books/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM book WHERE book_id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/books', async (req, res) => {
    try {
        const { title, isbn, publication_year, publisher_id } = req.body;
        const [result] = await db.query(
            'INSERT INTO book (title, isbn, publication_year, publisher_id) VALUES (?, ?, ?, ?)',
            [title, isbn, publication_year, publisher_id]
        );
        res.status(201).json({ book_id: result.insertId, message: 'Book created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/books/:id', async (req, res) => {
    try {
        const { title, isbn, publication_year, publisher_id } = req.body;
        await db.query(
            'UPDATE book SET title = ?, isbn = ?, publication_year = ?, publisher_id = ? WHERE book_id = ?',
            [title, isbn, publication_year, publisher_id, req.params.id]
        );
        res.json({ message: 'Book updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/books/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM book WHERE book_id = ?', [req.params.id]);
        res.json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== AUTHORS API ====================
app.get('/api/authors', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM author');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/authors', async (req, res) => {
    try {
        const { author_name } = req.body;
        const [result] = await db.query('INSERT INTO author (author_name) VALUES (?)', [author_name]);
        res.status(201).json({ author_id: result.insertId, message: 'Author created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/authors/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM author WHERE author_id = ?', [req.params.id]);
        res.json({ message: 'Author deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== PUBLISHERS API ====================
app.get('/api/publishers', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM publisher');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/publishers', async (req, res) => {
    try {
        const { publisher_name, address } = req.body;
        const [result] = await db.query(
            'INSERT INTO publisher (publisher_name, address) VALUES (?, ?)',
            [publisher_name, address]
        );
        res.status(201).json({ publisher_id: result.insertId, message: 'Publisher created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/publishers/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM publisher WHERE publisher_id = ?', [req.params.id]);
        res.json({ message: 'Publisher deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== USERS API ====================
app.get('/api/users', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM user');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/users', async (req, res) => {
    try {
        const { name, email, role } = req.body;
        const [result] = await db.query(
            'INSERT INTO user (name, email, role) VALUES (?, ?, ?)',
            [name, email, role]
        );
        res.status(201).json({ user_id: result.insertId, message: 'User created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/users/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM user WHERE user_id = ?', [req.params.id]);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== BRANCHES API ====================
app.get('/api/branches', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM library_branch');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/branches', async (req, res) => {
    try {
        const { branch_name, address } = req.body;
        const [result] = await db.query(
            'INSERT INTO library_branch (branch_name, address) VALUES (?, ?)',
            [branch_name, address]
        );
        res.status(201).json({ branch_id: result.insertId, message: 'Branch created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/branches/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM library_branch WHERE branch_id = ?', [req.params.id]);
        res.json({ message: 'Branch deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== BOOK COPIES API ====================
app.get('/api/copies', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT bc.*, b.title as book_title, lb.branch_name
            FROM book_copy bc
            LEFT JOIN book b ON bc.book_id = b.book_id
            LEFT JOIN library_branch lb ON bc.branch_id = lb.branch_id
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/copies', async (req, res) => {
    try {
        const { book_id, branch_id, no_of_copy, status } = req.body;
        const [result] = await db.query(
            'INSERT INTO book_copy (book_id, branch_id, no_of_copy, status) VALUES (?, ?, ?, ?)',
            [book_id, branch_id, no_of_copy, status]
        );
        res.status(201).json({ copy_id: result.insertId, message: 'Book copy created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/copies/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM book_copy WHERE copy_id = ?', [req.params.id]);
        res.json({ message: 'Copy deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== ISSUES API ====================
app.get('/api/issues', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT i.*, u.name as user_name, b.title as book_title, bc.copy_id
            FROM issue i
            LEFT JOIN user u ON i.user_id = u.user_id
            LEFT JOIN book_copy bc ON i.copy_id = bc.copy_id
            LEFT JOIN book b ON bc.book_id = b.book_id
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/issues', async (req, res) => {
    try {
        const { user_id, copy_id, issue_date, due_date } = req.body;
        
        // Update copy status to issued
        await db.query('UPDATE book_copy SET status = ? WHERE copy_id = ?', ['issued', copy_id]);
        
        const [result] = await db.query(
            'INSERT INTO issue (user_id, copy_id, issue_date, due_date) VALUES (?, ?, ?, ?)',
            [user_id, copy_id, issue_date, due_date]
        );
        res.status(201).json({ issue_id: result.insertId, message: 'Book issued successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/issues/:id/return', async (req, res) => {
    try {
        const { return_date } = req.body;
        
        // Get copy_id from issue
        const [issue] = await db.query('SELECT copy_id FROM issue WHERE issue_id = ?', [req.params.id]);
        
        if (issue.length > 0) {
            // Update issue with return date
            await db.query('UPDATE issue SET return_date = ? WHERE issue_id = ?', [return_date, req.params.id]);
            
            // Update copy status to available
            await db.query('UPDATE book_copy SET status = ? WHERE copy_id = ?', ['available', issue[0].copy_id]);
        }
        
        res.json({ message: 'Book returned successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/issues/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM issue WHERE issue_id = ?', [req.params.id]);
        res.json({ message: 'Issue deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== RESERVATIONS API ====================
app.get('/api/reservations', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT r.*, u.name as user_name, b.title as book_title
            FROM reservation r
            LEFT JOIN user u ON r.user_id = u.user_id
            LEFT JOIN book b ON r.book_id = b.book_id
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/reservations', async (req, res) => {
    try {
        const { user_id, book_id, reservation_date, status } = req.body;
        const [result] = await db.query(
            'INSERT INTO reservation (user_id, book_id, reservation_date, status) VALUES (?, ?, ?, ?)',
            [user_id, book_id, reservation_date, status]
        );
        res.status(201).json({ reservation_id: result.insertId, message: 'Reservation created successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/reservations/:id/confirm', async (req, res) => {
    try {
        await db.query('UPDATE reservation SET status = ? WHERE reservation_id = ?', ['confirmed', req.params.id]);
        res.json({ message: 'Reservation confirmed successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/reservations/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM reservation WHERE reservation_id = ?', [req.params.id]);
        res.json({ message: 'Reservation deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
});
