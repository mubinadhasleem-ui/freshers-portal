USE freshers_portal;

INSERT INTO Users (name, email, password, role) VALUES
('Admin User', 'admin@college.edu', '$2a$10$8H1w6A7I5jQ3v6Xv7r2p6eYz2P1vJ9Jxv9xX2a2q5Y8F9bA7c2M9m', 'admin'),
('Student User', 'student@college.edu', '$2a$10$8H1w6A7I5jQ3v6Xv7r2p6eYz2P1vJ9Jxv9xX2a2q5Y8F9bA7c2M9m', 'student');

INSERT INTO Events (title, description, date, location) VALUES
('Freshers Welcome Bash', 'An evening of music, games, and campus orientation for new students.', '2026-08-10 18:00:00', 'Main Auditorium'),
('Tech Hackathon', 'A beginner-friendly coding challenge for first-year engineering students.', '2026-08-15 10:00:00', 'Innovation Lab');

INSERT INTO Complaints (userId, subject, description, status) VALUES
(2, 'Hostel allocation details missing', 'I have not received the hostel room allocation details yet.', 'pending'),
(2, 'Fee payment confirmation pending', 'My fee payment was successful but the confirmation is still missing.', 'pending');
