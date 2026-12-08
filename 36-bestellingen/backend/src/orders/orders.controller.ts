import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import type { RequestWithUser } from '../auth/auth.guard.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import type { Order } from './order.js';
import { OrdersService } from './orders.service.js';

@ApiTags('orders')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(
    @Req() request: RequestWithUser,
    @Body() dto: CreateOrderDto,
  ): Promise<Order> {
    return this.ordersService.create(request.user.sub, dto);
  }

  // Het id van de gebruiker komt uit het token, niet uit het adres.
  // Zo kan niemand de bestellingen van iemand anders opvragen.
  @Get('mine')
  findMine(@Req() request: RequestWithUser): Promise<Order[]> {
    return this.ordersService.findForUser(request.user.sub);
  }
}
