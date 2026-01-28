import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('area_portals')
@Index(['slug'])
@Index(['customDomain'])
export class AreaPortal {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  slug: string;

  @Column()
  name: string;

  @Column('text', { nullable: true })
  description: string;

  @Column({ nullable: true })
  logo: string;

  @Column('json', { nullable: true })
  branding: {
    primaryColor?: string;
    secondaryColor?: string;
  };

  @Column({ nullable: true })
  customDomain: string;

  @Column('simple-array', { nullable: true })
  categories: string[];

  @Column('json', { nullable: true })
  geoDefinition: {
    type: 'polygon' | 'radius' | 'admin_area';
    coordinates?: number[][];
    radius?: number;
    adminAreaCode?: string;
  };

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
