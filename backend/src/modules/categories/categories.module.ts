import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesService } from './categories.service';
import { CategoryTemplatesService } from './category-templates.service';
import { CategoriesController } from './categories.controller';
import { CategoryTemplatesController } from './category-templates.controller';
import { Category } from './entities/category.entity';
import { CategoryTemplate } from './entities/category-template.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Category, CategoryTemplate])],
  controllers: [CategoriesController, CategoryTemplatesController],
  providers: [CategoriesService, CategoryTemplatesService],
  exports: [CategoriesService, CategoryTemplatesService],
})
export class CategoriesModule {}
