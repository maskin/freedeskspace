import { Controller, Get, Post, Body, Param, UseGuards, ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/common';
import { AssetsService } from './assets.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('assets')
@Controller('assets')
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all assets' })
  async findAll() {
    const assets = await this.assetsService.findAll();
    return { data: assets };
  }

  @Public()
  @Get('search')
  @ApiOperation({ summary: 'Search assets' })
  async search(@Body() filters: any) {
    const assets = await this.assetsService.search(filters);
    return { data: assets };
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get asset by ID' })
  async findOne(@Param('id') id: string) {
    const asset = await this.assetsService.findOne(id);
    return { data: asset };
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new asset' })
  async create(@Body() createAssetDto: any) {
    const asset = await this.assetsService.create(createAssetDto);
    return {
      data: asset,
      message: 'Asset created successfully',
    };
  }
}
