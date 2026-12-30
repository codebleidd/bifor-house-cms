import * as migration_20260922_131453 from './20260922_131453';
import * as migration_20261230_224052_booking_request from './20261230_224052_booking_request';

export const migrations = [
  {
    up: migration_20260922_131453.up,
    down: migration_20260922_131453.down,
    name: '20260922_131453',
  },
  {
    up: migration_20261230_224052_booking_request.up,
    down: migration_20261230_224052_booking_request.down,
    name: '20261230_224052_booking_request'
  },
];
