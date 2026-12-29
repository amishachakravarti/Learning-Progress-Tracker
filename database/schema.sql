CREATE DATABASE IF NOT EXISTS learning_tracker;

USE learning_tracker;

CREATE TABLE IF NOT EXISTS learners (
    id INT AUTO_INCREMENT PRIMARY KEY,
    display_name VARCHAR(100) NOT NULL,
    cohort VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    topic VARCHAR(100) NOT NULL,
    planned_hours INT NOT NULL,
    CHECK (planned_hours > 0)
);

CREATE TABLE IF NOT EXISTS assignments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    learner_id INT NOT NULL,
    activity_id INT NOT NULL,

    status ENUM(
        'Not Started',
        'In Progress',
        'Completed'
    ) NOT NULL DEFAULT 'Not Started',

    FOREIGN KEY (learner_id)
        REFERENCES learners(id),

    FOREIGN KEY (activity_id)
        REFERENCES activities(id),

    UNIQUE (learner_id, activity_id)
);