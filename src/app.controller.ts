import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

const products: any[] = [
  {
    id: 1,
    name: 'Samsung Smart Watch',
    category: 'Electronics',
  },

  {
    id: 2,
    name: 'Huwaei Smart Watch',
    category: 'Electronics',
  },

  {
    id: 3,
    name: 'Walton Phone',
    category: 'Electronics',
  },
];

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('products')
  getProducts(
    @Query('limit') limit: string,
    @Query('category') category: string,
  ) {
    console.log('Limit', limit, category);

    if (limit) {
      return products.slice(0, limit);
    }

    return products;
  }
}
