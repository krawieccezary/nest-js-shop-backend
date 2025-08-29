import { Controller, Get, Param } from '@nestjs/common';
import { ProductService } from '@product/domain/product.service';
import { Product } from '@product/domain/product.entity';

@Controller('products')
export class ProductsController {
  constructor(
    private productService: ProductService
  ) {}

  @Get()
  getProducts(): Promise<Product[]> {
    return this.productService.findAll();
  }

  @Get(':id')
  getProduct(@Param('id') id: string): Promise<Product | null> {
    return this.productService.findById(id);
  }
}