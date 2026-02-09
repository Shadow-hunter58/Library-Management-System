// API Base URL
const API_URL = 'http://localhost:3000/api';

// Tab switching
function showTab(tabName) {
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');

    // Load data when switching tabs
    if (tabName === 'dashboard') loadDashboard();
    if (tabName === 'books') loadBooks();
    if (tabName === 'authors') loadAuthors();
    if (tabName === 'publishers') loadPublishers();
    if (tabName === 'users') loadUsers();
    if (tabName === 'branches') loadBranches();
    if (tabName === 'copies') loadCopies();
    if (tabName === 'issues') loadIssues();
    if (tabName === 'reservations') loadReservations();
}

// Show alert
function showAlert(message, type = 'success') {
    const alert = document.getElementById('alert');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alert.style.display = 'block';
    
    setTimeout(() => {
        alert.style.display = 'none';
    }, 3000);
}

// Filter table
function filterTable(tableId, searchTerm) {
    const table = document.getElementById(tableId);
    const rows = table.getElementsByTagName('tr');
    
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const text = row.textContent.toLowerCase();
        
        if (text.includes(searchTerm.toLowerCase())) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    }
}

// ==================== DASHBOARD ====================
async function loadDashboard() {
    try {
        const response = await fetch(`${API_URL}/dashboard/stats`);
        const stats = await response.json();
        
        document.getElementById('totalBooks').textContent = stats.totalBooks;
        document.getElementById('totalUsers').textContent = stats.totalUsers;
        document.getElementById('activeIssues').textContent = stats.activeIssues;
        document.getElementById('totalBranches').textContent = stats.totalBranches;
    } catch (error) {
        console.error('Error loading dashboard:', error);
        showAlert('Error loading dashboard stats', 'danger');
    }
}

// ==================== BOOKS ====================
async function loadBooks() {
    try {
        const response = await fetch(`${API_URL}/books`);
        const books = await response.json();
        
        const tbody = document.getElementById('booksTable');
        if (books.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 30px; color: #999;">No books available</td></tr>';
            return;
        }
        
        tbody.innerHTML = books.map(book => `
            <tr>
                <td>${book.book_id}</td>
                <td>${book.title}</td>
                <td>${book.isbn || 'N/A'}</td>
                <td>${book.publication_year || 'N/A'}</td>
                <td>${book.publisher_name || 'N/A'}</td>
                <td>${book.authors || 'N/A'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-danger" onclick="deleteBook(${book.book_id})">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading books:', error);
        showAlert('Error loading books', 'danger');
    }
}

async function loadPublishersForDropdown() {
    try {
        const response = await fetch(`${API_URL}/publishers`);
        const publishers = await response.json();
        
        const select = document.getElementById('bookPublisherSelect');
        select.innerHTML = '<option value="">Select Publisher</option>' + 
            publishers.map(p => `<option value="${p.publisher_id}">${p.publisher_name}</option>`).join('');
    } catch (error) {
        console.error('Error loading publishers:', error);
    }
}

document.getElementById('bookForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        const response = await fetch(`${API_URL}/books`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: formData.get('title'),
                isbn: formData.get('isbn'),
                publication_year: formData.get('publication_year'),
                publisher_id: formData.get('publisher_id') || null
            })
        });
        
        const result = await response.json();
        showAlert(result.message);
        e.target.reset();
        loadBooks();
        loadDashboard();
    } catch (error) {
        showAlert('Error adding book', 'danger');
    }
});

async function deleteBook(id) {
    if (!confirm('Are you sure you want to delete this book?')) return;
    
    try {
        const response = await fetch(`${API_URL}/books/${id}`, { method: 'DELETE' });
        const result = await response.json();
        showAlert(result.message);
        loadBooks();
        loadDashboard();
    } catch (error) {
        showAlert('Error deleting book', 'danger');
    }
}

// ==================== AUTHORS ====================
async function loadAuthors() {
    try {
        const response = await fetch(`${API_URL}/authors`);
        const authors = await response.json();
        
        const tbody = document.getElementById('authorsTable');
        if (authors.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" style="text-align: center; padding: 30px; color: #999;">No authors available</td></tr>';
            return;
        }
        
        tbody.innerHTML = authors.map(author => `
            <tr>
                <td>${author.author_id}</td>
                <td>${author.author_name}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-danger" onclick="deleteAuthor(${author.author_id})">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading authors:', error);
        showAlert('Error loading authors', 'danger');
    }
}

document.getElementById('authorForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        const response = await fetch(`${API_URL}/authors`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ author_name: formData.get('author_name') })
        });
        
        const result = await response.json();
        showAlert(result.message);
        e.target.reset();
        loadAuthors();
    } catch (error) {
        showAlert('Error adding author', 'danger');
    }
});

async function deleteAuthor(id) {
    if (!confirm('Are you sure you want to delete this author?')) return;
    
    try {
        const response = await fetch(`${API_URL}/authors/${id}`, { method: 'DELETE' });
        const result = await response.json();
        showAlert(result.message);
        loadAuthors();
    } catch (error) {
        showAlert('Error deleting author', 'danger');
    }
}

// ==================== PUBLISHERS ====================
async function loadPublishers() {
    try {
        const response = await fetch(`${API_URL}/publishers`);
        const publishers = await response.json();
        
        const tbody = document.getElementById('publishersTable');
        if (publishers.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 30px; color: #999;">No publishers available</td></tr>';
            return;
        }
        
        tbody.innerHTML = publishers.map(pub => `
            <tr>
                <td>${pub.publisher_id}</td>
                <td>${pub.publisher_name}</td>
                <td>${pub.address || 'N/A'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-danger" onclick="deletePublisher(${pub.publisher_id})">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading publishers:', error);
        showAlert('Error loading publishers', 'danger');
    }
}

document.getElementById('publisherForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        const response = await fetch(`${API_URL}/publishers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                publisher_name: formData.get('publisher_name'),
                address: formData.get('address')
            })
        });
        
        const result = await response.json();
        showAlert(result.message);
        e.target.reset();
        loadPublishers();
        loadPublishersForDropdown();
    } catch (error) {
        showAlert('Error adding publisher', 'danger');
    }
});

async function deletePublisher(id) {
    if (!confirm('Are you sure you want to delete this publisher?')) return;
    
    try {
        const response = await fetch(`${API_URL}/publishers/${id}`, { method: 'DELETE' });
        const result = await response.json();
        showAlert(result.message);
        loadPublishers();
        loadPublishersForDropdown();
    } catch (error) {
        showAlert('Error deleting publisher', 'danger');
    }
}

// ==================== USERS ====================
async function loadUsers() {
    try {
        const response = await fetch(`${API_URL}/users`);
        const users = await response.json();
        
        const tbody = document.getElementById('usersTable');
        if (users.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 30px; color: #999;">No users available</td></tr>';
            return;
        }
        
        tbody.innerHTML = users.map(user => `
            <tr>
                <td>${user.user_id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="badge badge-info">${user.role}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.user_id})">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading users:', error);
        showAlert('Error loading users', 'danger');
    }
}

async function loadUsersForDropdown() {
    try {
        const response = await fetch(`${API_URL}/users`);
        const users = await response.json();
        
        // Update issue form
        const issueSelect = document.getElementById('issueUserSelect');
        issueSelect.innerHTML = '<option value="">Select User</option>' + 
            users.map(u => `<option value="${u.user_id}">${u.name}</option>`).join('');
        
        // Update reservation form
        const resSelect = document.getElementById('resUserSelect');
        resSelect.innerHTML = '<option value="">Select User</option>' + 
            users.map(u => `<option value="${u.user_id}">${u.name}</option>`).join('');
    } catch (error) {
        console.error('Error loading users:', error);
    }
}

document.getElementById('userForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: formData.get('name'),
                email: formData.get('email'),
                role: formData.get('role')
            })
        });
        
        const result = await response.json();
        showAlert(result.message);
        e.target.reset();
        loadUsers();
        loadUsersForDropdown();
        loadDashboard();
    } catch (error) {
        showAlert('Error adding user', 'danger');
    }
});

async function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
        const response = await fetch(`${API_URL}/users/${id}`, { method: 'DELETE' });
        const result = await response.json();
        showAlert(result.message);
        loadUsers();
        loadUsersForDropdown();
        loadDashboard();
    } catch (error) {
        showAlert('Error deleting user', 'danger');
    }
}

// ==================== BRANCHES ====================
async function loadBranches() {
    try {
        const response = await fetch(`${API_URL}/branches`);
        const branches = await response.json();
        
        const tbody = document.getElementById('branchesTable');
        if (branches.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 30px; color: #999;">No branches available</td></tr>';
            return;
        }
        
        tbody.innerHTML = branches.map(branch => `
            <tr>
                <td>${branch.branch_id}</td>
                <td>${branch.branch_name}</td>
                <td>${branch.address || 'N/A'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-danger" onclick="deleteBranch(${branch.branch_id})">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading branches:', error);
        showAlert('Error loading branches', 'danger');
    }
}

async function loadBranchesForDropdown() {
    try {
        const response = await fetch(`${API_URL}/branches`);
        const branches = await response.json();
        
        const select = document.getElementById('copyBranchSelect');
        select.innerHTML = '<option value="">Select Branch</option>' + 
            branches.map(b => `<option value="${b.branch_id}">${b.branch_name}</option>`).join('');
    } catch (error) {
        console.error('Error loading branches:', error);
    }
}

document.getElementById('branchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        const response = await fetch(`${API_URL}/branches`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                branch_name: formData.get('branch_name'),
                address: formData.get('address')
            })
        });
        
        const result = await response.json();
        showAlert(result.message);
        e.target.reset();
        loadBranches();
        loadBranchesForDropdown();
        loadDashboard();
    } catch (error) {
        showAlert('Error adding branch', 'danger');
    }
});

async function deleteBranch(id) {
    if (!confirm('Are you sure you want to delete this branch?')) return;
    
    try {
        const response = await fetch(`${API_URL}/branches/${id}`, { method: 'DELETE' });
        const result = await response.json();
        showAlert(result.message);
        loadBranches();
        loadBranchesForDropdown();
        loadDashboard();
    } catch (error) {
        showAlert('Error deleting branch', 'danger');
    }
}

// ==================== BOOK COPIES ====================
async function loadCopies() {
    try {
        const response = await fetch(`${API_URL}/copies`);
        const copies = await response.json();
        
        const tbody = document.getElementById('copiesTable');
        if (copies.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: #999;">No book copies available</td></tr>';
            return;
        }
        
        tbody.innerHTML = copies.map(copy => {
            const statusClass = copy.status === 'available' ? 'badge-success' : 
                               copy.status === 'issued' ? 'badge-warning' : 
                               copy.status === 'reserved' ? 'badge-info' : 'badge-danger';
            
            return `
                <tr>
                    <td>${copy.copy_id}</td>
                    <td>${copy.book_title || 'Unknown'}</td>
                    <td>${copy.branch_name || 'Unknown'}</td>
                    <td>${copy.no_of_copy}</td>
                    <td><span class="badge ${statusClass}">${copy.status}</span></td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn btn-sm btn-danger" onclick="deleteCopy(${copy.copy_id})">Delete</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    } catch (error) {
        console.error('Error loading copies:', error);
        showAlert('Error loading book copies', 'danger');
    }
}

async function loadBooksForDropdown() {
    try {
        const response = await fetch(`${API_URL}/books`);
        const books = await response.json();
        
        // Update copy form
        const copySelect = document.getElementById('copyBookSelect');
        copySelect.innerHTML = '<option value="">Select Book</option>' + 
            books.map(b => `<option value="${b.book_id}">${b.title}</option>`).join('');
        
        // Update reservation form
        const resSelect = document.getElementById('resBookSelect');
        resSelect.innerHTML = '<option value="">Select Book</option>' + 
            books.map(b => `<option value="${b.book_id}">${b.title}</option>`).join('');
    } catch (error) {
        console.error('Error loading books:', error);
    }
}

async function loadCopiesForDropdown() {
    try {
        const response = await fetch(`${API_URL}/copies`);
        const copies = await response.json();
        
        const select = document.getElementById('issueCopySelect');
        const availableCopies = copies.filter(c => c.status === 'available');
        
        select.innerHTML = '<option value="">Select Copy</option>' + 
            availableCopies.map(c => `<option value="${c.copy_id}">Copy #${c.copy_id} - ${c.book_title}</option>`).join('');
    } catch (error) {
        console.error('Error loading copies:', error);
    }
}

document.getElementById('copyForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        const response = await fetch(`${API_URL}/copies`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                book_id: formData.get('book_id'),
                branch_id: formData.get('branch_id'),
                no_of_copy: formData.get('no_of_copy'),
                status: formData.get('status')
            })
        });
        
        const result = await response.json();
        showAlert(result.message);
        e.target.reset();
        loadCopies();
        loadCopiesForDropdown();
    } catch (error) {
        showAlert('Error adding book copy', 'danger');
    }
});

async function deleteCopy(id) {
    if (!confirm('Are you sure you want to delete this copy?')) return;
    
    try {
        const response = await fetch(`${API_URL}/copies/${id}`, { method: 'DELETE' });
        const result = await response.json();
        showAlert(result.message);
        loadCopies();
        loadCopiesForDropdown();
    } catch (error) {
        showAlert('Error deleting copy', 'danger');
    }
}

// ==================== ISSUES ====================
async function loadIssues() {
    try {
        const response = await fetch(`${API_URL}/issues`);
        const issues = await response.json();
        
        const tbody = document.getElementById('issuesTable');
        if (issues.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 30px; color: #999;">No issues available</td></tr>';
            return;
        }
        
        tbody.innerHTML = issues.map(issue => {
            const status = issue.return_date ? 'Returned' : 'Active';
            const statusClass = issue.return_date ? 'badge-success' : 'badge-warning';
            
            return `
                <tr>
                    <td>${issue.issue_id}</td>
                    <td>${issue.user_name || 'Unknown'}</td>
                    <td>${issue.book_title || 'Unknown'} (Copy #${issue.copy_id})</td>
                    <td>${issue.issue_date}</td>
                    <td>${issue.due_date}</td>
                    <td>${issue.return_date || 'Not returned'}</td>
                    <td><span class="badge ${statusClass}">${status}</span></td>
                    <td>
                        <div class="action-buttons">
                            ${!issue.return_date ? `<button class="btn btn-sm btn-success" onclick="returnBook(${issue.issue_id})">Return</button>` : ''}
                            <button class="btn btn-sm btn-danger" onclick="deleteIssue(${issue.issue_id})">Delete</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    } catch (error) {
        console.error('Error loading issues:', error);
        showAlert('Error loading issues', 'danger');
    }
}

document.getElementById('issueForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        const response = await fetch(`${API_URL}/issues`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_id: formData.get('user_id'),
                copy_id: formData.get('copy_id'),
                issue_date: formData.get('issue_date'),
                due_date: formData.get('due_date')
            })
        });
        
        const result = await response.json();
        showAlert(result.message);
        e.target.reset();
        loadIssues();
        loadCopies();
        loadCopiesForDropdown();
        loadDashboard();
    } catch (error) {
        showAlert('Error issuing book', 'danger');
    }
});

async function returnBook(id) {
    try {
        const response = await fetch(`${API_URL}/issues/${id}/return`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ return_date: new Date().toISOString().split('T')[0] })
        });
        
        const result = await response.json();
        showAlert(result.message);
        loadIssues();
        loadCopies();
        loadCopiesForDropdown();
        loadDashboard();
    } catch (error) {
        showAlert('Error returning book', 'danger');
    }
}

async function deleteIssue(id) {
    if (!confirm('Are you sure you want to delete this issue?')) return;
    
    try {
        const response = await fetch(`${API_URL}/issues/${id}`, { method: 'DELETE' });
        const result = await response.json();
        showAlert(result.message);
        loadIssues();
        loadDashboard();
    } catch (error) {
        showAlert('Error deleting issue', 'danger');
    }
}

// ==================== RESERVATIONS ====================
async function loadReservations() {
    try {
        const response = await fetch(`${API_URL}/reservations`);
        const reservations = await response.json();
        
        const tbody = document.getElementById('reservationsTable');
        if (reservations.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: #999;">No reservations available</td></tr>';
            return;
        }
        
        tbody.innerHTML = reservations.map(res => {
            const statusClass = res.status === 'confirmed' ? 'badge-success' : 
                               res.status === 'pending' ? 'badge-warning' : 'badge-danger';
            
            return `
                <tr>
                    <td>${res.reservation_id}</td>
                    <td>${res.user_name || 'Unknown'}</td>
                    <td>${res.book_title || 'Unknown'}</td>
                    <td>${res.reservation_date}</td>
                    <td><span class="badge ${statusClass}">${res.status}</span></td>
                    <td>
                        <div class="action-buttons">
                            ${res.status === 'pending' ? `<button class="btn btn-sm btn-success" onclick="confirmReservation(${res.reservation_id})">Confirm</button>` : ''}
                            <button class="btn btn-sm btn-danger" onclick="deleteReservation(${res.reservation_id})">Delete</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    } catch (error) {
        console.error('Error loading reservations:', error);
        showAlert('Error loading reservations', 'danger');
    }
}

document.getElementById('reservationForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
        const response = await fetch(`${API_URL}/reservations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_id: formData.get('user_id'),
                book_id: formData.get('book_id'),
                reservation_date: formData.get('reservation_date'),
                status: formData.get('status')
            })
        });
        
        const result = await response.json();
        showAlert(result.message);
        e.target.reset();
        loadReservations();
    } catch (error) {
        showAlert('Error creating reservation', 'danger');
    }
});

async function confirmReservation(id) {
    try {
        const response = await fetch(`${API_URL}/reservations/${id}/confirm`, {
            method: 'PUT'
        });
        
        const result = await response.json();
        showAlert(result.message);
        loadReservations();
    } catch (error) {
        showAlert('Error confirming reservation', 'danger');
    }
}

async function deleteReservation(id) {
    if (!confirm('Are you sure you want to delete this reservation?')) return;
    
    try {
        const response = await fetch(`${API_URL}/reservations/${id}`, { method: 'DELETE' });
        const result = await response.json();
        showAlert(result.message);
        loadReservations();
    } catch (error) {
        showAlert('Error deleting reservation', 'danger');
    }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    // Set today's date as default
    document.querySelectorAll('input[type="date"]').forEach(input => {
        input.value = new Date().toISOString().split('T')[0];
    });
    
    // Load initial data
    loadDashboard();
    loadBooks();
    loadPublishersForDropdown();
    loadBooksForDropdown();
    loadBranchesForDropdown();
    loadUsersForDropdown();
    loadCopiesForDropdown();
});
