import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Asset } from './entities/asset.entity';

@Injectable()
export class AssetsService {
  constructor(
    @InjectRepository(Asset)
    private assetsRepository: Repository<Asset>,
  ) {}

  async create(createAssetDto: any): Promise<Asset> {
    const asset = this.assetsRepository.create(createAssetDto);
    return await this.assetsRepository.save(asset);
  }

  async findAll(tenantId?: string): Promise<Asset[]> {
    const queryBuilder = this.assetsRepository.createQueryBuilder('asset');

    if (tenantId) {
      queryBuilder.where('asset.tenantId = :tenantId', { tenantId });
    }

    return await queryBuilder.getMany();
  }

  async findOne(id: string): Promise<Asset> {
    const asset = await this.assetsRepository.findOne({ where: { id } });
    if (!asset) {
      throw new NotFoundException(`Asset with ID ${id} not found`);
    }
    return asset;
  }

  async search(filters: any): Promise<Asset[]> {
    // TODO: Implement search with filters
    return await this.assetsRepository.find();
  }
}
