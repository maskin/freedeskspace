import { dataSourceOptions } from '../config/typeorm.config';
import { DataSource } from 'typeorm';
import { seedInitialData } from './initial-data.seed';
import { seedCategoryTemplates } from './category-templates.seed';

async function runSeed() {
  console.log('🌱 Starting database seed...');

  const dataSource = new DataSource(dataSourceOptions);

  try {
    await dataSource.initialize();
    console.log('✅ Database connection established');

    await seedInitialData(dataSource);
    await seedCategoryTemplates(dataSource);

    await dataSource.destroy();
    console.log('✅ Database connection closed');
    console.log('🎉 All seeds completed successfully');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

runSeed();
