import { Module } from '@nestjs/common';
import { AdminModule as AdminService } from './admin.service';

@Module({
  providers: [AdminService],
  exports: [AdminService],
})
export class AdminModule {
  // Placeholder for Phase 7: Admin Dashboard
  // Will implement user management, asset moderation, system settings
}
