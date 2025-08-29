import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '@product/domain/product.entity';

@Injectable() 
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>
  ) {}

  findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }

  findById(id: string): Promise<Product | null> {
    return this.productRepository.findOneBy({id});
  }

  async removeById(id: number): Promise<void> {
    await this.productRepository.delete(id);
  }
}