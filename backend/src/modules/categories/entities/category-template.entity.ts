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
import { Category } from './category.entity';

@Entity('category_templates')
@Index(['categoryId'])
export class CategoryTemplate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  categoryId: string;

  @ManyToOne(() => Category)
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column('json')
  inputFields: Array<{
    name: string;
    type: 'text' | 'number' | 'select' | 'multiselect' | 'checkbox' | 'date' | 'time' | 'textarea';
    label: string;
    required: boolean;
    options?: string[];
    validation?: Record<string, any>;
  }>;

  @Column('json', { nullable: true })
  approvalWorkflow: Array<{
    step: number;
    role: string;
    autoApprove: boolean;
  }>;

  @Column({
    type: 'enum',
    enum: ['time_slot', 'daily', 'quantity', 'capacity'],
    default: 'time_slot',
  })
  inventoryModel: 'time_slot' | 'daily' | 'quantity' | 'capacity';

  @Column('json', { nullable: true })
  pricingModel: {
    type: 'flat' | 'hourly' | 'daily' | 'quantity';
    basePrice: number;
  };

  @Column('json', { nullable: true })
  terms: {
    cancellationPolicy: string;
    rules: string[];
  };

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
