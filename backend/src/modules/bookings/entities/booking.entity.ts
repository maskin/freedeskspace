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

@Entity('bookings')
@Index(['userId'])
@Index(['assetId'])
@Index(['businessId'])
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  assetId: string;

  @Column()
  businessId: string;

  @Column()
  tenantId: string;

  @Column('json')
  bookingItems: Array<{
    assetId: string;
    date: string;
    startTime?: string;
    endTime?: string;
    quantity?: number;
  }>;

  @Column('json')
  pricing: {
    subtotal: number;
    fee: number;
    total: number;
    currency: string;
  };

  @Column({
    type: 'enum',
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending',
  })
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';

  @Column({ default: false })
  requiresApproval: boolean;

  @Column({ nullable: true })
  approvedBy: string;

  @Column({ nullable: true })
  approvedAt: Date;

  @Column({ nullable: true })
  cancelledAt: Date;

  @Column({ nullable: true })
  cancellationReason: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
