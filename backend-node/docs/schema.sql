DROP DATABASE IF EXISTS ecotrack;
CREATE DATABASE ecotrack;
USE ecotrack;

CREATE TABLE `users` (
  `id` bigint PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(255) UNIQUE NOT NULL,
  `phone_number` varchar(20) UNIQUE NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` ENUM ('VOLUNTEER', 'ADMIN', 'USER') NOT NULL DEFAULT 'USER',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE `garbage_reports` (
  `id` bigint PRIMARY KEY AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `category` ENUM ('PLASTIC', 'PAPER', 'GLASS', 'METAL', 'CARDBOARD', 'BIOLOGICAL') NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text,
  `location` point NOT NULL COMMENT 'MySQL POINT SRID 4326. X = longitude, Y = latitude.',
  `location_source` ENUM ('GPS', 'MANUAL') NOT NULL,
  `location_accuracy` float,
  `status` ENUM ('PENDING', 'APPROVED', 'RESOLVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE `report_images` (
  `id` bigint PRIMARY KEY AUTO_INCREMENT,
  `report_id` bigint NOT NULL,
  `image_path` varchar(500) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE `missions` (
  `mission_id` bigint PRIMARY KEY AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `title` varchar(150) NOT NULL,
  `description` text,
  `mission_date` datetime NOT NULL,
  `location` varchar(255),
  `capacity` int NOT NULL DEFAULT 0,
  `points` int NOT NULL DEFAULT 0,
  `status` varchar(30) NOT NULL DEFAULT 'Open',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE `mission_participants` (
  `participant_id` bigint PRIMARY KEY AUTO_INCREMENT,
  `mission_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  `status` varchar(30) NOT NULL DEFAULT 'joined',
  `joined_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE `evidence` (
  `evidence_id` bigint PRIMARY KEY AUTO_INCREMENT,
  `mission_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  `image_url` varchar(500),
  `description` text,
  `status` varchar(30) NOT NULL DEFAULT 'pending',
  `submitted_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `verified_at` TIMESTAMP NULL DEFAULT NULL
);

CREATE TABLE `points` (
  `point_id` bigint PRIMARY KEY AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `mission_id` bigint,
  `points` int NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX `idx_reports_user_id` ON `garbage_reports` (`user_id`);

CREATE INDEX `idx_images_report_id` ON `report_images` (`report_id`);

CREATE INDEX `idx_missions_user_id` ON `missions` (`user_id`);

-- Spatial index
CREATE SPATIAL INDEX idx_reports_location
ON garbage_reports (location);


-- Additional useful indexes
CREATE INDEX idx_participants_user_id
ON mission_participants (user_id);

CREATE INDEX idx_evidence_user_id
ON evidence (user_id);

CREATE INDEX idx_points_user_id
ON points (user_id);

ALTER TABLE `garbage_reports` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `report_images` ADD FOREIGN KEY (`report_id`) REFERENCES `garbage_reports` (`id`);

ALTER TABLE `mission_participants` ADD FOREIGN KEY (`mission_id`) REFERENCES `missions` (`mission_id`);

ALTER TABLE `mission_participants` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `missions` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `evidence` ADD FOREIGN KEY (`mission_id`) REFERENCES `missions` (`mission_id`);

ALTER TABLE `evidence` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `points` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `points` ADD FOREIGN KEY (`mission_id`) REFERENCES `missions` (`mission_id`);
