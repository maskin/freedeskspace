import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';

@Entity('assets')
@Index(['tenantId'])
@Index(['areaId'])
@Index(['categoryId'])
@Index(['businessId'])
export class Asset {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  tenantId: string;

  @Column({ nullable: true })
  areaId: string;

  @Column()
  categoryId: string;

  @Column()
  businessId: string;

  @Column()
  facilityId: string;

  @Column()
  name: string;

  @Column('text')
  description: string;

  @Column('simple-array', { nullable: true })
  images: string[];

  @Column('json', { nullable: true })
  customAttributes: Record<string, any>;

  @Column('json', { nullable: true })
  location: {
    address: string;
    city: string;
    postalCode: string;
    latitude: number;
    longitude: number;
  };

  @Column('json', { nullable: true })
  amenities: string[];

  @Column('json', { nullable: true })
  pricingRules: Array<{
    type: 'flat' | 'hourly' | 'daily';
    amount: number;
    currency: string;
  }>;

  @Column('json', { nullable: true })
  availabilityRules: Array<{
    dayOfWeek: number;
    startTime: string;
    endTime: string;
  }>;

  @Column({ default: 'draft' })
  status: 'draft' | 'pending_approval' | 'active' | 'inactive';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
