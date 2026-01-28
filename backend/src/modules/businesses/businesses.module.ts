import { Module } from '@nestjs/common';
import { BusinessesModule } from './businesses.service';

@Module({
  providers: [BusinessesModule],
  exports: [BusinessesModule],
})
export class BusinessesModule {
  // Placeholder for Phase 3: Business Management
  // Will implement business entities, facilities, and business-user relationships
}
