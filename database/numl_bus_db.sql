CREATE DATABASE IF NOT EXISTS `numl_bus_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `numl_bus_db`;


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
DROP TABLE IF EXISTS `Announcement`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Announcement` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `body` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `targetRole` enum('STUDENT','DRIVER','ADMIN') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `publishedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `expiresAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `Announcement` WRITE;
/*!40000 ALTER TABLE `Announcement` DISABLE KEYS */;
INSERT INTO `Announcement` VALUES ('seed-announcement-1','Fall semester registration open','Please keep your bus card ready when you board.','STUDENT',0,'2026-12-12 19:13:19.602','2026-11-23 11:15:00.000','2026-12-12 19:13:19.602','2026-12-12 19:13:19.602'),('seed-announcement-2','Route R-02 diversion tomorrow','Please check your route and departure time before each trip.','DRIVER',1,'2026-12-12 19:13:19.604','2027-01-14 11:45:00.000','2026-12-12 19:13:19.604','2026-12-12 19:13:19.604'),('seed-announcement-3','Bus cards renewal reminder','Please keep your bus card ready when you board.',NULL,1,'2026-12-12 19:13:19.607',NULL,'2026-12-12 19:13:19.607','2026-12-12 19:13:19.607'),('seed-announcement-4','Holiday schedule','Please keep your bus card ready when you board.','STUDENT',1,'2026-10-16 07:00:00.000','2026-12-14 13:00:00.000','2026-12-12 19:13:19.612','2026-12-12 19:13:19.612'),('seed-announcement-5','New stop at Gulgasht','Please keep your bus card ready when you board.',NULL,1,'2026-08-28 10:00:00.000','2027-01-27 04:00:00.000','2026-12-12 19:13:19.614','2026-12-12 19:13:19.614'),('seed-announcement-6','Fee voucher deadline','Please keep your bus card ready when you board.','STUDENT',1,'2026-12-12 19:13:19.616','2027-01-14 03:00:00.000','2026-12-12 19:13:19.616','2026-12-12 19:13:19.616');
/*!40000 ALTER TABLE `Announcement` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `AppAccount`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `AppAccount` (
  `userId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `emailVerifiedAt` datetime(3) DEFAULT NULL,
  `pendingEmail` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `totpSecret` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `totpEnabledAt` datetime(3) DEFAULT NULL,
  `totpLastStep` int DEFAULT NULL,
  `recoveryCodes` json DEFAULT NULL,
  `sessionsValidAfter` datetime(3) DEFAULT NULL,
  `locale` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `timeZone` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `theme` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prefs` json DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `AppAccount` WRITE;
/*!40000 ALTER TABLE `AppAccount` DISABLE KEYS */;
/*!40000 ALTER TABLE `AppAccount` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `AppAttachment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `AppAttachment` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `key` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `size` int NOT NULL,
  `mime` varchar(127) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `kind` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `uploaderId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `entity` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `recordId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `messageId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `stage` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `field` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `width` int DEFAULT NULL,
  `height` int DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `AppAttachment_key_key` (`key`),
  KEY `AppAttachment_entity_recordId_idx` (`entity`,`recordId`),
  KEY `AppAttachment_messageId_idx` (`messageId`),
  KEY `AppAttachment_stage_idx` (`stage`),
  KEY `AppAttachment_uploaderId_createdAt_idx` (`uploaderId`,`createdAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `AppAttachment` WRITE;
/*!40000 ALTER TABLE `AppAttachment` DISABLE KEYS */;
/*!40000 ALTER TABLE `AppAttachment` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `AppOutbox`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `AppOutbox` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `channel` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `to` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `toUserId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `subject` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `text` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `html` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `template` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `provider` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `attempts` int NOT NULL DEFAULT '0',
  `nextAttemptAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `sentAt` datetime(3) DEFAULT NULL,
  `error` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `AppOutbox_status_nextAttemptAt_idx` (`status`,`nextAttemptAt`),
  KEY `AppOutbox_toUserId_createdAt_idx` (`toUserId`,`createdAt`),
  KEY `AppOutbox_to_createdAt_idx` (`to`,`createdAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `AppOutbox` WRITE;
/*!40000 ALTER TABLE `AppOutbox` DISABLE KEYS */;
/*!40000 ALTER TABLE `AppOutbox` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `AppSavedView`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `AppSavedView` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `entity` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(80) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `ownerId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `workspaceId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `shared` tinyint(1) NOT NULL DEFAULT '0',
  `query` json NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `AppSavedView_entity_ownerId_idx` (`entity`,`ownerId`),
  KEY `AppSavedView_entity_workspaceId_shared_idx` (`entity`,`workspaceId`,`shared`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `AppSavedView` WRITE;
/*!40000 ALTER TABLE `AppSavedView` DISABLE KEYS */;
/*!40000 ALTER TABLE `AppSavedView` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `AppSecurityEvent`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `AppSecurityEvent` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `actorId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `kind` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `ip` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `data` json DEFAULT NULL,
  `at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `AppSecurityEvent_userId_at_idx` (`userId`,`at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `AppSecurityEvent` WRITE;
/*!40000 ALTER TABLE `AppSecurityEvent` DISABLE KEYS */;
/*!40000 ALTER TABLE `AppSecurityEvent` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `AppSequence`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `AppSequence` (
  `name` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` int NOT NULL DEFAULT '0',
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `AppSequence` WRITE;
/*!40000 ALTER TABLE `AppSequence` DISABLE KEYS */;
INSERT INTO `AppSequence` VALUES ('busCard',8,'2026-12-12 19:13:19.165'),('busIssue',14,'2026-12-12 19:13:19.461'),('complaint',14,'2026-12-12 19:13:19.599'),('feeVoucher',14,'2026-12-12 19:13:18.834'),('maintenanceLog',21,'2026-12-12 19:13:19.125'),('transportApplication',14,'2026-12-12 19:13:18.762'),('trip',15,'2026-12-12 19:16:22.650');
/*!40000 ALTER TABLE `AppSequence` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `AppSession`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `AppSession` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `jti` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `userAgent` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ip` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `lastSeenAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `endedAt` datetime(3) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `AppSession_jti_key` (`jti`),
  KEY `AppSession_userId_endedAt_idx` (`userId`,`endedAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `AppSession` WRITE;
/*!40000 ALTER TABLE `AppSession` DISABLE KEYS */;
/*!40000 ALTER TABLE `AppSession` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `AppToken`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `AppToken` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `kind` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenHash` char(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `data` json DEFAULT NULL,
  `attempts` int NOT NULL DEFAULT '0',
  `expiresAt` datetime(3) NOT NULL,
  `usedAt` datetime(3) DEFAULT NULL,
  `createdById` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `AppToken_tokenHash_key` (`tokenHash`),
  KEY `AppToken_kind_email_idx` (`kind`,`email`),
  KEY `AppToken_userId_idx` (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `AppToken` WRITE;
/*!40000 ALTER TABLE `AppToken` DISABLE KEYS */;
/*!40000 ALTER TABLE `AppToken` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `AuditLog`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `AuditLog` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `actor` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `action` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `entity` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `beforeState` json DEFAULT NULL,
  `afterState` json DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `AuditLog` WRITE;
/*!40000 ALTER TABLE `AuditLog` DISABLE KEYS */;
INSERT INTO `AuditLog` VALUES ('seed-audit-log-1',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.635','2026-12-12 19:13:19.635'),('seed-audit-log-10',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.646','2026-12-12 19:13:19.646'),('seed-audit-log-11',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.647','2026-12-12 19:13:19.647'),('seed-audit-log-12',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.649','2026-12-12 19:13:19.649'),('seed-audit-log-13',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.650','2026-12-12 19:13:19.650'),('seed-audit-log-14',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.650','2026-12-12 19:13:19.650'),('seed-audit-log-15',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.651','2026-12-12 19:13:19.651'),('seed-audit-log-16',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.652','2026-12-12 19:13:19.652'),('seed-audit-log-17',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.652','2026-12-12 19:13:19.652'),('seed-audit-log-18',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.653','2026-12-12 19:13:19.653'),('seed-audit-log-19',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.654','2026-12-12 19:13:19.654'),('seed-audit-log-2',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.636','2026-12-12 19:13:19.636'),('seed-audit-log-20',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.655','2026-12-12 19:13:19.655'),('seed-audit-log-21',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.656','2026-12-12 19:13:19.656'),('seed-audit-log-3',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.638','2026-12-12 19:13:19.638'),('seed-audit-log-4',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.640','2026-12-12 19:13:19.640'),('seed-audit-log-5',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.642','2026-12-12 19:13:19.642'),('seed-audit-log-6',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.643','2026-12-12 19:13:19.643'),('seed-audit-log-7',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.644','2026-12-12 19:13:19.644'),('seed-audit-log-8',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.645','2026-12-12 19:13:19.645'),('seed-audit-log-9',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.645','2026-12-12 19:13:19.645');
/*!40000 ALTER TABLE `AuditLog` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `Bus`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Bus` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `busNumber` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `registrationPlate` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `make` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `model` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `year` int NOT NULL,
  `capacity` int NOT NULL,
  `seatsUsed` int NOT NULL DEFAULT '0',
  `insuranceExpiry` date DEFAULT NULL,
  `lastServiceDate` date DEFAULT NULL,
  `notes` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `underMaintenanceAt` datetime(3) DEFAULT NULL,
  `activeAt` datetime(3) DEFAULT NULL,
  `inactiveAt` datetime(3) DEFAULT NULL,
  `retiredAt` datetime(3) DEFAULT NULL,
  `lastTripAt` datetime(3) DEFAULT NULL,
  `state` enum('ACTIVE','INACTIVE','UNDER_MAINTENANCE','RETIRED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Bus_busNumber_key` (`busNumber`),
  UNIQUE KEY `Bus_registrationPlate_key` (`registrationPlate`),
  KEY `Bus_state_idx` (`state`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `Bus` WRITE;
/*!40000 ALTER TABLE `Bus` DISABLE KEYS */;
INSERT INTO `Bus` VALUES ('cmxkslu6o001v6vgn22fqqfo2','NUML-001','MNA-1401','Hino','AK',2023,52,0,'2027-01-23','2026-08-22','Demonstration record',NULL,NULL,NULL,NULL,'2026-12-12 19:16:22.658','ACTIVE','2026-12-12 19:13:18.864','2026-12-12 19:16:22.659'),('cmxkslu6u001x6vgnpgbfzuz1','NUML-002','MNA-1414','Hino','AK',2020,52,2,'2027-01-18','2026-10-26','Demonstration record',NULL,NULL,'2026-12-02 13:30:00.000',NULL,NULL,'INACTIVE','2026-12-12 19:13:18.870','2026-12-12 19:13:42.188'),('cmxkslu70001z6vgngd75gqsh','NUML-003','MNA-1427','Isuzu','NQR',2021,52,1,'2026-11-28','2026-10-17','Demonstration record','2026-11-11 13:00:00.000',NULL,NULL,NULL,'2026-09-21 07:30:00.000','UNDER_MAINTENANCE','2026-12-12 19:13:18.876','2026-12-12 19:13:42.233'),('cmxkslu7500216vgngo5szr2c','NUML-004','MNA-1440','Daewoo','BH117',2017,52,1,'2027-01-11','2026-11-18','Demonstration record',NULL,NULL,NULL,NULL,'2026-09-28 10:00:00.000','ACTIVE','2026-12-12 19:13:18.881','2026-12-12 19:13:42.246'),('cmxkslu7a00236vgnyzj33qgb','NUML-005','MNA-1453','Hino','RK',2015,52,1,NULL,'2026-10-23','Demonstration record',NULL,NULL,'2026-11-23 07:00:00.000',NULL,'2026-10-15 06:30:00.000','INACTIVE','2026-12-12 19:13:18.886','2026-12-12 19:13:42.254'),('cmxkslu7e00256vgncqlc64sl','NUML-006','MNA-1466','Toyota','Coaster',2015,29,0,NULL,NULL,'Demonstration record','2026-11-03 10:00:00.000',NULL,NULL,NULL,'2026-11-04 11:45:00.000','UNDER_MAINTENANCE','2026-12-12 19:13:18.890','2026-12-12 19:13:18.890'),('cmxkslu7h00276vgnquzga67t','NUML-007','MNA-1479','Hino','AK',2020,52,0,NULL,NULL,'Demonstration record',NULL,NULL,NULL,'2026-11-29 05:00:00.000','2026-10-07 11:15:00.000','RETIRED','2026-12-12 19:13:18.893','2026-12-12 19:13:18.893'),('cmxkslu7k00296vgn4ufktav8','NUML-008','MNA-1492','Hino','AK',2016,52,2,'2027-01-27','2026-11-20','Demonstration record',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-12-12 19:13:18.896','2026-12-12 19:13:42.278'),('cmxkslu7n002b6vgnln85p33v','NUML-009','MNA-1505','Isuzu','NQR',2025,52,0,NULL,'2026-12-03','Demonstration record',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-12-12 19:13:18.899','2026-12-12 19:13:18.899'),('cmxkslu7p002d6vgn8be4kznx','NUML-010','MNA-1518','Daewoo','BH117',2024,52,1,'2026-12-26','2026-11-10','Demonstration record',NULL,NULL,'2026-10-19 06:00:00.000',NULL,'2026-10-09 11:45:00.000','INACTIVE','2026-12-12 19:13:18.901','2026-12-12 19:13:42.288'),('cmxkslu7r002f6vgnlbwrlnbc','NUML-011','MNA-1531','Hino','RK',2024,52,0,'2027-01-12','2026-09-09','Demonstration record','2026-12-05 10:00:00.000',NULL,NULL,NULL,'2026-10-03 11:30:00.000','UNDER_MAINTENANCE','2026-12-12 19:13:18.904','2026-12-12 19:13:18.904'),('cmxkslu7y002h6vgnsmx35s51','NUML-012','MNA-1544','Toyota','Coaster',2020,29,0,'2027-01-23','2026-09-30','Demonstration record',NULL,NULL,NULL,NULL,'2026-09-28 09:00:00.000','ACTIVE','2026-12-12 19:13:18.910','2026-12-12 19:13:18.910');
/*!40000 ALTER TABLE `Bus` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `BusCard`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `BusCard` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `applicationId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `studentId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `busId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `routeId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `qrCode` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `validFrom` date NOT NULL DEFAULT (curdate()),
  `validUntil` date NOT NULL,
  `suspensionReason` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `revocationReason` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `suspendedAt` datetime(3) DEFAULT NULL,
  `activeAt` datetime(3) DEFAULT NULL,
  `revokedAt` datetime(3) DEFAULT NULL,
  `expiredAt` datetime(3) DEFAULT NULL,
  `stateNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `state` enum('ACTIVE','SUSPENDED','REVOKED','EXPIRED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `BusCard_reference_key` (`reference`),
  UNIQUE KEY `BusCard_studentId_key` (`studentId`),
  UNIQUE KEY `BusCard_qrCode_key` (`qrCode`),
  KEY `BusCard_applicationId_idx` (`applicationId`),
  KEY `BusCard_busId_idx` (`busId`),
  KEY `BusCard_routeId_idx` (`routeId`),
  KEY `BusCard_state_idx` (`state`),
  CONSTRAINT `BusCard_applicationId_fkey` FOREIGN KEY (`applicationId`) REFERENCES `TransportApplication` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `BusCard_busId_fkey` FOREIGN KEY (`busId`) REFERENCES `Bus` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `BusCard_routeId_fkey` FOREIGN KEY (`routeId`) REFERENCES `Route` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `BusCard_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `Student` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `BusCard` WRITE;
/*!40000 ALTER TABLE `BusCard` DISABLE KEYS */;
INSERT INTO `BusCard` VALUES ('cmxkslue3003i6vgnn9d0v7sg','BC-00001','seed-transport-application-1','cmxkslty2000b6vgn67buxpa1','cmxkslu7p002d6vgn8be4kznx','cmxkslu0r00116vgn1e5g2cyj','BUS-1001','2026-09-28','2027-01-23',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-12-12 19:13:19.131','2026-12-12 19:13:19.131'),('cmxkslue8003k6vgn143r455b','BC-00002','seed-transport-application-2','cmxksltyg000d6vgnrze1ua7p','cmxkslu7k00296vgn4ufktav8','cmxkslu0h000v6vgngr26ob5d','BUS-1002','2026-12-12','2027-01-03',NULL,NULL,'2026-11-05 04:30:00.000',NULL,NULL,NULL,NULL,'SUSPENDED','2026-12-12 19:13:19.136','2026-12-12 19:13:19.136'),('cmxkslueg003m6vgn2546ej5x','BC-00003','seed-transport-application-3','cmxksltyo000f6vgnby1dudcc','cmxkslu7a00236vgnyzj33qgb','cmxkslu0d000t6vgnrxz74g26','BUS-1003','2026-08-31','2027-01-02',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-12-12 19:13:19.144','2026-12-12 19:13:19.144'),('cmxksluel003o6vgn8djyny9t','BC-00004','seed-transport-application-10','cmxksltyu000h6vgn8741j8om','cmxkslu7k00296vgn4ufktav8','cmxkslu0l000x6vgn2t18cpe3','BUS-1004','2026-10-11','2027-01-15',NULL,NULL,'2026-10-24 08:15:00.000',NULL,NULL,NULL,NULL,'SUSPENDED','2026-12-12 19:13:19.149','2026-12-12 19:13:19.149'),('cmxksluep003q6vgn8bgbisnw','BC-00005','seed-transport-application-12','cmxksltyz000j6vgnqn1fj6de','cmxkslu7500216vgngo5szr2c','cmxkslu07000r6vgn75k7dky7','BUS-1005','2026-09-20','2026-11-26',NULL,NULL,NULL,NULL,'2026-11-24 07:00:00.000',NULL,NULL,'REVOKED','2026-12-12 19:13:19.153','2026-12-12 19:13:19.153'),('cmxkslueu003s6vgnah1xgk74','BC-00006','seed-transport-application-1','cmxksltz4000l6vgnsj6zxav4','cmxkslu70001z6vgngd75gqsh','cmxkslu0r00116vgn1e5g2cyj','BUS-1006','2026-12-12','2027-01-25',NULL,NULL,NULL,NULL,NULL,'2026-11-25 05:45:00.000',NULL,'EXPIRED','2026-12-12 19:13:19.158','2026-12-12 19:13:19.158'),('cmxksluey003u6vgnyydhatob','BC-00007','seed-transport-application-2','cmxksltz8000n6vgnb7yz1i16','cmxkslu6u001x6vgnpgbfzuz1','cmxkslu0h000v6vgngr26ob5d','BUS-1007','2026-12-12','2027-01-16',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-12-12 19:13:19.162','2026-12-12 19:13:19.162'),('cmxksluf1003w6vgnv3tqu7jf','BC-00008','seed-transport-application-8','cmxksltze000p6vgnx16n1bo2','cmxkslu6u001x6vgnpgbfzuz1','cmxkslu07000r6vgn75k7dky7','BUS-1008','2026-09-26','2027-01-19',NULL,NULL,'2026-12-12 19:15:33.748',NULL,NULL,NULL,'suspend this card','SUSPENDED','2026-12-12 19:13:19.165','2026-12-12 19:15:33.749');
/*!40000 ALTER TABLE `BusCard` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `BusDriverAssignment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `BusDriverAssignment` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `busId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `driverId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `assignedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `removedAt` datetime(3) DEFAULT NULL,
  `notes` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `BusDriverAssignment_busId_idx` (`busId`),
  KEY `BusDriverAssignment_driverId_idx` (`driverId`),
  CONSTRAINT `BusDriverAssignment_busId_fkey` FOREIGN KEY (`busId`) REFERENCES `Bus` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `BusDriverAssignment_driverId_fkey` FOREIGN KEY (`driverId`) REFERENCES `Driver` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `BusDriverAssignment` WRITE;
/*!40000 ALTER TABLE `BusDriverAssignment` DISABLE KEYS */;
INSERT INTO `BusDriverAssignment` VALUES ('seed-bus-driver-assignment-1','cmxkslu7h00276vgnquzga67t','cmxkslu83002j6vgndkpmdxhe','2026-12-12 19:13:18.953',NULL,'Sent the details over by email. Nothing more needed for now.','2026-12-12 19:13:18.953','2026-12-12 19:13:18.953'),('seed-bus-driver-assignment-10','cmxkslu7n002b6vgnln85p33v','cmxkslu8n002w6vgn1wmsx093','2026-12-12 19:13:18.971',NULL,'Double-checked with the manager. Sent the details over by email.','2026-12-12 19:13:18.971','2026-12-12 19:13:18.971'),('seed-bus-driver-assignment-11','cmxkslu7a00236vgnyzj33qgb','cmxkslu8f002t6vgnggae170g','2026-12-12 19:13:18.973',NULL,'Asked about weekend times. Raised it at the weekly catch-up.','2026-12-12 19:13:18.973','2026-12-12 19:13:18.973'),('seed-bus-driver-assignment-12','cmxkslu7a00236vgnyzj33qgb','cmxkslu8g002u6vgnevlnn9qt','2026-12-12 19:13:18.975',NULL,NULL,'2026-12-12 19:13:18.975','2026-12-12 19:13:18.975'),('seed-bus-driver-assignment-13','cmxkslu7e00256vgncqlc64sl','cmxkslu83002j6vgndkpmdxhe','2026-12-12 19:13:18.977',NULL,'Raised it at the weekly catch-up. Sent the details over by email.','2026-12-12 19:13:18.977','2026-12-12 19:13:18.977'),('seed-bus-driver-assignment-14','cmxkslu7500216vgngo5szr2c','cmxkslu8f002t6vgnggae170g','2026-11-05 04:30:00.000',NULL,'Best reached after five. Keen to hear about anything new.','2026-12-12 19:13:18.979','2026-12-12 19:13:18.979'),('seed-bus-driver-assignment-2','cmxkslu7h00276vgnquzga67t','cmxkslu86002l6vgngcazfjyc','2026-10-13 03:00:00.000',NULL,'Flagged for a quick look on Thursday. Follow up next week.','2026-12-12 19:13:18.959','2026-12-12 19:13:18.959'),('seed-bus-driver-assignment-3','cmxkslu7k00296vgn4ufktav8','cmxkslu86002l6vgngcazfjyc','2026-12-12 19:13:18.961',NULL,'Asked about weekend times. Nothing more needed for now.','2026-12-12 19:13:18.961','2026-12-12 19:13:18.961'),('seed-bus-driver-assignment-4','cmxkslu7500216vgngo5szr2c','cmxkslu8j002v6vgnx8xp84yv','2026-12-12 19:13:18.964',NULL,NULL,'2026-12-12 19:13:18.964','2026-12-12 19:13:18.964'),('seed-bus-driver-assignment-5','cmxkslu7n002b6vgnln85p33v','cmxkslu8g002u6vgnevlnn9qt','2026-11-16 13:45:00.000',NULL,NULL,'2026-12-12 19:13:18.966','2026-12-12 19:13:18.966'),('seed-bus-driver-assignment-6','cmxkslu6o001v6vgn22fqqfo2','cmxkslu88002n6vgnvyb94o23','2026-12-12 19:13:18.966',NULL,'Flagged for a quick look on Thursday. Double-checked with the manager.','2026-12-12 19:13:18.966','2026-12-12 19:13:18.966'),('seed-bus-driver-assignment-7','cmxkslu7n002b6vgnln85p33v','cmxkslu8c002q6vgne70vngmf','2026-12-12 19:13:18.968',NULL,'Sent the details over by email. Asked about weekend times.','2026-12-12 19:13:18.968','2026-12-12 19:13:18.968'),('seed-bus-driver-assignment-8','cmxkslu7a00236vgnyzj33qgb','cmxkslu88002n6vgnvyb94o23','2026-12-12 19:13:18.969',NULL,NULL,'2026-12-12 19:13:18.969','2026-12-12 19:13:18.969'),('seed-bus-driver-assignment-9','cmxkslu7a00236vgnyzj33qgb','cmxkslu87002m6vgnh3hoxed0','2026-10-22 04:45:00.000',NULL,'Keen to hear about anything new. Asked about weekend times.','2026-12-12 19:13:18.969','2026-12-12 19:13:18.969');
/*!40000 ALTER TABLE `BusDriverAssignment` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `BusIssue`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `BusIssue` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `busId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tripId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `driverId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `issueType` enum('BREAKDOWN','ACCIDENT','DELAY','ROUTE_DEVIATION','DRIVER_ABSENT','OTHER') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `locationLat` double DEFAULT NULL,
  `locationLng` double DEFAULT NULL,
  `resolutionNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `inProgressAt` datetime(3) DEFAULT NULL,
  `resolvedAt` datetime(3) DEFAULT NULL,
  `closedAt` datetime(3) DEFAULT NULL,
  `stateNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `state` enum('OPEN','IN_PROGRESS','RESOLVED','CLOSED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'OPEN',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `BusIssue_reference_key` (`reference`),
  KEY `BusIssue_busId_idx` (`busId`),
  KEY `BusIssue_tripId_idx` (`tripId`),
  KEY `BusIssue_driverId_idx` (`driverId`),
  KEY `BusIssue_locationLat_locationLng_idx` (`locationLat`,`locationLng`),
  KEY `BusIssue_state_idx` (`state`),
  CONSTRAINT `BusIssue_busId_fkey` FOREIGN KEY (`busId`) REFERENCES `Bus` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `BusIssue_driverId_fkey` FOREIGN KEY (`driverId`) REFERENCES `Driver` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `BusIssue_tripId_fkey` FOREIGN KEY (`tripId`) REFERENCES `Trip` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `BusIssue` WRITE;
/*!40000 ALTER TABLE `BusIssue` DISABLE KEYS */;
INSERT INTO `BusIssue` VALUES ('seed-bus-issue-1','ISS-00001','cmxkslu6o001v6vgn22fqqfo2','seed-trip-10','cmxkslu83002j6vgndkpmdxhe','OTHER','Rear door lock needs attention.',30.22678,71.47785,NULL,NULL,NULL,NULL,NULL,'OPEN','2026-12-12 19:13:19.284','2026-12-12 19:13:19.284'),('seed-bus-issue-10','ISS-00010','cmxkslu7p002d6vgn8be4kznx','seed-trip-4','cmxkslu8b002p6vgngrus8p3v','BREAKDOWN','Engine overheated near Chungi No 6. Students moved to the next bus.',30.22678,71.47785,NULL,'2026-11-08 12:45:00.000',NULL,NULL,NULL,'IN_PROGRESS','2026-12-12 19:13:19.364','2026-12-12 19:13:19.364'),('seed-bus-issue-11','ISS-00011','cmxkslu7a00236vgnyzj33qgb','seed-trip-6','cmxkslu85002k6vgn8zhmwxj7','BREAKDOWN','Engine overheated near Chungi No 6. Students moved to the next bus.',30.22678,71.47785,NULL,NULL,'2026-10-26 03:15:00.000',NULL,NULL,'RESOLVED','2026-12-12 19:13:19.392','2026-12-12 19:13:19.392'),('seed-bus-issue-12','ISS-00012','cmxkslu7n002b6vgnln85p33v','seed-trip-4','cmxkslu85002k6vgn8zhmwxj7','OTHER','Rear door lock needs attention.',30.22678,71.47785,NULL,NULL,NULL,NULL,NULL,'OPEN','2026-12-12 19:13:19.426','2026-12-12 19:13:19.426'),('seed-bus-issue-13','ISS-00013','cmxkslu7p002d6vgn8be4kznx','seed-trip-13','cmxkslu83002j6vgndkpmdxhe','DRIVER_ABSENT','Driver on sick leave. A replacement is needed.',30.22678,71.47785,NULL,'2026-11-11 09:15:00.000',NULL,NULL,NULL,'IN_PROGRESS','2026-12-12 19:13:19.435','2026-12-12 19:13:19.435'),('seed-bus-issue-14','ISS-00014','cmxkslu7a00236vgnyzj33qgb','seed-trip-14','cmxkslu8n002w6vgn1wmsx093','BREAKDOWN','Engine overheated near Chungi No 6. Students moved to the next bus.',30.22678,71.47785,NULL,NULL,'2026-11-25 06:15:00.000',NULL,NULL,'RESOLVED','2026-12-12 19:13:19.463','2026-12-12 19:13:19.463'),('seed-bus-issue-2','ISS-00002','cmxkslu7a00236vgnyzj33qgb','seed-trip-7','cmxkslu8n002w6vgn1wmsx093','OTHER','Rear door lock needs attention.',30.22678,71.47785,NULL,'2026-10-29 12:45:00.000',NULL,NULL,NULL,'IN_PROGRESS','2026-12-12 19:13:19.288','2026-12-12 19:13:19.288'),('seed-bus-issue-3','ISS-00003','cmxkslu7k00296vgn4ufktav8','seed-trip-8','cmxkslu87002m6vgnh3hoxed0','OTHER','Rear door lock needs attention.',30.22678,71.47785,NULL,NULL,'2026-12-03 08:30:00.000',NULL,NULL,'RESOLVED','2026-12-12 19:13:19.291','2026-12-12 19:13:19.291'),('seed-bus-issue-4','ISS-00004','cmxkslu6o001v6vgn22fqqfo2','seed-trip-13','cmxkslu88002n6vgnvyb94o23','OTHER','Rear door lock needs attention.',30.22678,71.47785,NULL,NULL,NULL,NULL,NULL,'OPEN','2026-12-12 19:13:19.294','2026-12-12 19:13:19.294'),('seed-bus-issue-5','ISS-00005','cmxkslu7y002h6vgnsmx35s51','seed-trip-14','cmxkslu8n002w6vgn1wmsx093','OTHER','Rear door lock needs attention.',30.22678,71.47785,NULL,'2026-12-03 09:15:00.000',NULL,NULL,NULL,'IN_PROGRESS','2026-12-12 19:13:19.296','2026-12-12 19:13:19.296'),('seed-bus-issue-6','ISS-00006','cmxkslu7k00296vgn4ufktav8','seed-trip-13','cmxkslu83002j6vgndkpmdxhe','BREAKDOWN','Engine overheated near Chungi No 6. Students moved to the next bus.',30.22678,71.47785,NULL,NULL,'2026-11-15 09:15:00.000',NULL,NULL,'RESOLVED','2026-12-12 19:13:19.300','2026-12-12 19:13:19.300'),('seed-bus-issue-7','ISS-00007','cmxkslu7e00256vgncqlc64sl','seed-trip-5','cmxkslu8d002r6vgn8c361d3j','DRIVER_ABSENT','Driver on sick leave. A replacement is needed.',30.22678,71.47785,NULL,NULL,'2026-11-07 08:30:00.000','2026-11-08 13:45:00.000',NULL,'CLOSED','2026-12-12 19:13:19.304','2026-12-12 19:13:19.304'),('seed-bus-issue-8','ISS-00008','cmxkslu7n002b6vgnln85p33v','seed-trip-13','cmxkslu85002k6vgn8zhmwxj7','BREAKDOWN','Engine overheated near Chungi No 6. Students moved to the next bus.',30.22678,71.47785,NULL,NULL,NULL,NULL,NULL,'OPEN','2026-12-12 19:13:19.307','2026-12-12 19:13:19.307'),('seed-bus-issue-9','ISS-00009','cmxkslu6o001v6vgn22fqqfo2','seed-trip-7','cmxkslu8a002o6vgntxsjm9d7','DRIVER_ABSENT','Driver on sick leave. A replacement is needed.',30.22678,71.47785,NULL,NULL,NULL,NULL,NULL,'OPEN','2026-12-12 19:13:19.315','2026-12-12 19:13:19.315');
/*!40000 ALTER TABLE `BusIssue` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `BusRouteAssignment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `BusRouteAssignment` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `busId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `routeId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `assignedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `removedAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `BusRouteAssignment_busId_idx` (`busId`),
  KEY `BusRouteAssignment_routeId_idx` (`routeId`),
  CONSTRAINT `BusRouteAssignment_busId_fkey` FOREIGN KEY (`busId`) REFERENCES `Bus` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `BusRouteAssignment_routeId_fkey` FOREIGN KEY (`routeId`) REFERENCES `Route` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `BusRouteAssignment` WRITE;
/*!40000 ALTER TABLE `BusRouteAssignment` DISABLE KEYS */;
INSERT INTO `BusRouteAssignment` VALUES ('seed-bus-route-assignment-1','cmxkslu7p002d6vgn8be4kznx','cmxkslu07000r6vgn75k7dky7','2026-12-12 19:13:18.982',NULL,'2026-12-12 19:13:18.982','2026-12-12 19:13:18.982'),('seed-bus-route-assignment-10','cmxkslu70001z6vgngd75gqsh','cmxkslu0d000t6vgnrxz74g26','2026-12-12 19:13:18.996',NULL,'2026-12-12 19:13:18.996','2026-12-12 19:13:18.996'),('seed-bus-route-assignment-11','cmxkslu70001z6vgngd75gqsh','cmxkslu0o000z6vgn3wf0iu7f','2026-12-12 19:13:18.997',NULL,'2026-12-12 19:13:18.997','2026-12-12 19:13:18.997'),('seed-bus-route-assignment-12','cmxkslu7y002h6vgnsmx35s51','cmxkslu0r00116vgn1e5g2cyj','2026-12-12 19:13:18.998',NULL,'2026-12-12 19:13:18.998','2026-12-12 19:13:18.998'),('seed-bus-route-assignment-13','cmxkslu7e00256vgncqlc64sl','cmxkslu07000r6vgn75k7dky7','2026-10-11 10:15:00.000',NULL,'2026-12-12 19:13:19.000','2026-12-12 19:13:19.000'),('seed-bus-route-assignment-14','cmxkslu6o001v6vgn22fqqfo2','cmxkslu0h000v6vgngr26ob5d','2026-12-12 19:13:19.001',NULL,'2026-12-12 19:13:19.001','2026-12-12 19:13:19.001'),('seed-bus-route-assignment-2','cmxkslu7p002d6vgn8be4kznx','cmxkslu0o000z6vgn3wf0iu7f','2026-12-12 19:13:18.984',NULL,'2026-12-12 19:13:18.984','2026-12-12 19:13:18.984'),('seed-bus-route-assignment-3','cmxkslu6o001v6vgn22fqqfo2','cmxkslu0d000t6vgnrxz74g26','2026-12-12 19:13:18.984',NULL,'2026-12-12 19:13:18.984','2026-12-12 19:13:18.984'),('seed-bus-route-assignment-4','cmxkslu7a00236vgnyzj33qgb','cmxkslu07000r6vgn75k7dky7','2026-09-05 11:15:00.000',NULL,'2026-12-12 19:13:18.985','2026-12-12 19:13:18.985'),('seed-bus-route-assignment-5','cmxkslu7500216vgngo5szr2c','cmxkslu0h000v6vgngr26ob5d','2026-09-21 13:15:00.000',NULL,'2026-12-12 19:13:18.986','2026-12-12 19:13:18.986'),('seed-bus-route-assignment-6','cmxkslu7500216vgngo5szr2c','cmxkslu0h000v6vgngr26ob5d','2026-08-23 04:45:00.000',NULL,'2026-12-12 19:13:18.988','2026-12-12 19:13:18.988'),('seed-bus-route-assignment-7','cmxkslu7k00296vgn4ufktav8','cmxkslu07000r6vgn75k7dky7','2026-11-10 06:15:00.000',NULL,'2026-12-12 19:13:18.990','2026-12-12 19:13:18.990'),('seed-bus-route-assignment-8','cmxkslu7n002b6vgnln85p33v','cmxkslu0h000v6vgngr26ob5d','2026-09-24 07:15:00.000',NULL,'2026-12-12 19:13:18.991','2026-12-12 19:13:18.991'),('seed-bus-route-assignment-9','cmxkslu7h00276vgnquzga67t','cmxkslu0o000z6vgn3wf0iu7f','2026-10-20 10:45:00.000',NULL,'2026-12-12 19:13:18.993','2026-12-12 19:13:18.993');
/*!40000 ALTER TABLE `BusRouteAssignment` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `ChatConversation`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ChatConversation` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `kind` varchar(8) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(120) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `directKey` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `entity` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `recordId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdById` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `lastMessageAt` timestamp(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `lastMessageId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `ChatConversation_directKey_key` (`directKey`),
  UNIQUE KEY `ChatConversation_entity_recordId_key` (`entity`,`recordId`),
  KEY `ChatConversation_lastMessageAt_idx` (`lastMessageAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `ChatConversation` WRITE;
/*!40000 ALTER TABLE `ChatConversation` DISABLE KEYS */;
/*!40000 ALTER TABLE `ChatConversation` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `ChatMember`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ChatMember` (
  `conversationId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(8) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'MEMBER',
  `joinedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `leftAt` datetime(3) DEFAULT NULL,
  `lastReadAt` timestamp(3) NULL DEFAULT NULL,
  `mutedUntil` datetime(3) DEFAULT NULL,
  PRIMARY KEY (`conversationId`,`userId`),
  KEY `ChatMember_userId_leftAt_idx` (`userId`,`leftAt`),
  CONSTRAINT `ChatMember_conversationId_fkey` FOREIGN KEY (`conversationId`) REFERENCES `ChatConversation` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `ChatMember` WRITE;
/*!40000 ALTER TABLE `ChatMember` DISABLE KEYS */;
/*!40000 ALTER TABLE `ChatMember` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `ChatMessage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ChatMessage` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `conversationId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `senderId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `kind` varchar(8) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'TEXT',
  `body` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `meta` json DEFAULT NULL,
  `replyToId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `editedAt` datetime(3) DEFAULT NULL,
  `deletedAt` datetime(3) DEFAULT NULL,
  `clientId` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` timestamp(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `ChatMessage_conversationId_senderId_clientId_key` (`conversationId`,`senderId`,`clientId`),
  KEY `ChatMessage_conversationId_createdAt_idx` (`conversationId`,`createdAt`),
  CONSTRAINT `ChatMessage_conversationId_fkey` FOREIGN KEY (`conversationId`) REFERENCES `ChatConversation` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `ChatMessage` WRITE;
/*!40000 ALTER TABLE `ChatMessage` DISABLE KEYS */;
/*!40000 ALTER TABLE `ChatMessage` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `ChatReaction`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ChatReaction` (
  `messageId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `emoji` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`messageId`,`userId`,`emoji`),
  CONSTRAINT `ChatReaction_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `ChatMessage` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `ChatReaction` WRITE;
/*!40000 ALTER TABLE `ChatReaction` DISABLE KEYS */;
/*!40000 ALTER TABLE `ChatReaction` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `Complaint`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Complaint` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `studentId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `subject` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `attachment` json DEFAULT NULL,
  `resolutionNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `inProgressAt` datetime(3) DEFAULT NULL,
  `resolvedAt` datetime(3) DEFAULT NULL,
  `closedAt` datetime(3) DEFAULT NULL,
  `stateNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `state` enum('OPEN','IN_PROGRESS','RESOLVED','CLOSED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'OPEN',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Complaint_reference_key` (`reference`),
  KEY `Complaint_studentId_idx` (`studentId`),
  KEY `Complaint_state_idx` (`state`),
  CONSTRAINT `Complaint_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `Student` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `Complaint` WRITE;
/*!40000 ALTER TABLE `Complaint` DISABLE KEYS */;
INSERT INTO `Complaint` VALUES ('seed-complaint-1','CMP-00001','cmxkslty2000b6vgn67buxpa1','Bus was late at Chungi No 9','Bus was late at Chungi No 9. Please look into it.',NULL,NULL,NULL,NULL,NULL,NULL,'OPEN','2026-12-12 19:13:19.491','2026-12-12 19:13:19.491'),('seed-complaint-10','CMP-00010','cmxkslty2000b6vgn67buxpa1','Bus did not stop at Gol Bagh','Bus did not stop at Gol Bagh. Please look into it.',NULL,NULL,'2026-11-10 11:30:00.000',NULL,NULL,NULL,'IN_PROGRESS','2026-12-12 19:13:19.568','2026-12-12 19:13:19.568'),('seed-complaint-11','CMP-00011','cmxksltyg000d6vgnrze1ua7p','Seats are damaged','Seats are damaged. Please look into it.',NULL,NULL,NULL,'2026-11-18 07:15:00.000',NULL,NULL,'RESOLVED','2026-12-12 19:13:19.582','2026-12-12 19:13:19.582'),('seed-complaint-12','CMP-00012','cmxksltyz000j6vgnqn1fj6de','Overcrowded in the morning','Overcrowded in the morning. Please look into it.',NULL,NULL,NULL,NULL,NULL,NULL,'OPEN','2026-12-12 19:13:19.594','2026-12-12 19:13:19.594'),('seed-complaint-13','CMP-00013','cmxkslty2000b6vgn67buxpa1','Driver left before departure time','Driver left before departure time. Please look into it.',NULL,NULL,'2026-11-11 07:30:00.000',NULL,NULL,NULL,'IN_PROGRESS','2026-12-12 19:13:19.597','2026-12-12 19:13:19.597'),('seed-complaint-14','CMP-00014','cmxkslty2000b6vgn67buxpa1','Bus card not scanning at the door','Bus card not scanning at the door. Please look into it.',NULL,NULL,NULL,'2026-11-28 11:45:00.000',NULL,NULL,'RESOLVED','2026-12-12 19:13:19.599','2026-12-12 19:13:19.599'),('seed-complaint-2','CMP-00002','cmxksltz8000n6vgnb7yz1i16','Air conditioning not working','Air conditioning not working. Please look into it.',NULL,NULL,'2026-12-10 08:30:00.000',NULL,NULL,NULL,'IN_PROGRESS','2026-12-12 19:13:19.506','2026-12-12 19:13:19.506'),('seed-complaint-3','CMP-00003','cmxksltyz000j6vgnqn1fj6de','Bus did not stop at Gol Bagh','Bus did not stop at Gol Bagh. Please look into it.',NULL,NULL,NULL,'2026-11-04 11:15:00.000',NULL,NULL,'RESOLVED','2026-12-12 19:13:19.527','2026-12-12 19:13:19.527'),('seed-complaint-4','CMP-00004','cmxkslty2000b6vgn67buxpa1','Seats are damaged','Seats are damaged. Please look into it.',NULL,NULL,NULL,NULL,NULL,NULL,'OPEN','2026-12-12 19:13:19.533','2026-12-12 19:13:19.533'),('seed-complaint-5','CMP-00005','cmxksltyg000d6vgnrze1ua7p','Overcrowded in the morning','Overcrowded in the morning. Please look into it.',NULL,NULL,'2026-11-13 07:15:00.000',NULL,NULL,NULL,'IN_PROGRESS','2026-12-12 19:13:19.535','2026-12-12 19:13:19.535'),('seed-complaint-6','CMP-00006','cmxksltze000p6vgnx16n1bo2','Driver left before departure time','Driver left before departure time. Please look into it.',NULL,NULL,NULL,'2026-11-06 11:00:00.000',NULL,NULL,'RESOLVED','2026-12-12 19:13:19.542','2026-12-12 19:13:19.542'),('seed-complaint-7','CMP-00007','cmxkslty2000b6vgn67buxpa1','Bus card not scanning at the door','Bus card not scanning at the door. Please look into it.',NULL,NULL,NULL,'2026-11-07 05:30:00.000','2026-11-08 07:15:00.000',NULL,'CLOSED','2026-12-12 19:13:19.547','2026-12-12 19:13:19.547'),('seed-complaint-8','CMP-00008','cmxksltyz000j6vgnqn1fj6de','Bus was late at Chungi No 9','Bus was late at Chungi No 9. Please look into it.',NULL,NULL,NULL,NULL,NULL,NULL,'OPEN','2026-12-12 19:13:19.550','2026-12-12 19:13:19.550'),('seed-complaint-9','CMP-00009','cmxksltyo000f6vgnby1dudcc','Air conditioning not working','Air conditioning not working. Please look into it.',NULL,NULL,NULL,NULL,NULL,NULL,'OPEN','2026-12-12 19:13:19.561','2026-12-12 19:13:19.561');
/*!40000 ALTER TABLE `Complaint` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `Driver`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Driver` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `firstName` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `lastName` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `licenseNumber` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `licenseExpiry` date NOT NULL,
  `experience` int DEFAULT NULL,
  `profilePhoto` json DEFAULT NULL,
  `isAvailable` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Driver_email_key` (`email`),
  UNIQUE KEY `Driver_employeeId_key` (`employeeId`),
  UNIQUE KEY `Driver_licenseNumber_key` (`licenseNumber`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `Driver` WRITE;
/*!40000 ALTER TABLE `Driver` DISABLE KEYS */;
INSERT INTO `Driver` VALUES ('cmxkslu83002j6vgndkpmdxhe','Muhammad','Aslam','sorenmacaulay@bustrackr.dev','DRV-001','+92 300 5550130','MN-2014-4100','2026-12-28',4,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-1-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-1-0.svg\"}',1,'2026-12-12 19:13:18.915','2026-12-12 19:13:18.915'),('cmxkslu85002k6vgn8zhmwxj7','Ghulam','Mustafa','claravargas@example.com','DRV-002','+92 300 5550131','MN-2015-4137','2027-01-24',5,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-2-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-2-0.svg\"}',1,'2026-12-12 19:13:18.917','2026-12-12 19:13:18.917'),('cmxkslu86002l6vgngcazfjyc','Abdul','Rehman','nadiahughes@example.com','DRV-003','+92 300 5550132','MN-2016-4174','2027-01-21',6,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-3-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-3-0.svg\"}',1,'2026-12-12 19:13:18.918','2026-12-12 19:13:18.918'),('cmxkslu87002m6vgnh3hoxed0','Riaz','Hussain','avapark@example.com','DRV-004','+92 300 5550133','MN-2017-4211','2027-01-12',7,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-4-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-4-0.svg\"}',1,'2026-12-12 19:13:18.919','2026-12-12 19:13:18.919'),('cmxkslu88002n6vgnvyb94o23','Muhammad','Sajid','meisato@example.com','DRV-005','+92 300 5550134','MN-2018-4248','2027-01-20',8,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-5-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-5-0.svg\"}',1,'2026-12-12 19:13:18.920','2026-12-12 19:13:18.920'),('cmxkslu8a002o6vgntxsjm9d7','Nasir','Mehmood','marcusfischer@example.com','DRV-006','+92 300 5550135','MN-2019-4285','2026-12-16',9,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-6-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-6-0.svg\"}',1,'2026-12-12 19:13:18.922','2026-12-12 19:13:18.922'),('cmxkslu8b002p6vgngrus8p3v','Allah','Ditta','kwamechen@example.com','DRV-007','+92 300 5550136','MN-2020-4322','2026-11-26',10,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-7-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-7-0.svg\"}',1,'2026-12-12 19:13:18.923','2026-12-12 19:13:18.923'),('cmxkslu8c002q6vgne70vngmf','Shahid','Iqbal','felipeadeyemi@example.com','DRV-008','+92 300 5550137','MN-2021-4359','2026-12-15',11,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-8-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-8-0.svg\"}',1,'2026-12-12 19:13:18.924','2026-12-12 19:13:18.924'),('cmxkslu8d002r6vgn8c361d3j','Muhammad','Akram','samuelmalik@example.com','DRV-009','+92 300 5550138','MN-2014-4396','2027-01-27',12,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-9-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-9-0.svg\"}',1,'2026-12-12 19:13:18.925','2026-12-12 19:13:18.925'),('cmxkslu8e002s6vgnwuex6k76','Tanveer','Abbas','yararahman@example.com','DRV-010','+92 300 5550139','MN-2015-4433','2027-01-16',13,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-10-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-10-0.svg\"}',1,'2026-12-12 19:13:18.926','2026-12-12 19:13:18.926'),('cmxkslu8f002t6vgnggae170g','Imran','Khan','yusufcosta@example.com','DRV-011','+92 300 5550140','MN-2016-4470','2026-12-26',14,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-11-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-11-0.svg\"}',0,'2026-12-12 19:13:18.927','2026-12-12 19:13:18.927'),('cmxkslu8g002u6vgnevlnn9qt','Zafar','Iqbal','bilalibrahim@example.com','DRV-012','+92 300 5550141','MN-2017-4507','2027-01-19',15,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-12-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-12-0.svg\"}',1,'2026-12-12 19:13:18.928','2026-12-12 19:13:18.928'),('cmxkslu8j002v6vgnx8xp84yv','Muhammad','Yousaf','gracezhou@example.com','DRV-013','+92 300 5550142','MN-2018-4544','2027-01-22',16,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-13-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-13-0.svg\"}',1,'2026-12-12 19:13:18.931','2026-12-12 19:13:18.931'),('cmxkslu8n002w6vgn1wmsx093','Khalid','Javed','ethanibrahim@example.com','DRV-014','+92 300 5550143','MN-2019-4581','2027-01-17',17,'{\"url\": \"/demo/photo/bustrackr-Driver-profilePhoto-14-0.svg\", \"name\": \"bustrackr-Driver-profilePhoto-14-0.svg\"}',1,'2026-12-12 19:13:18.935','2026-12-12 19:13:18.935');
/*!40000 ALTER TABLE `Driver` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `EmergencyContact`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `EmergencyContact` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `studentId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `relationship` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `altPhone` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `EmergencyContact_studentId_idx` (`studentId`),
  CONSTRAINT `EmergencyContact_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `Student` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `EmergencyContact` WRITE;
/*!40000 ALTER TABLE `EmergencyContact` DISABLE KEYS */;
INSERT INTO `EmergencyContact` VALUES ('seed-emergency-contact-1','cmxkslty2000b6vgn67buxpa1','Tariq Ahmed','Father','+92 300 5550170','+447700910000',1,'2026-12-12 19:13:18.609','2026-12-12 19:13:18.609'),('seed-emergency-contact-10','cmxkslty2000b6vgn67buxpa1','Samina Rasheed','Mother','+92 300 5550179','+447700910333',1,'2026-12-12 19:13:18.624','2026-12-12 19:13:18.624'),('seed-emergency-contact-11','cmxksltz4000l6vgnsj6zxav4','Liaqat Ali','Father','+92 300 5550180','+447700910370',1,'2026-12-12 19:13:18.624','2026-12-12 19:13:18.624'),('seed-emergency-contact-12','cmxksltyz000j6vgnqn1fj6de','Hina Liaqat','Sister','+92 300 5550181','+447700910407',1,'2026-12-12 19:13:18.625','2026-12-12 19:13:18.625'),('seed-emergency-contact-13','cmxkslty2000b6vgn67buxpa1','Malik Riaz','Father','+92 300 5550182',NULL,1,'2026-12-12 19:13:18.626','2026-12-12 19:13:18.626'),('seed-emergency-contact-14','cmxksltyg000d6vgnrze1ua7p','Raza Hussain','Father','+92 300 5550183','+447700910481',1,'2026-12-12 19:13:18.627','2026-12-12 19:13:18.627'),('seed-emergency-contact-2','cmxksltyu000h6vgn8741j8om','Saima Tariq','Mother','+92 300 5550171','+447700910037',1,'2026-12-12 19:13:18.612','2026-12-12 19:13:18.612'),('seed-emergency-contact-3','cmxksltz4000l6vgnsj6zxav4','Khalid Mehmood','Father','+92 300 5550172','+447700910074',1,'2026-12-12 19:13:18.614','2026-12-12 19:13:18.614'),('seed-emergency-contact-4','cmxkslty2000b6vgn67buxpa1','Nasreen Akhtar','Mother','+92 300 5550173','+447700910111',1,'2026-12-12 19:13:18.616','2026-12-12 19:13:18.616'),('seed-emergency-contact-5','cmxksltyz000j6vgnqn1fj6de','Hamza Khalid','Brother','+92 300 5550174','+447700910148',0,'2026-12-12 19:13:18.617','2026-12-12 19:13:18.617'),('seed-emergency-contact-6','cmxkslty2000b6vgn67buxpa1','Noor Muhammad','Father','+92 300 5550175','+447700910185',0,'2026-12-12 19:13:18.618','2026-12-12 19:13:18.618'),('seed-emergency-contact-7','cmxkslty2000b6vgn67buxpa1','Rukhsana Bibi','Mother','+92 300 5550176','+447700910222',1,'2026-12-12 19:13:18.619','2026-12-12 19:13:18.619'),('seed-emergency-contact-8','cmxksltyo000f6vgnby1dudcc','Bilal Hassan','Brother','+92 300 5550177','+447700910259',1,'2026-12-12 19:13:18.621','2026-12-12 19:13:18.621'),('seed-emergency-contact-9','cmxksltyu000h6vgn8741j8om','Abdul Rasheed','Father','+92 300 5550178',NULL,1,'2026-12-12 19:13:18.622','2026-12-12 19:13:18.622');
/*!40000 ALTER TABLE `EmergencyContact` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `FeeVoucher`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `FeeVoucher` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `applicationId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `studentId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `file` json DEFAULT NULL,
  `amount` int DEFAULT NULL,
  `bankName` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `transactionRef` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `paidDate` date DEFAULT NULL,
  `rejectionReason` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `underReviewAt` datetime(3) DEFAULT NULL,
  `verifiedAt` datetime(3) DEFAULT NULL,
  `rejectedAt` datetime(3) DEFAULT NULL,
  `stateNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `state` enum('UPLOADED','UNDER_REVIEW','VERIFIED','REJECTED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'UPLOADED',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `FeeVoucher_reference_key` (`reference`),
  KEY `FeeVoucher_applicationId_idx` (`applicationId`),
  KEY `FeeVoucher_studentId_idx` (`studentId`),
  KEY `FeeVoucher_state_idx` (`state`),
  CONSTRAINT `FeeVoucher_applicationId_fkey` FOREIGN KEY (`applicationId`) REFERENCES `TransportApplication` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `FeeVoucher_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `Student` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `FeeVoucher` WRITE;
/*!40000 ALTER TABLE `FeeVoucher` DISABLE KEYS */;
INSERT INTO `FeeVoucher` VALUES ('seed-fee-voucher-1','VCH-00001','seed-transport-application-13','cmxkslty2000b6vgn67buxpa1',NULL,18000,NULL,'FEE-1001','2026-08-15',NULL,NULL,NULL,NULL,NULL,'UPLOADED','2026-12-12 19:13:18.768','2026-12-12 19:13:18.768'),('seed-fee-voucher-10','VCH-00010','seed-transport-application-12','cmxkslty2000b6vgn67buxpa1',NULL,21000,'United Bank','FEE-1010','2026-11-12',NULL,NULL,NULL,NULL,NULL,'UPLOADED','2026-12-12 19:13:18.820','2026-12-12 19:13:18.820'),('seed-fee-voucher-11','VCH-00011','seed-transport-application-3','cmxksltyo000f6vgnby1dudcc',NULL,22000,'National Bank of Pakistan','FEE-1011','2026-11-08',NULL,'2026-10-20 07:00:00.000',NULL,NULL,NULL,'UNDER_REVIEW','2026-12-12 19:13:18.824','2026-12-12 19:13:18.824'),('seed-fee-voucher-12','VCH-00012','seed-transport-application-13','cmxksltyz000j6vgnqn1fj6de',NULL,23000,'Bank Alfalah','FEE-1012','2026-09-04',NULL,NULL,'2026-11-30 05:15:00.000',NULL,NULL,'VERIFIED','2026-12-12 19:13:18.827','2026-12-12 19:13:18.827'),('seed-fee-voucher-13','VCH-00013','seed-transport-application-11','cmxkslty2000b6vgn67buxpa1',NULL,18000,'Habib Bank',NULL,NULL,NULL,NULL,NULL,'2026-10-26 03:00:00.000',NULL,'REJECTED','2026-12-12 19:13:18.832','2026-12-12 19:13:18.832'),('seed-fee-voucher-14','VCH-00014','seed-transport-application-1','cmxksltz8000n6vgnb7yz1i16',NULL,19000,'Allied Bank','FEE-1014',NULL,NULL,NULL,NULL,NULL,NULL,'UPLOADED','2026-12-12 19:13:18.835','2026-12-12 19:13:18.835'),('seed-fee-voucher-2','VCH-00002','seed-transport-application-8','cmxksltyu000h6vgn8741j8om',NULL,19000,'Allied Bank','FEE-1002','2026-10-25',NULL,'2026-11-13 09:00:00.000',NULL,NULL,NULL,'UNDER_REVIEW','2026-12-12 19:13:18.774','2026-12-12 19:13:18.774'),('seed-fee-voucher-3','VCH-00003','seed-transport-application-8','cmxksltyg000d6vgnrze1ua7p',NULL,20000,NULL,'FEE-1003','2026-10-16',NULL,NULL,NULL,NULL,NULL,'UPLOADED','2026-12-12 19:13:18.783','2026-12-12 19:13:18.783'),('seed-fee-voucher-4','VCH-00004','seed-transport-application-10','cmxkslty2000b6vgn67buxpa1',NULL,21000,NULL,'FEE-1004','2026-10-27',NULL,'2026-12-07 07:00:00.000',NULL,NULL,NULL,'UNDER_REVIEW','2026-12-12 19:13:18.787','2026-12-12 19:13:18.787'),('seed-fee-voucher-5','VCH-00005','seed-transport-application-12','cmxksltyo000f6vgnby1dudcc',NULL,22000,'National Bank of Pakistan','FEE-1005','2026-09-07',NULL,NULL,'2026-11-13 08:30:00.000',NULL,NULL,'VERIFIED','2026-12-12 19:13:18.792','2026-12-12 19:13:18.792'),('seed-fee-voucher-6','VCH-00006','seed-transport-application-14','cmxksltz8000n6vgnb7yz1i16',NULL,23000,'Bank Alfalah',NULL,'2026-11-24',NULL,NULL,NULL,'2026-10-28 12:00:00.000',NULL,'REJECTED','2026-12-12 19:13:18.797','2026-12-12 19:13:18.797'),('seed-fee-voucher-7','VCH-00007','seed-transport-application-2','cmxkslty2000b6vgn67buxpa1',NULL,18000,NULL,'FEE-1007','2026-11-11',NULL,NULL,NULL,NULL,NULL,'UPLOADED','2026-12-12 19:13:18.801','2026-12-12 19:13:18.801'),('seed-fee-voucher-8','VCH-00008','seed-transport-application-11','cmxksltyg000d6vgnrze1ua7p',NULL,19000,'Allied Bank','FEE-1008','2026-09-07',NULL,NULL,NULL,NULL,NULL,'UPLOADED','2026-12-12 19:13:18.807','2026-12-12 19:13:18.807'),('seed-fee-voucher-9','VCH-00009','seed-transport-application-13','cmxksltyg000d6vgnrze1ua7p',NULL,20000,'MCB Bank',NULL,'2026-10-05',NULL,'2026-11-15 05:15:00.000',NULL,NULL,NULL,'UNDER_REVIEW','2026-12-12 19:13:18.815','2026-12-12 19:13:18.815');
/*!40000 ALTER TABLE `FeeVoucher` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `GpsLog`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `GpsLog` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `deviceId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tripId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `positionLat` double DEFAULT NULL,
  `positionLng` double DEFAULT NULL,
  `speed` decimal(12,2) DEFAULT NULL,
  `recordedAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `GpsLog_deviceId_idx` (`deviceId`),
  KEY `GpsLog_tripId_idx` (`tripId`),
  KEY `GpsLog_positionLat_positionLng_idx` (`positionLat`,`positionLng`),
  KEY `GpsLog_deviceId_recordedAt_idx` (`deviceId`,`recordedAt`),
  CONSTRAINT `GpsLog_deviceId_fkey` FOREIGN KEY (`deviceId`) REFERENCES `IoTDevice` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `GpsLog_tripId_fkey` FOREIGN KEY (`tripId`) REFERENCES `Trip` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `GpsLog` WRITE;
/*!40000 ALTER TABLE `GpsLog` DISABLE KEYS */;
INSERT INTO `GpsLog` VALUES ('seed-gps-log-1','cmxkslufc00436vgn42uvvi8w','seed-trip-6',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.260','2026-12-12 19:13:19.260'),('seed-gps-log-10','cmxkslufk00466vgnqdtup4qi',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.267','2026-12-12 19:13:19.267'),('seed-gps-log-11','cmxkslufm00476vgnu5iqn98a','seed-trip-2',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.268','2026-12-12 19:13:19.268'),('seed-gps-log-12','cmxksluf700406vgncgo0f7rc','seed-trip-3',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.269','2026-12-12 19:13:19.269'),('seed-gps-log-13','cmxksluf4003y6vgn7q295uiu','seed-trip-6',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.269','2026-12-12 19:13:19.269'),('seed-gps-log-14','cmxkslufp00496vgnn5dgamzx',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.270','2026-12-12 19:13:19.270'),('seed-gps-log-15','cmxkslufk00466vgnqdtup4qi','seed-trip-8',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.271','2026-12-12 19:13:19.271'),('seed-gps-log-16','cmxksluf6003z6vgnaz7ozdp6','seed-trip-3',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.271','2026-12-12 19:13:19.271'),('seed-gps-log-17','cmxkslufc00436vgn42uvvi8w',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.272','2026-12-12 19:13:19.272'),('seed-gps-log-18','cmxkslufg00446vgn0e3wo0j6','seed-trip-1',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.273','2026-12-12 19:13:19.273'),('seed-gps-log-19','cmxkslufi00456vgnmghzmcjo','seed-trip-8',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.274','2026-12-12 19:13:19.274'),('seed-gps-log-2','cmxkslufk00466vgnqdtup4qi','seed-trip-13',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.261','2026-12-12 19:13:19.261'),('seed-gps-log-20','cmxkslufm00476vgnu5iqn98a','seed-trip-11',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.275','2026-12-12 19:13:19.275'),('seed-gps-log-21','cmxkslufa00416vgn3nv2rz1e',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.276','2026-12-12 19:13:19.276'),('seed-gps-log-3','cmxkslufi00456vgnmghzmcjo','seed-trip-3',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.262','2026-12-12 19:13:19.262'),('seed-gps-log-4','cmxkslufg00446vgn0e3wo0j6',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.263','2026-12-12 19:13:19.263'),('seed-gps-log-5','cmxkslufa00416vgn3nv2rz1e','seed-trip-1',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.264','2026-12-12 19:13:19.264'),('seed-gps-log-6','cmxkslufo00486vgn7mm1pos8',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.264','2026-12-12 19:13:19.264'),('seed-gps-log-7','cmxkslufc00436vgn42uvvi8w','seed-trip-1',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.265','2026-12-12 19:13:19.265'),('seed-gps-log-8','cmxkslufp00496vgnn5dgamzx','seed-trip-11',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.266','2026-12-12 19:13:19.266'),('seed-gps-log-9','cmxkslufi00456vgnmghzmcjo','seed-trip-10',NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.266','2026-12-12 19:13:19.266');
/*!40000 ALTER TABLE `GpsLog` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `IoTDevice`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `IoTDevice` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `busId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `deviceUID` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `simNumber` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `simProvider` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `firmwareVersion` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isSimulated` tinyint(1) NOT NULL DEFAULT '0',
  `isOnline` tinyint(1) NOT NULL DEFAULT '0',
  `lastPingAt` datetime(3) DEFAULT NULL,
  `installedAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IoTDevice_busId_key` (`busId`),
  UNIQUE KEY `IoTDevice_deviceUID_key` (`deviceUID`),
  CONSTRAINT `IoTDevice_busId_fkey` FOREIGN KEY (`busId`) REFERENCES `Bus` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `IoTDevice` WRITE;
/*!40000 ALTER TABLE `IoTDevice` DISABLE KEYS */;
INSERT INTO `IoTDevice` VALUES ('cmxksluf4003y6vgn7q295uiu','cmxkslu6o001v6vgn22fqqfo2','GPS-NUML-001','+92 300 5550160','Jazz',NULL,0,0,NULL,'2026-09-20 09:30:00.000','2026-12-12 19:13:19.168','2026-12-16 19:16:53.830'),('cmxksluf6003z6vgnaz7ozdp6','cmxkslu6u001x6vgnpgbfzuz1','GPS-NUML-002','+92 300 5550161','Jazz',NULL,0,0,NULL,'2026-12-12 19:13:19.170','2026-12-12 19:13:19.170','2026-12-16 18:37:00.063'),('cmxksluf700406vgncgo0f7rc','cmxkslu70001z6vgngd75gqsh','GPS-NUML-003','+92 300 5550162','Jazz',NULL,0,0,NULL,'2026-09-09 05:30:00.000','2026-12-12 19:13:19.171','2026-12-12 19:13:19.171'),('cmxkslufa00416vgn3nv2rz1e','cmxkslu7500216vgngo5szr2c','GPS-NUML-004','+92 300 5550163','Jazz',NULL,1,0,NULL,'2026-09-27 07:15:00.000','2026-12-12 19:13:19.174','2026-12-12 19:13:19.174'),('cmxkslufb00426vgntres8afp','cmxkslu7a00236vgnyzj33qgb','GPS-NUML-005','+92 300 5550164','Jazz',NULL,0,0,NULL,'2026-12-12 19:13:19.175','2026-12-12 19:13:19.175','2026-12-12 19:13:19.175'),('cmxkslufc00436vgn42uvvi8w','cmxkslu7e00256vgncqlc64sl','GPS-NUML-006','+92 300 5550165','Jazz',NULL,1,0,NULL,'2026-12-12 19:13:19.176','2026-12-12 19:13:19.176','2026-12-12 19:13:19.176'),('cmxkslufg00446vgn0e3wo0j6','cmxkslu7h00276vgnquzga67t','GPS-NUML-007','+92 300 5550166','Jazz',NULL,0,0,NULL,'2026-12-12 19:13:19.180','2026-12-12 19:13:19.180','2026-12-12 19:13:19.180'),('cmxkslufi00456vgnmghzmcjo','cmxkslu7k00296vgn4ufktav8','GPS-NUML-008','+92 300 5550167','Jazz',NULL,0,0,NULL,'2026-10-25 05:00:00.000','2026-12-12 19:13:19.182','2026-12-12 19:13:19.182'),('cmxkslufk00466vgnqdtup4qi','cmxkslu7n002b6vgnln85p33v','GPS-NUML-009','+92 300 5550168','Jazz',NULL,0,0,NULL,'2026-12-12 19:13:19.184','2026-12-12 19:13:19.184','2026-12-12 19:13:19.184'),('cmxkslufm00476vgnu5iqn98a','cmxkslu7p002d6vgn8be4kznx','GPS-NUML-010','+92 300 5550169','Jazz',NULL,0,0,NULL,'2026-09-17 13:45:00.000','2026-12-12 19:13:19.186','2026-12-12 19:13:19.186'),('cmxkslufo00486vgn7mm1pos8','cmxkslu7r002f6vgnlbwrlnbc','GPS-NUML-011','+92 300 5550170','Jazz',NULL,0,0,NULL,'2026-12-12 19:13:19.188','2026-12-12 19:13:19.188','2026-12-12 19:13:19.188'),('cmxkslufp00496vgnn5dgamzx','cmxkslu7y002h6vgnsmx35s51','GPS-NUML-012','+92 300 5550171','Jazz',NULL,0,0,NULL,'2026-12-12 19:13:19.189','2026-12-12 19:13:19.189','2026-12-16 19:11:24.670');
/*!40000 ALTER TABLE `IoTDevice` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `LiveBusLocation`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `LiveBusLocation` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `deviceId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `positionLat` double DEFAULT NULL,
  `positionLng` double DEFAULT NULL,
  `speed` decimal(12,2) DEFAULT NULL,
  `accuracy` decimal(12,2) DEFAULT NULL,
  `recordedAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  `source` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `LiveBusLocation_deviceId_key` (`deviceId`),
  KEY `LiveBusLocation_positionLat_positionLng_idx` (`positionLat`,`positionLng`),
  CONSTRAINT `LiveBusLocation_deviceId_fkey` FOREIGN KEY (`deviceId`) REFERENCES `IoTDevice` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `LiveBusLocation` WRITE;
/*!40000 ALTER TABLE `LiveBusLocation` DISABLE KEYS */;
INSERT INTO `LiveBusLocation` VALUES ('seed-live-bus-location-1','cmxksluf4003y6vgn7q295uiu',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.193','2026-12-16 19:16:53.923',NULL),('seed-live-bus-location-10','cmxkslufm00476vgnu5iqn98a',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.201','2026-12-12 19:13:19.201',NULL),('seed-live-bus-location-11','cmxkslufo00486vgn7mm1pos8',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.202','2026-12-12 19:13:19.202',NULL),('seed-live-bus-location-12','cmxkslufp00496vgnn5dgamzx',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.202','2026-12-16 19:11:24.715',NULL),('seed-live-bus-location-2','cmxksluf6003z6vgnaz7ozdp6',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.194','2026-12-12 19:13:19.194',NULL),('seed-live-bus-location-3','cmxksluf700406vgncgo0f7rc',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.194','2026-12-12 19:13:19.194',NULL),('seed-live-bus-location-4','cmxkslufa00416vgn3nv2rz1e',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.195','2026-12-12 19:13:19.195',NULL),('seed-live-bus-location-5','cmxkslufb00426vgntres8afp',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.196','2026-12-12 19:13:19.196',NULL),('seed-live-bus-location-6','cmxkslufc00436vgn42uvvi8w',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.197','2026-12-12 19:13:19.197',NULL),('seed-live-bus-location-7','cmxkslufg00446vgn0e3wo0j6',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.197','2026-12-12 19:13:19.197',NULL),('seed-live-bus-location-8','cmxkslufi00456vgnmghzmcjo',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.200','2026-12-12 19:13:19.200',NULL),('seed-live-bus-location-9','cmxkslufk00466vgnqdtup4qi',NULL,NULL,NULL,NULL,NULL,'2026-12-12 19:13:19.201','2026-12-12 19:13:19.201',NULL);
/*!40000 ALTER TABLE `LiveBusLocation` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `MaintenanceLog`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `MaintenanceLog` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `busId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `scheduledDate` date NOT NULL,
  `completedDate` date DEFAULT NULL,
  `cost` int DEFAULT NULL,
  `serviceProvider` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `inProgressAt` datetime(3) DEFAULT NULL,
  `state` enum('SCHEDULED','IN_PROGRESS','COMPLETED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'SCHEDULED',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `MaintenanceLog_reference_key` (`reference`),
  KEY `MaintenanceLog_busId_idx` (`busId`),
  KEY `MaintenanceLog_state_idx` (`state`),
  CONSTRAINT `MaintenanceLog_busId_fkey` FOREIGN KEY (`busId`) REFERENCES `Bus` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `MaintenanceLog` WRITE;
/*!40000 ALTER TABLE `MaintenanceLog` DISABLE KEYS */;
INSERT INTO `MaintenanceLog` VALUES ('seed-maintenance-log-1','MNT-00001','cmxkslu7a00236vgnyzj33qgb','Engine oil and filter change','Engine oil and filter change at the campus workshop.','2027-01-15',NULL,NULL,'Multan Motors Workshop','Nothing more needed for now. Follow up next week.',NULL,'SCHEDULED','2026-12-12 19:13:19.024','2026-12-12 19:13:19.024'),('seed-maintenance-log-10','MNT-00010','cmxkslu7y002h6vgnsmx35s51','Air conditioning service','Air conditioning service at the campus workshop.','2027-01-10',NULL,NULL,'Multan Motors Workshop','Asked about weekend times. Flagged for a quick look on Thursday.','2026-12-03 12:45:00.000','IN_PROGRESS','2026-12-12 19:13:19.089','2026-12-12 19:13:19.089'),('seed-maintenance-log-11','MNT-00011','cmxkslu7k00296vgn4ufktav8','Battery replacement','Battery replacement at the campus workshop.','2026-12-12',NULL,20399,'Multan Motors Workshop','Best reached after five. Double-checked with the manager.','2026-12-08 11:30:00.000','COMPLETED','2026-12-12 19:13:19.093','2026-12-12 19:13:19.093'),('seed-maintenance-log-12','MNT-00012','cmxkslu7500216vgngo5szr2c','Annual fitness inspection','Annual fitness inspection at the campus workshop.','2026-12-27',NULL,NULL,'Multan Motors Workshop',NULL,NULL,'SCHEDULED','2026-12-12 19:13:19.096','2026-12-12 19:13:19.096'),('seed-maintenance-log-13','MNT-00013','cmxkslu7h00276vgnquzga67t','Engine oil and filter change','Engine oil and filter change at the campus workshop.','2027-01-22',NULL,NULL,'Multan Motors Workshop','Keen to hear about anything new. Flagged for a quick look on Thursday.',NULL,'SCHEDULED','2026-12-12 19:13:19.099','2026-12-12 19:13:19.099'),('seed-maintenance-log-14','MNT-00014','cmxkslu7p002d6vgn8be4kznx','Brake pad replacement','Brake pad replacement at the campus workshop.','2027-01-12',NULL,NULL,'Multan Motors Workshop','Asked about weekend times. Double-checked with the manager.','2026-10-22 11:30:00.000','IN_PROGRESS','2026-12-12 19:13:19.101','2026-12-12 19:13:19.101'),('seed-maintenance-log-15','MNT-00015','cmxkslu7e00256vgncqlc64sl','Tyre replacement','Tyre replacement at the campus workshop.','2027-01-20',NULL,NULL,'Multan Motors Workshop','Keen to hear about anything new. Raised it at the weekly catch-up.',NULL,'SCHEDULED','2026-12-12 19:13:19.104','2026-12-12 19:13:19.104'),('seed-maintenance-log-16','MNT-00016','cmxkslu70001z6vgngd75gqsh','Air conditioning service','Air conditioning service at the campus workshop.','2026-12-21',NULL,NULL,'Multan Motors Workshop','Best reached after five. Double-checked with the manager.','2026-11-01 07:00:00.000','IN_PROGRESS','2026-12-12 19:13:19.106','2026-12-12 19:13:19.106'),('seed-maintenance-log-17','MNT-00017','cmxkslu6o001v6vgn22fqqfo2','Battery replacement','Battery replacement at the campus workshop.','2026-11-27',NULL,20300,'Multan Motors Workshop','Keen to hear about anything new. Follow up next week.','2026-11-19 08:45:00.000','COMPLETED','2026-12-12 19:13:19.112','2026-12-12 19:13:19.112'),('seed-maintenance-log-18','MNT-00018','cmxkslu70001z6vgngd75gqsh','Annual fitness inspection','Annual fitness inspection at the campus workshop.','2026-12-23',NULL,NULL,'Multan Motors Workshop','Keen to hear about anything new. Nothing more needed for now.',NULL,'SCHEDULED','2026-12-12 19:13:19.116','2026-12-12 19:13:19.116'),('seed-maintenance-log-19','MNT-00019','cmxkslu7e00256vgncqlc64sl','Engine oil and filter change','Engine oil and filter change at the campus workshop.','2027-01-07',NULL,NULL,'Multan Motors Workshop','Raised it at the weekly catch-up. Sent the details over by email.',NULL,'SCHEDULED','2026-12-12 19:13:19.119','2026-12-12 19:13:19.119'),('seed-maintenance-log-2','MNT-00002','cmxkslu6u001x6vgnpgbfzuz1','Brake pad replacement','Brake pad replacement at the campus workshop.','2026-12-20',NULL,NULL,'Multan Motors Workshop','Flagged for a quick look on Thursday. Keen to hear about anything new.','2026-10-15 13:00:00.000','IN_PROGRESS','2026-12-12 19:13:19.031','2026-12-12 19:13:19.031'),('seed-maintenance-log-20','MNT-00020','cmxkslu7p002d6vgn8be4kznx','Brake pad replacement','Brake pad replacement at the campus workshop.','2027-01-18',NULL,NULL,'Multan Motors Workshop','Flagged for a quick look on Thursday. Sent the details over by email.','2026-11-16 09:30:00.000','IN_PROGRESS','2026-12-12 19:13:19.122','2026-12-12 19:13:19.122'),('seed-maintenance-log-21','MNT-00021','cmxkslu6o001v6vgn22fqqfo2','Tyre replacement','Tyre replacement at the campus workshop.','2027-01-25',NULL,NULL,'Multan Motors Workshop','Flagged for a quick look on Thursday. Best reached after five.',NULL,'SCHEDULED','2026-12-12 19:13:19.125','2026-12-12 19:13:19.125'),('seed-maintenance-log-3','MNT-00003','cmxkslu7h00276vgnquzga67t','Tyre replacement','Tyre replacement at the campus workshop.','2027-01-15',NULL,NULL,'Multan Motors Workshop','Best reached after five. Raised it at the weekly catch-up.',NULL,'SCHEDULED','2026-12-12 19:13:19.042','2026-12-12 19:13:19.042'),('seed-maintenance-log-4','MNT-00004','cmxkslu70001z6vgngd75gqsh','Air conditioning service','Air conditioning service at the campus workshop.','2027-01-14',NULL,NULL,'Multan Motors Workshop','Best reached after five. Raised it at the weekly catch-up.','2026-10-25 10:15:00.000','IN_PROGRESS','2026-12-12 19:13:19.058','2026-12-12 19:13:19.058'),('seed-maintenance-log-5','MNT-00005','cmxkslu70001z6vgngd75gqsh','Battery replacement','Battery replacement at the campus workshop.','2026-12-04',NULL,8250,'Multan Motors Workshop','Double-checked with the manager. Asked about weekend times.','2026-10-14 06:00:00.000','COMPLETED','2026-12-12 19:13:19.066','2026-12-12 19:13:19.066'),('seed-maintenance-log-6','MNT-00006','cmxkslu7a00236vgnyzj33qgb','Annual fitness inspection','Annual fitness inspection at the campus workshop.','2027-01-23',NULL,NULL,'Multan Motors Workshop','Raised it at the weekly catch-up. Keen to hear about anything new.',NULL,'SCHEDULED','2026-12-12 19:13:19.070','2026-12-12 19:13:19.070'),('seed-maintenance-log-7','MNT-00007','cmxkslu7500216vgngo5szr2c','Engine oil and filter change','Engine oil and filter change at the campus workshop.','2026-12-23',NULL,NULL,'Multan Motors Workshop',NULL,NULL,'SCHEDULED','2026-12-12 19:13:19.076','2026-12-12 19:13:19.076'),('seed-maintenance-log-8','MNT-00008','cmxkslu7e00256vgncqlc64sl','Brake pad replacement','Brake pad replacement at the campus workshop.','2027-01-27',NULL,NULL,'Multan Motors Workshop','Double-checked with the manager. Nothing more needed for now.','2026-12-07 07:45:00.000','IN_PROGRESS','2026-12-12 19:13:19.083','2026-12-12 19:13:19.083'),('seed-maintenance-log-9','MNT-00009','cmxkslu6o001v6vgn22fqqfo2','Tyre replacement','Tyre replacement at the campus workshop.','2027-01-14',NULL,NULL,'Multan Motors Workshop','Nothing more needed for now. Sent the details over by email.',NULL,'SCHEDULED','2026-12-12 19:13:19.086','2026-12-12 19:13:19.086');
/*!40000 ALTER TABLE `MaintenanceLog` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `Notification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Notification` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `body` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `link` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `entity` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `recordId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `kind` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `actorId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `readAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `Notification_userId_readAt_idx` (`userId`,`readAt`),
  KEY `Notification_userId_createdAt_idx` (`userId`,`createdAt`),
  KEY `Notification_userId_kind_idx` (`userId`,`kind`),
  CONSTRAINT `Notification_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `Notification` WRITE;
/*!40000 ALTER TABLE `Notification` DISABLE KEYS */;
INSERT INTO `Notification` VALUES ('cmxksoq9q0005a9gnfsdtqr2o','cmxksltwr000a6vgnisauv48v','Your bus card is suspended.',NULL,NULL,'BusCard','cmxksluf1003w6vgnv3tqu7jf','busCards','cmxkslt3k00006vgnx0bfa07o',NULL,'2026-12-12 19:15:33.756'),('cmxksqyrj0009a9gneficd74n','cmxkslt6d00016vgnfs37uns0','Your transport application is under review.',NULL,NULL,'TransportApplication','seed-transport-application-13','transportApplications','cmxkslt3k00006vgnx0bfa07o',NULL,'2026-12-12 19:17:18.079');
/*!40000 ALTER TABLE `Notification` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `PhoneTracker`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `PhoneTracker` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `busId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `label` varchar(80) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenHash` char(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdById` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `lastSeenAt` datetime(3) DEFAULT NULL,
  `revokedAt` datetime(3) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `PhoneTracker_tokenHash_key` (`tokenHash`),
  KEY `PhoneTracker_busId_revokedAt_idx` (`busId`,`revokedAt`),
  CONSTRAINT `PhoneTracker_busId_fkey` FOREIGN KEY (`busId`) REFERENCES `Bus` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `PhoneTracker` WRITE;
/*!40000 ALTER TABLE `PhoneTracker` DISABLE KEYS */;
/*!40000 ALTER TABLE `PhoneTracker` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `RefreshToken`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `RefreshToken` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenHash` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiresAt` datetime(3) NOT NULL,
  `revoked` tinyint(1) NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `RefreshToken_userId_idx` (`userId`),
  CONSTRAINT `RefreshToken_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `RefreshToken` WRITE;
/*!40000 ALTER TABLE `RefreshToken` DISABLE KEYS */;
/*!40000 ALTER TABLE `RefreshToken` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `Route`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Route` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `routeCode` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `startPoint` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `endPoint` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `distanceKm` decimal(12,2) DEFAULT NULL,
  `estimatedTime` int DEFAULT NULL,
  `fareAmount` int NOT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `suspendedAt` datetime(3) DEFAULT NULL,
  `temporarilyClosedAt` datetime(3) DEFAULT NULL,
  `activeAt` datetime(3) DEFAULT NULL,
  `retiredAt` datetime(3) DEFAULT NULL,
  `stateNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `state` enum('ACTIVE','SUSPENDED','TEMPORARILY_CLOSED','RETIRED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Route_routeCode_key` (`routeCode`),
  KEY `Route_state_idx` (`state`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `Route` WRITE;
/*!40000 ALTER TABLE `Route` DISABLE KEYS */;
INSERT INTO `Route` VALUES ('cmxkslu07000r6vgn75k7dky7','ROU-1001','Gulgasht Route','Ghanta Ghar','NUML Multan Campus',11.20,35,18000,'Demonstration route using real Multan locations. Not an official NUML transport route.',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-12-12 19:13:18.631','2026-12-12 19:13:18.631'),('cmxkslu0d000t6vgnrxz74g26','ROU-1002','Bosan Road Route','Daulat Gate','NUML Multan Campus',11.80,35,19000,'Demonstration route using real Multan locations. Not an official NUML transport route.','2026-11-10 04:30:00.000',NULL,NULL,NULL,NULL,'SUSPENDED','2026-12-12 19:13:18.637','2026-12-12 19:13:18.637'),('cmxkslu0h000v6vgngr26ob5d','ROU-1003','Cantt Route','Aziz Hotel Chowk','NUML Multan Campus',13.60,45,20000,'Demonstration route using real Multan locations. Not an official NUML transport route.',NULL,'2026-12-04 09:45:00.000',NULL,NULL,NULL,'TEMPORARILY_CLOSED','2026-12-12 19:13:18.641','2026-12-12 19:13:18.641'),('cmxkslu0l000x6vgn2t18cpe3','ROU-1004','Vehari Road Route','Vehari Chowk','NUML Multan Campus',15.10,45,21000,'Demonstration route using real Multan locations. Not an official NUML transport route.',NULL,NULL,NULL,NULL,NULL,'ACTIVE','2026-12-12 19:13:18.645','2026-12-12 19:13:18.645'),('cmxkslu0o000z6vgn3wf0iu7f','ROU-1005','Shah Rukn-e-Alam Route','Pak Gate','NUML Multan Campus',12.40,40,22000,'Demonstration route using real Multan locations. Not an official NUML transport route.','2026-12-07 05:15:00.000',NULL,NULL,NULL,NULL,'SUSPENDED','2026-12-12 19:13:18.648','2026-12-12 19:13:18.648'),('cmxkslu0r00116vgn1e5g2cyj','ROU-1006','Mumtazabad Route','Mumtazabad','NUML Multan Campus',14.30,45,23000,'Demonstration route using real Multan locations. Not an official NUML transport route.',NULL,'2026-11-14 08:15:00.000',NULL,NULL,NULL,'TEMPORARILY_CLOSED','2026-12-12 19:13:18.651','2026-12-12 19:13:18.651');
/*!40000 ALTER TABLE `Route` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `RouteSchedule`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `RouteSchedule` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `routeId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `dayOfWeek` enum('MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `departureTime` char(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `arrivalTime` char(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `RouteSchedule_routeId_dayOfWeek_departureTime_key` (`routeId`,`dayOfWeek`,`departureTime`),
  KEY `RouteSchedule_routeId_idx` (`routeId`),
  CONSTRAINT `RouteSchedule_routeId_fkey` FOREIGN KEY (`routeId`) REFERENCES `Route` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `RouteSchedule` WRITE;
/*!40000 ALTER TABLE `RouteSchedule` DISABLE KEYS */;
INSERT INTO `RouteSchedule` VALUES ('seed-route-schedule-1','cmxkslu0d000t6vgnrxz74g26','TUESDAY','14:00','10:00',1,'2026-12-12 19:13:18.841','2026-12-12 19:13:18.841'),('seed-route-schedule-10','cmxkslu0h000v6vgngr26ob5d','SATURDAY','08:00','14:00',1,'2026-12-12 19:13:18.856','2026-12-12 19:13:18.856'),('seed-route-schedule-11','cmxkslu0l000x6vgn2t18cpe3','THURSDAY','12:30','08:00',1,'2026-12-12 19:13:18.858','2026-12-12 19:13:18.858'),('seed-route-schedule-12','cmxkslu0d000t6vgnrxz74g26','MONDAY','08:30','17:30',1,'2026-12-12 19:13:18.858','2026-12-12 19:13:18.858'),('seed-route-schedule-13','cmxkslu07000r6vgn75k7dky7','SATURDAY','08:00','08:00',1,'2026-12-12 19:13:18.860','2026-12-12 19:13:18.860'),('seed-route-schedule-14','cmxkslu07000r6vgn75k7dky7','MONDAY','08:00','14:00',1,'2026-12-12 19:13:18.861','2026-12-12 19:13:18.861'),('seed-route-schedule-2','cmxkslu0h000v6vgngr26ob5d','SATURDAY','10:00','07:30',1,'2026-12-12 19:13:18.844','2026-12-12 19:13:18.844'),('seed-route-schedule-3','cmxkslu0h000v6vgngr26ob5d','MONDAY','10:00','07:30',1,'2026-12-12 19:13:18.846','2026-12-12 19:13:18.846'),('seed-route-schedule-4','cmxkslu0o000z6vgn3wf0iu7f','SUNDAY','12:30','17:30',1,'2026-12-12 19:13:18.848','2026-12-12 19:13:18.848'),('seed-route-schedule-5','cmxkslu0l000x6vgn2t18cpe3','TUESDAY','12:30','08:00',1,'2026-12-12 19:13:18.851','2026-12-12 19:13:18.851'),('seed-route-schedule-6','cmxkslu0r00116vgn1e5g2cyj','THURSDAY','12:30','14:00',1,'2026-12-12 19:13:18.852','2026-12-12 19:13:18.852'),('seed-route-schedule-7','cmxkslu0l000x6vgn2t18cpe3','MONDAY','09:00','08:30',1,'2026-12-12 19:13:18.853','2026-12-12 19:13:18.853'),('seed-route-schedule-8','cmxkslu0h000v6vgngr26ob5d','MONDAY','09:00','17:30',0,'2026-12-12 19:13:18.854','2026-12-12 19:13:18.854'),('seed-route-schedule-9','cmxkslu0h000v6vgngr26ob5d','MONDAY','07:30','10:00',1,'2026-12-12 19:13:18.855','2026-12-12 19:13:18.855');
/*!40000 ALTER TABLE `RouteSchedule` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `RouteStop`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `RouteStop` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `routeId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `stopName` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `stopOrder` int NOT NULL,
  `landmark` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `locationLat` double DEFAULT NULL,
  `locationLng` double DEFAULT NULL,
  `estimatedETA` int DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `RouteStop_routeId_stopOrder_key` (`routeId`,`stopOrder`),
  KEY `RouteStop_routeId_idx` (`routeId`),
  KEY `RouteStop_locationLat_locationLng_idx` (`locationLat`,`locationLng`),
  CONSTRAINT `RouteStop_routeId_fkey` FOREIGN KEY (`routeId`) REFERENCES `Route` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `RouteStop` WRITE;
/*!40000 ALTER TABLE `RouteStop` DISABLE KEYS */;
INSERT INTO `RouteStop` VALUES ('demo-multan-stop-15','cmxkslu0l000x6vgn2t18cpe3','Chowk Kumharanwala',3,'Khanewal Road',30.21,71.51424,30,'2026-12-16 17:40:41.008','2026-12-16 17:40:41.008'),('demo-multan-stop-16','cmxkslu0l000x6vgn2t18cpe3','NUML Multan Campus',4,'Bosan Road, opposite BZU',30.26402,71.50829,45,'2026-12-16 17:40:41.008','2026-12-16 17:40:41.008'),('demo-multan-stop-17','cmxkslu0o000z6vgn3wf0iu7f','Pak Gate',1,'Circular Road',30.18838,71.47273,0,'2026-12-16 17:40:41.008','2026-12-16 17:40:41.008'),('demo-multan-stop-18','cmxkslu0o000z6vgn3wf0iu7f','Shah Rukn-e-Alam',2,'Near the shrine',30.19913,71.47165,20,'2026-12-16 17:40:41.008','2026-12-16 17:40:41.008'),('demo-multan-stop-19','cmxkslu0o000z6vgn3wf0iu7f','NUML Multan Campus',3,'Bosan Road, opposite BZU',30.26402,71.50829,40,'2026-12-16 17:40:41.008','2026-12-16 17:40:41.008'),('demo-multan-stop-20','cmxkslu0r00116vgn1e5g2cyj','Mumtazabad',1,'Mumtazabad',30.17562,71.48764,0,'2026-12-16 17:40:41.008','2026-12-16 17:40:41.008'),('demo-multan-stop-21','cmxkslu0r00116vgn1e5g2cyj','Haram Gate',2,'Circular Road',30.19012,71.46944,23,'2026-12-16 17:40:41.008','2026-12-16 17:40:41.008'),('demo-multan-stop-22','cmxkslu0r00116vgn1e5g2cyj','NUML Multan Campus',3,'Bosan Road, opposite BZU',30.26402,71.50829,45,'2026-12-16 17:40:41.008','2026-12-16 17:40:41.008'),('seed-route-stop-1','cmxkslu07000r6vgn75k7dky7','Ghanta Ghar',1,'Clock Tower',30.19883,71.46796,0,'2026-12-12 19:13:18.656','2026-12-12 19:13:18.656'),('seed-route-stop-10','cmxkslu0h000v6vgngr26ob5d','Dera Adda',2,'Sher Shah Road',30.18895,71.45124,15,'2026-12-12 19:13:18.669','2026-12-12 19:13:18.669'),('seed-route-stop-11','cmxkslu0h000v6vgngr26ob5d','Nishtar Hospital',3,'Nishtar Road',30.20264,71.44349,30,'2026-12-12 19:13:18.670','2026-12-12 19:13:18.670'),('seed-route-stop-12','cmxkslu0h000v6vgngr26ob5d','NUML Multan Campus',4,'Bosan Road, opposite BZU',30.26402,71.50829,45,'2026-12-12 19:13:18.671','2026-12-12 19:13:18.671'),('seed-route-stop-13','cmxkslu0l000x6vgn2t18cpe3','Vehari Chowk',1,'Vehari Road',30.1737,71.50878,0,'2026-12-12 19:13:18.672','2026-12-12 19:13:18.672'),('seed-route-stop-14','cmxkslu0l000x6vgn2t18cpe3','General Bus Stand',2,'Old Budhla Road',30.17902,71.50807,15,'2026-12-12 19:13:18.673','2026-12-12 19:13:18.673'),('seed-route-stop-2','cmxkslu07000r6vgn75k7dky7','Chungi No 9',2,'Bosan Road',30.20836,71.47155,9,'2026-12-12 19:13:18.659','2026-12-12 19:13:18.659'),('seed-route-stop-3','cmxkslu07000r6vgn75k7dky7','Gol Bagh',3,'Gulgasht Colony',30.22149,71.47305,18,'2026-12-12 19:13:18.661','2026-12-12 19:13:18.661'),('seed-route-stop-4','cmxkslu07000r6vgn75k7dky7','Chungi No 6',4,'Bosan Road',30.22678,71.47785,26,'2026-12-12 19:13:18.662','2026-12-12 19:13:18.662'),('seed-route-stop-5','cmxkslu07000r6vgn75k7dky7','NUML Multan Campus',5,'Bosan Road, opposite BZU',30.26402,71.50829,35,'2026-12-12 19:13:18.663','2026-12-12 19:13:18.663'),('seed-route-stop-6','cmxkslu0d000t6vgnrxz74g26','Daulat Gate',1,'Hussain Agahi Road',30.19777,71.47855,0,'2026-12-12 19:13:18.665','2026-12-12 19:13:18.665'),('seed-route-stop-7','cmxkslu0d000t6vgnrxz74g26','Emerson College',2,'Bosan Road',30.2215,71.4778,18,'2026-12-12 19:13:18.666','2026-12-12 19:13:18.666'),('seed-route-stop-8','cmxkslu0d000t6vgnrxz74g26','NUML Multan Campus',3,'Bosan Road, opposite BZU',30.26402,71.50829,35,'2026-12-12 19:13:18.667','2026-12-12 19:13:18.667'),('seed-route-stop-9','cmxkslu0h000v6vgngr26ob5d','Aziz Hotel Chowk',1,'Multan Cantt',30.18333,71.44111,0,'2026-12-12 19:13:18.668','2026-12-12 19:13:18.668');
/*!40000 ALTER TABLE `RouteStop` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `Student`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Student` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `userId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `studentId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `firstName` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `lastName` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `fatherName` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `dateOfBirth` date DEFAULT NULL,
  `gender` enum('MALE','FEMALE','OTHER') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `cnic` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `department` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `program` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `semester` int NOT NULL,
  `sessionYear` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `profilePhoto` json DEFAULT NULL,
  `address` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `approvedAt` datetime(3) DEFAULT NULL,
  `deactivatedAt` datetime(3) DEFAULT NULL,
  `stateNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `state` enum('AWAITING_APPROVAL','APPROVED','DEACTIVATED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'AWAITING_APPROVAL',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Student_studentId_key` (`studentId`),
  UNIQUE KEY `Student_email_key` (`email`),
  UNIQUE KEY `Student_userId_key` (`userId`),
  UNIQUE KEY `Student_cnic_key` (`cnic`),
  KEY `Student_state_idx` (`state`),
  CONSTRAINT `Student_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `Student` WRITE;
/*!40000 ALTER TABLE `Student` DISABLE KEYS */;
INSERT INTO `Student` VALUES ('cmxkslty2000b6vgn67buxpa1','cmxkslt6d00016vgnfs37uns0','MTN-FA24-001','Ayesha','Ahmed','zainablozano@bustrackr.dev','Tariq Ahmed','2003-01-10','FEMALE','+92 300 5550110',NULL,'English','BS English',5,'2024-2028','{\"url\": \"/demo/photo/bustrackr-Student-profilePhoto-1-0.svg\", \"name\": \"bustrackr-Student-profilePhoto-1-0.svg\"}','House 12, Gulgasht Colony, Multan',NULL,NULL,NULL,'AWAITING_APPROVAL','2026-12-12 19:13:18.554','2026-12-12 19:13:18.554'),('cmxksltyg000d6vgnrze1ua7p','cmxksltj300046vgnfy6c956g','MTN-FA25-002','Muhammad','Abdullah','felixpetrov@bustrackr.dev','Khalid Mehmood','2004-02-11','MALE','+92 300 5550111',NULL,'Computer Science','BS Computer Science',3,'2025-2029','{\"url\": \"/demo/photo/bustrackr-Student-profilePhoto-2-0.svg\", \"name\": \"bustrackr-Student-profilePhoto-2-0.svg\"}','House 19, Gulgasht Colony, Multan','2026-11-26 12:45:00.000',NULL,NULL,'APPROVED','2026-12-12 19:13:18.568','2026-12-12 19:13:18.568'),('cmxksltyo000f6vgnby1dudcc','cmxksltlx00056vgn8pq9h7fy','MTN-FA23-003','Fatima','Noor','meilarsen@bustrackr.dev','Noor Muhammad','2005-03-12','FEMALE','+92 300 5550112',NULL,'Management Sciences','BBA',7,'2023-2027','{\"url\": \"/demo/photo/bustrackr-Student-profilePhoto-3-0.svg\", \"name\": \"bustrackr-Student-profilePhoto-3-0.svg\"}','House 26, Gulgasht Colony, Multan',NULL,'2026-10-22 03:30:00.000','Raised it at the weekly catch-up. Keen to hear about anything new.','DEACTIVATED','2026-12-12 19:13:18.576','2026-12-12 19:13:18.576'),('cmxksltyu000h6vgn8741j8om','cmxkslto300066vgn04hstifk','MTN-FA24-004','Ali','Hassan','yararomero@bustrackr.dev','Ghulam Hassan','2006-04-13','MALE','+92 300 5550113',NULL,'Computer Science','BS Software Engineering',5,'2024-2028','{\"url\": \"/demo/photo/bustrackr-Student-profilePhoto-4-0.svg\", \"name\": \"bustrackr-Student-profilePhoto-4-0.svg\"}','House 33, Gulgasht Colony, Multan',NULL,NULL,NULL,'AWAITING_APPROVAL','2026-12-12 19:13:18.582','2026-12-12 19:13:18.582'),('cmxksltyz000j6vgnqn1fj6de','cmxksltq700076vgn16g73bar','MTN-FA26-005','Maryam','Fatima','bilalkowalski@bustrackr.dev','Abdul Rasheed','2003-05-14','FEMALE','+92 300 5550114',NULL,'Psychology','BS Psychology',1,'2026-2030','{\"url\": \"/demo/photo/bustrackr-Student-profilePhoto-5-0.svg\", \"name\": \"bustrackr-Student-profilePhoto-5-0.svg\"}','House 40, Gulgasht Colony, Multan','2026-11-21 13:15:00.000',NULL,NULL,'APPROVED','2026-12-12 19:13:18.587','2026-12-12 19:13:18.587'),('cmxksltz4000l6vgnsj6zxav4','cmxksltsc00086vgnddc4vdxl','MTN-FA25-006','Usman','Ali','avanguyen@bustrackr.dev','Liaqat Ali','2004-06-15','MALE','+92 300 5550115',NULL,'Mass Communication','BS Media Studies',3,'2025-2029','{\"url\": \"/demo/photo/bustrackr-Student-profilePhoto-6-0.svg\", \"name\": \"bustrackr-Student-profilePhoto-6-0.svg\"}','House 47, Gulgasht Colony, Multan',NULL,'2026-12-05 04:30:00.000','Keen to hear about anything new. Best reached after five.','DEACTIVATED','2026-12-12 19:13:18.592','2026-12-12 19:13:18.592'),('cmxksltz8000n6vgnb7yz1i16','cmxksltui00096vgn0e2adzrt','MTN-FA26-007','Zainab','Malik','hanabaker@bustrackr.dev','Malik Riaz','2005-07-16','FEMALE','+92 300 5550116',NULL,'Education','B.Ed',2,'2026-2028','{\"url\": \"/demo/photo/bustrackr-Student-profilePhoto-7-0.svg\", \"name\": \"bustrackr-Student-profilePhoto-7-0.svg\"}','House 54, Gulgasht Colony, Multan',NULL,NULL,NULL,'AWAITING_APPROVAL','2026-12-12 19:13:18.596','2026-12-12 19:13:18.596'),('cmxksltze000p6vgnx16n1bo2','cmxksltwr000a6vgnisauv48v','MTN-FA24-008','Ahmad','Raza','tomasowens@bustrackr.dev','Raza Hussain','2006-08-17','MALE','+92 300 5550117',NULL,'Islamic Studies','BS Islamic Studies',5,'2024-2028','{\"url\": \"/demo/photo/bustrackr-Student-profilePhoto-8-0.svg\", \"name\": \"bustrackr-Student-profilePhoto-8-0.svg\"}','House 61, Gulgasht Colony, Multan',NULL,NULL,NULL,'AWAITING_APPROVAL','2026-12-12 19:13:18.602','2026-12-12 19:13:18.602');
/*!40000 ALTER TABLE `Student` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `SystemConfig`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `SystemConfig` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `key` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `SystemConfig_key_key` (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `SystemConfig` WRITE;
/*!40000 ALTER TABLE `SystemConfig` DISABLE KEYS */;
INSERT INTO `SystemConfig` VALUES ('cmxkslurn005g6vgnjhixdsmz','System Config 1','System Config 1','Juniper System Config. The details below are the current ones.','2026-12-12 19:13:19.619','2026-12-12 19:13:19.619'),('cmxkslurr005h6vgnylybjcf7','System Config 2','System Config 2',NULL,'2026-12-12 19:13:19.623','2026-12-12 19:13:19.623'),('cmxksluru005i6vgnxh4kdxg7','System Config 3','System Config 3','Elmstead System Config. Updated with the latest information.','2026-12-12 19:13:19.626','2026-12-12 19:13:19.626'),('cmxkslurv005j6vgnmni4rsjj','System Config 4','System Config 4','Marigold System Config. Settled after a short trial.','2026-12-12 19:13:19.627','2026-12-12 19:13:19.627'),('cmxkslurv005k6vgnryludzq8','System Config 5','System Config 5','Pebble System Config. Details confirmed with the team this week.','2026-12-12 19:13:19.627','2026-12-12 19:13:19.627'),('cmxkslurw005l6vgnpkvmy0d8','System Config 6','System Config 6','Beacon System Config. Looked over and agreed by everyone involved.','2026-12-12 19:13:19.628','2026-12-12 19:13:19.628'),('cmxkslurx005m6vgnopd5a9e4','System Config 7','System Config 7','Pebble System Config. Looked over and agreed by everyone involved.','2026-12-12 19:13:19.629','2026-12-12 19:13:19.629'),('cmxkslurx005n6vgnvgn1cs70','System Config 8','System Config 8','Aspen System Config. Looked over and agreed by everyone involved.','2026-12-12 19:13:19.629','2026-12-12 19:13:19.629'),('cmxkslury005o6vgnelldwxe5','System Config 9','System Config 9','Saffron System Config. Settled after a short trial.','2026-12-12 19:13:19.630','2026-12-12 19:13:19.630'),('cmxkslurz005p6vgn1yoilw73','System Config 10','System Config 10','Beacon System Config. Looked over and agreed by everyone involved.','2026-12-12 19:13:19.631','2026-12-12 19:13:19.631'),('cmxkslurz005q6vgnz2em9lrw','System Config 11','System Config 11','Aspen System Config. Settled after a short trial.','2026-12-12 19:13:19.631','2026-12-12 19:13:19.631'),('cmxkslus0005r6vgnuc222g2t','System Config 12','System Config 12','Greystone System Config. Updated with the latest information.','2026-12-12 19:13:19.632','2026-12-12 19:13:19.632'),('cmxkslus0005s6vgn97z4ke1f','System Config 13','System Config 13','Fernhill System Config. Details confirmed with the team this week.','2026-12-12 19:13:19.632','2026-12-12 19:13:19.632'),('cmxkslus1005t6vgnw9c5pbxz','System Config 14','System Config 14','Quill System Config. Settled after a short trial.','2026-12-12 19:13:19.633','2026-12-12 19:13:19.633');
/*!40000 ALTER TABLE `SystemConfig` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `TransportApplication`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `TransportApplication` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `studentId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `routeId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `academicYear` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `semester` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `pickupStopId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `dropoffStopId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `remarks` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `adminRemarks` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `underReviewAt` datetime(3) DEFAULT NULL,
  `approvedAt` datetime(3) DEFAULT NULL,
  `rejectedAt` datetime(3) DEFAULT NULL,
  `cancelledAt` datetime(3) DEFAULT NULL,
  `stateNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `state` enum('PENDING','UNDER_REVIEW','APPROVED','REJECTED','CANCELLED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `TransportApplication_reference_key` (`reference`),
  UNIQUE KEY `TransportApplication_studentId_academicYear_semester_key` (`studentId`,`academicYear`,`semester`),
  KEY `TransportApplication_studentId_idx` (`studentId`),
  KEY `TransportApplication_routeId_idx` (`routeId`),
  KEY `TransportApplication_pickupStopId_idx` (`pickupStopId`),
  KEY `TransportApplication_dropoffStopId_idx` (`dropoffStopId`),
  KEY `TransportApplication_state_idx` (`state`),
  CONSTRAINT `TransportApplication_dropoffStopId_fkey` FOREIGN KEY (`dropoffStopId`) REFERENCES `RouteStop` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `TransportApplication_pickupStopId_fkey` FOREIGN KEY (`pickupStopId`) REFERENCES `RouteStop` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `TransportApplication_routeId_fkey` FOREIGN KEY (`routeId`) REFERENCES `Route` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `TransportApplication_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `Student` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `TransportApplication` WRITE;
/*!40000 ALTER TABLE `TransportApplication` DISABLE KEYS */;
INSERT INTO `TransportApplication` VALUES ('seed-transport-application-1','APP-00001','cmxkslty2000b6vgn67buxpa1','cmxkslu0r00116vgn1e5g2cyj','Transport Application 1','Transport Application 1','demo-multan-stop-21','demo-multan-stop-22','Best reached after five. Flagged for a quick look on Thursday.',NULL,NULL,NULL,NULL,NULL,NULL,'APPROVED','2026-12-12 19:13:18.689','2026-12-12 19:13:18.689'),('seed-transport-application-10','APP-00010','cmxkslty2000b6vgn67buxpa1','cmxkslu0h000v6vgngr26ob5d','2025-2026','Fall 2025','seed-route-stop-10','seed-route-stop-12','I travel to campus daily.',NULL,NULL,NULL,NULL,NULL,NULL,'PENDING','2026-12-12 19:13:18.742','2026-12-12 19:13:18.742'),('seed-transport-application-11','APP-00011','cmxkslty2000b6vgn67buxpa1','cmxkslu07000r6vgn75k7dky7','2025-2026','Spring 2026','seed-route-stop-2','seed-route-stop-5','I travel to campus daily.',NULL,'2026-11-21 13:30:00.000',NULL,NULL,NULL,NULL,'UNDER_REVIEW','2026-12-12 19:13:18.748','2026-12-12 19:13:18.748'),('seed-transport-application-12','APP-00012','cmxksltyz000j6vgnqn1fj6de','cmxkslu07000r6vgn75k7dky7','2026-2027','Fall 2026','seed-route-stop-2','seed-route-stop-5','I travel to campus daily.',NULL,'2026-10-30 09:15:00.000','2026-10-31 06:00:00.000',NULL,NULL,NULL,'APPROVED','2026-12-12 19:13:18.751','2026-12-12 19:13:18.751'),('seed-transport-application-13','APP-00013','cmxkslty2000b6vgn67buxpa1','cmxkslu0l000x6vgn2t18cpe3','2026-2027','Fall 2026','seed-route-stop-14','demo-multan-stop-16','I travel to campus daily.',NULL,'2026-12-12 19:17:18.074',NULL,NULL,NULL,NULL,'UNDER_REVIEW','2026-12-12 19:13:18.754','2026-12-12 19:17:18.075'),('seed-transport-application-14','APP-00014','cmxksltyo000f6vgnby1dudcc','cmxkslu0o000z6vgn3wf0iu7f','2026-2027','Fall 2026','demo-multan-stop-18','demo-multan-stop-19','I travel to campus daily.',NULL,'2026-10-23 10:15:00.000',NULL,NULL,NULL,NULL,'UNDER_REVIEW','2026-12-12 19:13:18.762','2026-12-12 19:13:18.762'),('seed-transport-application-2','APP-00002','cmxksltz8000n6vgnb7yz1i16','cmxkslu0h000v6vgngr26ob5d','2025-2026','Spring 2026','seed-route-stop-10','seed-route-stop-12','I travel to campus daily.',NULL,'2026-11-29 13:00:00.000',NULL,NULL,NULL,NULL,'APPROVED','2026-12-12 19:13:18.694','2026-12-12 19:13:18.694'),('seed-transport-application-3','APP-00003','cmxksltyo000f6vgnby1dudcc','cmxkslu0d000t6vgnrxz74g26','2025-2026','Spring 2026','seed-route-stop-7','seed-route-stop-8','I travel to campus daily.',NULL,'2026-11-11 08:45:00.000','2026-11-12 04:30:00.000',NULL,NULL,NULL,'APPROVED','2026-12-12 19:13:18.698','2026-12-12 19:13:18.698'),('seed-transport-application-4','APP-00004','cmxkslty2000b6vgn67buxpa1','cmxkslu0d000t6vgnrxz74g26','2023-2024','Spring 2024','seed-route-stop-7','seed-route-stop-8','I travel to campus daily.',NULL,NULL,NULL,NULL,NULL,NULL,'PENDING','2026-12-12 19:13:18.703','2026-12-12 19:13:18.703'),('seed-transport-application-5','APP-00005','cmxksltz8000n6vgnb7yz1i16','cmxkslu0d000t6vgnrxz74g26','2026-2027','Fall 2026','seed-route-stop-7','seed-route-stop-8','I travel to campus daily.',NULL,'2026-11-06 10:30:00.000',NULL,NULL,NULL,NULL,'UNDER_REVIEW','2026-12-12 19:13:18.709','2026-12-12 19:13:18.709'),('seed-transport-application-6','APP-00006','cmxkslty2000b6vgn67buxpa1','cmxkslu0o000z6vgn3wf0iu7f','2024-2025','Fall 2024','demo-multan-stop-18','demo-multan-stop-19','I travel to campus daily.',NULL,'2026-11-13 03:15:00.000','2026-11-14 13:30:00.000',NULL,NULL,NULL,'APPROVED','2026-12-12 19:13:18.719','2026-12-12 19:13:18.719'),('seed-transport-application-7','APP-00007','cmxkslty2000b6vgn67buxpa1','cmxkslu0d000t6vgnrxz74g26','2024-2025','Spring 2025','seed-route-stop-7','seed-route-stop-8','I travel to campus daily.',NULL,NULL,NULL,'2026-11-14 09:45:00.000',NULL,NULL,'REJECTED','2026-12-12 19:13:18.726','2026-12-12 19:13:18.726'),('seed-transport-application-8','APP-00008','cmxksltze000p6vgnx16n1bo2','cmxkslu07000r6vgn75k7dky7','2025-2026','Spring 2026','seed-route-stop-2','seed-route-stop-5','I travel to campus daily.',NULL,NULL,NULL,NULL,'2026-10-30 07:00:00.000',NULL,'APPROVED','2026-12-12 19:13:18.732','2026-12-12 19:13:18.732'),('seed-transport-application-9','APP-00009','cmxksltze000p6vgnx16n1bo2','cmxkslu0r00116vgn1e5g2cyj','2026-2027','Fall 2026','demo-multan-stop-21','demo-multan-stop-22','I travel to campus daily.',NULL,NULL,NULL,NULL,NULL,NULL,'PENDING','2026-12-12 19:13:18.737','2026-12-12 19:13:18.737');
/*!40000 ALTER TABLE `TransportApplication` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `Trip`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Trip` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `busId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `routeId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `driverId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `scheduledStart` datetime(3) NOT NULL,
  `scheduledEnd` datetime(3) DEFAULT NULL,
  `actualStart` datetime(3) DEFAULT NULL,
  `actualEnd` datetime(3) DEFAULT NULL,
  `delayMinutes` int DEFAULT NULL,
  `cancelReason` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `notes` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `delayedAt` datetime(3) DEFAULT NULL,
  `cancelledAt` datetime(3) DEFAULT NULL,
  `stateNote` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `state` enum('SCHEDULED','ONGOING','DELAYED','COMPLETED','CANCELLED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'SCHEDULED',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Trip_reference_key` (`reference`),
  KEY `Trip_busId_idx` (`busId`),
  KEY `Trip_routeId_idx` (`routeId`),
  KEY `Trip_driverId_idx` (`driverId`),
  KEY `Trip_state_idx` (`state`),
  KEY `Trip_scheduledStart_idx` (`scheduledStart`),
  CONSTRAINT `Trip_busId_fkey` FOREIGN KEY (`busId`) REFERENCES `Bus` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `Trip_driverId_fkey` FOREIGN KEY (`driverId`) REFERENCES `Driver` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `Trip_routeId_fkey` FOREIGN KEY (`routeId`) REFERENCES `Route` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `Trip` WRITE;
/*!40000 ALTER TABLE `Trip` DISABLE KEYS */;
INSERT INTO `Trip` VALUES ('cmxksprzw0006a9gni5p51w3s','TRP-00015','cmxkslu6o001v6vgn22fqqfo2','cmxkslu0d000t6vgnrxz74g26','cmxkslu87002m6vgnh3hoxed0','2026-12-12 19:16:00.000','2026-12-12 19:16:00.000',NULL,NULL,20,NULL,'nothing',NULL,NULL,NULL,'SCHEDULED','2026-12-12 19:16:22.651','2026-12-12 19:16:22.652'),('seed-trip-1','TRP-00001','cmxkslu7y002h6vgnsmx35s51','cmxkslu0d000t6vgnrxz74g26','cmxkslu8g002u6vgnevlnn9qt','2026-12-17 03:00:00.000','2026-12-17 03:45:00.000',NULL,NULL,90,NULL,NULL,NULL,NULL,NULL,'SCHEDULED','2026-12-12 19:13:19.206','2026-12-12 19:13:19.206'),('seed-trip-10','TRP-00010','cmxkslu7e00256vgncqlc64sl','cmxkslu0l000x6vgn2t18cpe3','cmxkslu8a002o6vgntxsjm9d7','2026-12-26 03:00:00.000','2026-12-26 03:45:00.000',NULL,NULL,30,NULL,NULL,NULL,NULL,NULL,'SCHEDULED','2026-12-12 19:13:19.240','2026-12-12 19:13:19.240'),('seed-trip-11','TRP-00011','cmxkslu7a00236vgnyzj33qgb','cmxkslu0r00116vgn1e5g2cyj','cmxkslu8b002p6vgngrus8p3v','2026-12-04 03:00:00.000','2026-12-04 03:45:00.000','2026-12-04 03:00:00.000','2026-12-04 03:45:00.000',30,NULL,NULL,NULL,NULL,NULL,'COMPLETED','2026-12-12 19:13:19.245','2026-12-12 19:13:19.245'),('seed-trip-12','TRP-00012','cmxkslu7n002b6vgnln85p33v','cmxkslu07000r6vgn75k7dky7','cmxkslu8d002r6vgn8c361d3j','2026-12-03 03:00:00.000','2026-12-03 03:45:00.000','2026-12-03 03:00:00.000','2026-12-03 03:45:00.000',NULL,NULL,NULL,NULL,NULL,NULL,'COMPLETED','2026-12-12 19:13:19.252','2026-12-12 19:13:19.252'),('seed-trip-13','TRP-00013','cmxkslu7r002f6vgnlbwrlnbc','cmxkslu0h000v6vgngr26ob5d','cmxkslu86002l6vgngcazfjyc','2026-12-29 03:00:00.000','2026-12-29 03:45:00.000',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'SCHEDULED','2026-12-12 19:13:19.255','2026-12-12 19:13:19.255'),('seed-trip-14','TRP-00014','cmxkslu7500216vgngo5szr2c','cmxkslu07000r6vgn75k7dky7','cmxkslu83002j6vgndkpmdxhe','2026-12-01 03:00:00.000','2026-12-01 03:45:00.000','2026-12-01 03:00:00.000','2026-12-01 03:45:00.000',60,NULL,NULL,NULL,NULL,NULL,'COMPLETED','2026-12-12 19:13:19.257','2026-12-12 19:13:19.257'),('seed-trip-2','TRP-00002','cmxkslu6o001v6vgn22fqqfo2','cmxkslu0h000v6vgngr26ob5d','cmxkslu8a002o6vgntxsjm9d7','2026-12-13 03:00:00.000','2026-12-13 03:45:00.000','2026-12-13 03:00:00.000','2026-12-13 03:45:00.000',30,NULL,NULL,NULL,NULL,NULL,'COMPLETED','2026-12-12 19:13:19.213','2026-12-12 19:13:19.213'),('seed-trip-3','TRP-00003','cmxkslu7500216vgngo5szr2c','cmxkslu0r00116vgn1e5g2cyj','cmxkslu8c002q6vgne70vngmf','2026-12-12 03:00:00.000','2026-12-12 03:45:00.000','2026-12-12 03:00:00.000','2026-12-12 03:45:00.000',30,NULL,NULL,NULL,NULL,NULL,'COMPLETED','2026-12-12 19:13:19.217','2026-12-12 19:13:19.217'),('seed-trip-4','TRP-00004','cmxkslu6u001x6vgnpgbfzuz1','cmxkslu0d000t6vgnrxz74g26',NULL,'2026-12-20 03:00:00.000','2026-12-20 03:45:00.000',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'SCHEDULED','2026-12-12 19:13:19.220','2026-12-12 19:13:19.220'),('seed-trip-5','TRP-00005','cmxkslu7p002d6vgn8be4kznx','cmxkslu0l000x6vgn2t18cpe3','cmxkslu8a002o6vgntxsjm9d7','2026-12-10 03:00:00.000','2026-12-10 03:45:00.000','2026-12-10 03:00:00.000','2026-12-10 03:45:00.000',NULL,NULL,NULL,NULL,NULL,NULL,'COMPLETED','2026-12-12 19:13:19.224','2026-12-12 19:13:19.224'),('seed-trip-6','TRP-00006','cmxkslu7k00296vgn4ufktav8','cmxkslu0h000v6vgngr26ob5d','cmxkslu8j002v6vgnx8xp84yv','2026-12-09 03:00:00.000','2026-12-09 03:45:00.000','2026-12-09 03:00:00.000','2026-12-09 03:45:00.000',60,NULL,NULL,NULL,NULL,NULL,'COMPLETED','2026-12-12 19:13:19.227','2026-12-12 19:13:19.227'),('seed-trip-7','TRP-00007','cmxkslu7n002b6vgnln85p33v','cmxkslu0o000z6vgn3wf0iu7f','cmxkslu83002j6vgndkpmdxhe','2026-12-08 03:00:00.000','2026-12-08 03:45:00.000','2026-12-08 03:00:00.000','2026-12-08 03:45:00.000',90,NULL,NULL,NULL,NULL,NULL,'COMPLETED','2026-12-12 19:13:19.230','2026-12-12 19:13:19.230'),('seed-trip-8','TRP-00008','cmxkslu7k00296vgn4ufktav8','cmxkslu0d000t6vgnrxz74g26',NULL,'2026-12-07 03:00:00.000','2026-12-07 03:45:00.000','2026-12-07 03:00:00.000','2026-12-07 03:45:00.000',45,NULL,NULL,NULL,'2026-12-02 05:15:00.000',NULL,'CANCELLED','2026-12-12 19:13:19.233','2026-12-12 19:13:19.233'),('seed-trip-9','TRP-00009','cmxkslu7a00236vgnyzj33qgb','cmxkslu0h000v6vgngr26ob5d',NULL,'2026-12-25 03:00:00.000','2026-12-25 03:45:00.000',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'SCHEDULED','2026-12-12 19:13:19.236','2026-12-12 19:13:19.236');
/*!40000 ALTER TABLE `Trip` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `User`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `User` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `passwordHash` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `firstName` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `lastName` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('ADMIN','USER','STUDENT','TRANSPORT_HEAD','DRIVER') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'USER',
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `User_email_key` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `User` WRITE;
/*!40000 ALTER TABLE `User` DISABLE KEYS */;
INSERT INTO `User` VALUES ('cmxkslt3k00006vgnx0bfa07o','larsredmond@bustrackr.dev','reset-by-start-sh','Muhammad','Ahmed','ADMIN',1,'2026-12-12 19:13:17.456','2026-12-12 19:13:17.456'),('cmxkslt6d00016vgnfs37uns0','zainablozano@bustrackr.dev','reset-by-start-sh','Ayesha','Ahmed','STUDENT',1,'2026-12-12 19:13:17.557','2026-12-12 19:13:17.557'),('cmxkslte300026vgntvetmt5f','imogendahl@bustrackr.dev','reset-by-start-sh','Sadia','Batool','TRANSPORT_HEAD',1,'2026-12-12 19:13:17.835','2026-12-12 19:13:17.835'),('cmxksltgp00036vgn6a9v2qtm','sorenmacaulay@bustrackr.dev','reset-by-start-sh','Muhammad','Aslam','DRIVER',1,'2026-12-12 19:13:17.929','2026-12-12 19:13:17.929'),('cmxksltj300046vgnfy6c956g','felixpetrov@bustrackr.dev','reset-by-start-sh','Muhammad','Abdullah','STUDENT',1,'2026-12-12 19:13:18.016','2026-12-12 19:13:18.016'),('cmxksltlx00056vgn8pq9h7fy','meilarsen@bustrackr.dev','reset-by-start-sh','Fatima','Noor','STUDENT',1,'2026-12-12 19:13:18.117','2026-12-12 19:13:18.117'),('cmxkslto300066vgn04hstifk','yararomero@bustrackr.dev','reset-by-start-sh','Ali','Hassan','STUDENT',1,'2026-12-12 19:13:18.195','2026-12-12 19:13:18.195'),('cmxksltq700076vgn16g73bar','bilalkowalski@bustrackr.dev','reset-by-start-sh','Maryam','Fatima','STUDENT',1,'2026-12-12 19:13:18.271','2026-12-12 19:13:18.271'),('cmxksltsc00086vgnddc4vdxl','avanguyen@bustrackr.dev','reset-by-start-sh','Usman','Ali','STUDENT',1,'2026-12-12 19:13:18.348','2026-12-12 19:13:18.348'),('cmxksltui00096vgn0e2adzrt','hanabaker@bustrackr.dev','reset-by-start-sh','Zainab','Malik','STUDENT',1,'2026-12-12 19:13:18.426','2026-12-12 19:13:18.426'),('cmxksltwr000a6vgnisauv48v','tomasowens@bustrackr.dev','reset-by-start-sh','Ahmad','Raza','STUDENT',1,'2026-12-12 19:13:18.507','2026-12-12 19:13:18.507');
/*!40000 ALTER TABLE `User` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `WorkflowEvent`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `WorkflowEvent` (
  `id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `workflow` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `entity` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `recordId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `from` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `to` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `action` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `actorId` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `actorRole` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `note` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `cause` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `WorkflowEvent_entity_recordId_createdAt_idx` (`entity`,`recordId`,`createdAt`),
  KEY `WorkflowEvent_workflow_action_idx` (`workflow`,`action`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `WorkflowEvent` WRITE;
/*!40000 ALTER TABLE `WorkflowEvent` DISABLE KEYS */;
INSERT INTO `WorkflowEvent` VALUES ('cmxkslty9000c6vgn2ozyywzx','studentFlow','Student','cmxkslty2000b6vgn67buxpa1',NULL,'AWAITING_APPROVAL','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksltyi000e6vgnkni8chfd','studentFlow','Student','cmxksltyg000d6vgnrze1ua7p',NULL,'APPROVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksltyq000g6vgn9m0m9s15','studentFlow','Student','cmxksltyo000f6vgnby1dudcc',NULL,'DEACTIVATED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksltyw000i6vgnrzv7l7mf','studentFlow','Student','cmxksltyu000h6vgn8741j8om',NULL,'AWAITING_APPROVAL','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksltz1000k6vgnt6i7lczt','studentFlow','Student','cmxksltyz000j6vgnqn1fj6de',NULL,'APPROVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksltz5000m6vgn3flqyq1b','studentFlow','Student','cmxksltz4000l6vgnsj6zxav4',NULL,'DEACTIVATED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksltza000o6vgnevqh64ph','studentFlow','Student','cmxksltz8000n6vgnb7yz1i16',NULL,'AWAITING_APPROVAL','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksltzg000q6vgnwy3czmnb','studentFlow','Student','cmxksltze000p6vgnx16n1bo2',NULL,'AWAITING_APPROVAL','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu0a000s6vgnt77ra8z7','routeFlow','Route','cmxkslu07000r6vgn75k7dky7',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu0f000u6vgn9esyakyl','routeFlow','Route','cmxkslu0d000t6vgnrxz74g26',NULL,'SUSPENDED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu0i000w6vgnkpfukqxk','routeFlow','Route','cmxkslu0h000v6vgngr26ob5d',NULL,'TEMPORARILY_CLOSED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu0m000y6vgn9vqb0lro','routeFlow','Route','cmxkslu0l000x6vgn2t18cpe3',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu0p00106vgn8og78fnn','routeFlow','Route','cmxkslu0o000z6vgn3wf0iu7f',NULL,'SUSPENDED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu0s00126vgnox5avsrv','routeFlow','Route','cmxkslu0r00116vgn1e5g2cyj',NULL,'TEMPORARILY_CLOSED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu1v00136vgn10d0zhtm','transportApplicationFlow','TransportApplication','seed-transport-application-1',NULL,'PENDING','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu1z00146vgnw7zd3r7l','transportApplicationFlow','TransportApplication','seed-transport-application-2',NULL,'UNDER_REVIEW','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu2300156vgn258jzbnh','transportApplicationFlow','TransportApplication','seed-transport-application-3',NULL,'APPROVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu2800166vgn2t40qq5c','transportApplicationFlow','TransportApplication','seed-transport-application-4',NULL,'PENDING','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu2f00176vgnm5jcput5','transportApplicationFlow','TransportApplication','seed-transport-application-5',NULL,'UNDER_REVIEW','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu2p00186vgnb7wj3u7t','transportApplicationFlow','TransportApplication','seed-transport-application-6',NULL,'APPROVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu2w00196vgn0qaro598','transportApplicationFlow','TransportApplication','seed-transport-application-7',NULL,'REJECTED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu31001a6vgnhe78diaq','transportApplicationFlow','TransportApplication','seed-transport-application-8',NULL,'CANCELLED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu37001b6vgn7eug873d','transportApplicationFlow','TransportApplication','seed-transport-application-9',NULL,'PENDING','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu3b001c6vgnmgz9mta2','transportApplicationFlow','TransportApplication','seed-transport-application-10',NULL,'PENDING','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu3g001d6vgnpaqcqonn','transportApplicationFlow','TransportApplication','seed-transport-application-11',NULL,'UNDER_REVIEW','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu3k001e6vgn0qmpxujz','transportApplicationFlow','TransportApplication','seed-transport-application-12',NULL,'APPROVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu3n001f6vgne6qqqo8y','transportApplicationFlow','TransportApplication','seed-transport-application-13',NULL,'PENDING','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu3v001g6vgnrz6qa3qz','transportApplicationFlow','TransportApplication','seed-transport-application-14',NULL,'UNDER_REVIEW','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu42001h6vgndi7jcq3y','feeVoucherFlow','FeeVoucher','seed-fee-voucher-1',NULL,'UPLOADED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu48001i6vgnrpct1k91','feeVoucherFlow','FeeVoucher','seed-fee-voucher-2',NULL,'UNDER_REVIEW','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu4f001j6vgn9twki749','feeVoucherFlow','FeeVoucher','seed-fee-voucher-3',NULL,'UPLOADED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu4k001k6vgn0569tn6n','feeVoucherFlow','FeeVoucher','seed-fee-voucher-4',NULL,'UNDER_REVIEW','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu4p001l6vgndzy3z54s','feeVoucherFlow','FeeVoucher','seed-fee-voucher-5',NULL,'VERIFIED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu4u001m6vgnok1gno60','feeVoucherFlow','FeeVoucher','seed-fee-voucher-6',NULL,'REJECTED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu4y001n6vgn0n7bo59v','feeVoucherFlow','FeeVoucher','seed-fee-voucher-7',NULL,'UPLOADED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu54001o6vgn4nvukovz','feeVoucherFlow','FeeVoucher','seed-fee-voucher-8',NULL,'UPLOADED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu5c001p6vgnarl3xwi7','feeVoucherFlow','FeeVoucher','seed-fee-voucher-9',NULL,'UNDER_REVIEW','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu5h001q6vgnwhilt3xp','feeVoucherFlow','FeeVoucher','seed-fee-voucher-10',NULL,'UPLOADED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu5k001r6vgn15skz9x9','feeVoucherFlow','FeeVoucher','seed-fee-voucher-11',NULL,'UNDER_REVIEW','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu5o001s6vgnolo7q77o','feeVoucherFlow','FeeVoucher','seed-fee-voucher-12',NULL,'VERIFIED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu5s001t6vgnc4ptkh38','feeVoucherFlow','FeeVoucher','seed-fee-voucher-13',NULL,'REJECTED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu5w001u6vgnm2paokaz','feeVoucherFlow','FeeVoucher','seed-fee-voucher-14',NULL,'UPLOADED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu6r001w6vgntxvagbh1','busFlow','Bus','cmxkslu6o001v6vgn22fqqfo2',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu6w001y6vgn42lc2xzf','busFlow','Bus','cmxkslu6u001x6vgnpgbfzuz1',NULL,'INACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu7200206vgn5iuge9cu','busFlow','Bus','cmxkslu70001z6vgngd75gqsh',NULL,'UNDER_MAINTENANCE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu7800226vgnmurij38y','busFlow','Bus','cmxkslu7500216vgngo5szr2c',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu7b00246vgno4tfduso','busFlow','Bus','cmxkslu7a00236vgnyzj33qgb',NULL,'INACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu7f00266vgnn5fiy5xt','busFlow','Bus','cmxkslu7e00256vgncqlc64sl',NULL,'UNDER_MAINTENANCE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu7i00286vgnn8l6d7d2','busFlow','Bus','cmxkslu7h00276vgnquzga67t',NULL,'RETIRED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu7l002a6vgnp2yv84ry','busFlow','Bus','cmxkslu7k00296vgn4ufktav8',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu7o002c6vgng2fphjqo','busFlow','Bus','cmxkslu7n002b6vgnln85p33v',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu7q002e6vgny4s7pi4o','busFlow','Bus','cmxkslu7p002d6vgn8be4kznx',NULL,'INACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu7t002g6vgn70v5946u','busFlow','Bus','cmxkslu7r002f6vgnlbwrlnbc',NULL,'UNDER_MAINTENANCE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslu7y002i6vgnxgm8qcul','busFlow','Bus','cmxkslu7y002h6vgnsmx35s51',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslub6002x6vgntabgwzv0','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-1',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslubc002y6vgnth1i5omt','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-2',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslubp002z6vgn2ycckfwv','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-3',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluc400306vgnx83bwhvd','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-4',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslucb00316vgn7bt4ln10','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-5',NULL,'COMPLETED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslucf00326vgnjeb5p9z7','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-6',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslucn00336vgn9zt0tt8d','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-7',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslucs00346vgnoltbn0pn','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-8',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslucv00356vgnxp7fh7yv','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-9',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslucy00366vgnrxf8xn1b','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-10',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslud200376vgn3vsywtnu','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-11',NULL,'COMPLETED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslud500386vgnwcp4yven','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-12',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslud700396vgnz3izaxd8','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-13',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluda003a6vgn4u2tyeru','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-14',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksludc003b6vgnn90agxos','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-15',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksludf003c6vgnjp7lhxz5','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-16',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksludl003d6vgn9l8x9lsi','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-17',NULL,'COMPLETED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksludp003e6vgnm06sdto6','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-18',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluds003f6vgnubfsp0vn','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-19',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksludv003g6vgnzhrz0avy','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-20',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksludy003h6vgn85p3tyv7','maintenanceLogFlow','MaintenanceLog','seed-maintenance-log-21',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslue5003j6vgnyoiqm3um','busCardFlow','BusCard','cmxkslue3003i6vgnn9d0v7sg',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluec003l6vgnkmdf5ykb','busCardFlow','BusCard','cmxkslue8003k6vgn143r455b',NULL,'SUSPENDED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslueg003n6vgnds7vf9hk','busCardFlow','BusCard','cmxkslueg003m6vgn2546ej5x',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluem003p6vgnvsxey7xc','busCardFlow','BusCard','cmxksluel003o6vgn8djyny9t',NULL,'SUSPENDED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslueq003r6vgnpaj2bffw','busCardFlow','BusCard','cmxksluep003q6vgn8bgbisnw',NULL,'REVOKED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluev003t6vgn4clk4dte','busCardFlow','BusCard','cmxkslueu003s6vgnah1xgk74',NULL,'EXPIRED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluez003v6vgnsjn0dwxw','busCardFlow','BusCard','cmxksluey003u6vgnyydhatob',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluf2003x6vgnspg463u5','busCardFlow','BusCard','cmxksluf1003w6vgnv3tqu7jf',NULL,'ACTIVE','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslug8004a6vgnql967huv','tripFlow','Trip','seed-trip-1',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluge004b6vgn7v2e0zku','tripFlow','Trip','seed-trip-2',NULL,'ONGOING','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslugi004c6vgnccsr6roj','tripFlow','Trip','seed-trip-3',NULL,'DELAYED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslugl004d6vgnp48x1kma','tripFlow','Trip','seed-trip-4',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslugp004e6vgn4glcn2gg','tripFlow','Trip','seed-trip-5',NULL,'ONGOING','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslugr004f6vgnz9axkas7','tripFlow','Trip','seed-trip-6',NULL,'DELAYED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslugv004g6vgn5cvo0x5i','tripFlow','Trip','seed-trip-7',NULL,'COMPLETED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslugy004h6vgnizx2vr5y','tripFlow','Trip','seed-trip-8',NULL,'CANCELLED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluh1004i6vgn72whzsog','tripFlow','Trip','seed-trip-9',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluh4004j6vgnb45abvq1','tripFlow','Trip','seed-trip-10',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluha004k6vgngur90ehe','tripFlow','Trip','seed-trip-11',NULL,'ONGOING','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluhh004l6vgnk19n5urf','tripFlow','Trip','seed-trip-12',NULL,'DELAYED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluhj004m6vgn7eis390o','tripFlow','Trip','seed-trip-13',NULL,'SCHEDULED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluhm004n6vgn2pzntzq6','tripFlow','Trip','seed-trip-14',NULL,'ONGOING','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluid004o6vgndz9rm6e5','busIssueFlow','BusIssue','seed-bus-issue-1',NULL,'OPEN','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluig004p6vgnnmcnjccn','busIssueFlow','BusIssue','seed-bus-issue-2',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluik004q6vgnj8erkwte','busIssueFlow','BusIssue','seed-bus-issue-3',NULL,'RESOLVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluim004r6vgnlgqf7277','busIssueFlow','BusIssue','seed-bus-issue-4',NULL,'OPEN','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluip004s6vgndv0q1yrh','busIssueFlow','BusIssue','seed-bus-issue-5',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluit004t6vgnt7b4tven','busIssueFlow','BusIssue','seed-bus-issue-6',NULL,'RESOLVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluiw004u6vgnww1o0cx4','busIssueFlow','BusIssue','seed-bus-issue-7',NULL,'CLOSED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluj0004v6vgnkwzwqgno','busIssueFlow','BusIssue','seed-bus-issue-8',NULL,'OPEN','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluj9004w6vgnsqoow9fa','busIssueFlow','BusIssue','seed-bus-issue-9',NULL,'OPEN','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslukl004x6vgnx10oa5d7','busIssueFlow','BusIssue','seed-bus-issue-10',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslulf004y6vgn4cvxupo3','busIssueFlow','BusIssue','seed-bus-issue-11',NULL,'RESOLVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslumc004z6vgnxk5gne2z','busIssueFlow','BusIssue','seed-bus-issue-12',NULL,'OPEN','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslumn00506vgnftsdvge6','busIssueFlow','BusIssue','seed-bus-issue-13',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslund00516vgn814wolbf','busIssueFlow','BusIssue','seed-bus-issue-14',NULL,'RESOLVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluo600526vgn6ts4mf71','complaintFlow','Complaint','seed-complaint-1',NULL,'OPEN','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluoq00536vgnsa48l8v4','complaintFlow','Complaint','seed-complaint-2',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslup600546vgnhlztmpo9','complaintFlow','Complaint','seed-complaint-3',NULL,'RESOLVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslup900556vgnazh1ytnk','complaintFlow','Complaint','seed-complaint-4',NULL,'OPEN','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslupc00566vgnhyh311xm','complaintFlow','Complaint','seed-complaint-5',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslupj00576vgnh4qfepsw','complaintFlow','Complaint','seed-complaint-6',NULL,'RESOLVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslupn00586vgno7ud4dns','complaintFlow','Complaint','seed-complaint-7',NULL,'CLOSED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslupr00596vgn6hor70kw','complaintFlow','Complaint','seed-complaint-8',NULL,'OPEN','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluq4005a6vgnuece5ufc','complaintFlow','Complaint','seed-complaint-9',NULL,'OPEN','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluq9005b6vgnlphze8oq','complaintFlow','Complaint','seed-complaint-10',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluqo005c6vgn31f5w0ks','complaintFlow','Complaint','seed-complaint-11',NULL,'RESOLVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksluqy005d6vgnnuyv2l0f','complaintFlow','Complaint','seed-complaint-12',NULL,'OPEN','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslur1005e6vgnak8ud3db','complaintFlow','Complaint','seed-complaint-13',NULL,'IN_PROGRESS','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxkslur4005f6vgnotehvlcv','complaintFlow','Complaint','seed-complaint-14',NULL,'RESOLVED','seed','system','SYSTEM',NULL,NULL,'2026-12-12 19:13:16.106'),('cmxksoq9b0004a9gn7tsoczsh','busCardFlow','BusCard','cmxksluf1003w6vgnv3tqu7jf','ACTIVE','SUSPENDED','suspendCard','cmxkslt3k00006vgnx0bfa07o','ADMIN','suspend this card',NULL,'2026-12-12 19:15:33.742'),('cmxksps000007a9gno309jwo4','tripFlow','Trip','cmxksprzw0006a9gni5p51w3s',NULL,'SCHEDULED','create','cmxkslt3k00006vgnx0bfa07o','ADMIN',NULL,NULL,'2026-12-12 19:16:22.655'),('cmxksqyr90008a9gn04qpigut','transportApplicationFlow','TransportApplication','seed-transport-application-13','PENDING','UNDER_REVIEW','startReview','cmxkslt3k00006vgnx0bfa07o','ADMIN',NULL,NULL,'2026-12-12 19:17:18.066');
/*!40000 ALTER TABLE `WorkflowEvent` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `_prisma_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int unsigned NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `_prisma_migrations` WRITE;
/*!40000 ALTER TABLE `_prisma_migrations` DISABLE KEYS */;
INSERT INTO `_prisma_migrations` VALUES ('142e4698-1218-44f8-9d6e-c0f30ffb60c3','1bb86e1dc101f4b9a73bfa79d2876f7bb0095e32cafb40cc9db1790c893a246f','2026-12-16 17:39:59.727','20261216120000_init',NULL,NULL,'2026-12-16 17:39:57.724',1),('d384a89a-6f3f-4a1a-986d-6bac4388b6e6','0904cb6c653351fd4a3923b7e04b497436846bf5769c83babb327e5ed79af236','2026-12-16 17:42:13.529','20261216130000_position_source',NULL,NULL,'2026-12-16 17:42:13.449',1);
/*!40000 ALTER TABLE `_prisma_migrations` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

