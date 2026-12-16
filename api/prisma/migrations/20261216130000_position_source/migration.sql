ALTER TABLE `LiveBusLocation` ADD COLUMN `source` VARCHAR(16) NULL;
CREATE INDEX `GpsLog_deviceId_recordedAt_idx` ON `GpsLog`(`deviceId`, `recordedAt`);
