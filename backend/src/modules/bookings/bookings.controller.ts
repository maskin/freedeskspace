import { Controller, Get, Post, Body, Param, UseGuards, ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('bookings')
@Controller('bookings')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all bookings' })
  async findAll() {
    const bookings = await this.bookingsService.findAll();
    return { data: bookings };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get booking by ID' })
  async findOne(@Param('id') id: string) {
    const booking = await this.bookingsService.findOne(id);
    return { data: booking };
  }

  @Post()
  @ApiOperation({ summary: 'Create a new booking' })
  async create(@Body() createBookingDto: any) {
    const booking = await this.bookingsService.create(createBookingDto);
    return {
      data: booking,
      message: 'Booking created successfully',
    };
  }

  @Post(':id/cancel')
  @ApiOperation({ summary: 'Cancel booking' })
  async cancel(@Param('id') id: string) {
    const booking = await this.bookingsService.cancel(id);
    return {
      data: booking,
      message: 'Booking cancelled successfully',
    };
  }
}
