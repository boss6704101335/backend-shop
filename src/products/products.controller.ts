// src/products/products.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Query } from '@nestjs/common'; 

@Controller('products') // กำหนดเส้นทางหลักสำหรับสินค้าทั้งหมด
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post() // สร้างสินค้าใหม่
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get('search') // ต้องอยู่ก่อน @Get(':id')
  search(
    @Query('name') name?: string, 
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('sort') sort?: 'asc' | 'desc',
  ) {
    const min = minPrice ? parseFloat(minPrice) : undefined;
    const max = maxPrice ? parseFloat(maxPrice) : undefined;
    return this.productsService.findAdvanced(name, min, max, sort);
  }

  @Get() // ดึงสินค้าทั้งหมด
  findAll() { return this.productsService.findAll(); }

  @Get(':id') // ดึงสินค้าตาม ID
  findOne(@Param('id') id: string) { return this.productsService.findOne(id); }

  @Patch(':id') // อัปเดตสินค้าตาม ID
  update(@Param('id') id: string, @Body() updateDto: UpdateProductDto) {
    return this.productsService.update(id, updateDto);
  }

  @Delete(':id') // ลบสินค้าตาม ID
  remove(@Param('id') id: string) { return this.productsService.remove(id); }
}