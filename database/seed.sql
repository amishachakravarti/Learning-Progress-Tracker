USE learning_tracker;

-- Insert sample learners
INSERT INTO learners (display_name, cohort)
VALUES
('Jordan Lee', 'Batch A'),
('Alex Morgan', 'Batch A'),
('Taylor Smith', 'Batch A');


-- Insert sample activities
INSERT INTO activities (title, topic, planned_hours)
VALUES
('React Basics', 'Frontend Development', 5),
('Node.js Fundamentals', 'Backend Development', 6),
('SQL Foundations', 'Database', 4),
('REST API Development', 'Backend Development', 8);


-- Assign activities to learners
INSERT INTO assignments (learner_id, activity_id, status)
VALUES
(1, 1, 'Completed'),
(1, 2, 'Not Started'),
(1, 3, 'Completed'),
(2, 1, 'Completed'),
(2, 4, 'In Progress'),
(3, 2, 'Not Started'),
(3, 1, 'Not Started');