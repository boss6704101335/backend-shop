// src/products/products.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  // เพิ่มสินค้า
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const createdProduct = new this.productModel(createProductDto);
    return createdProduct.save();
  }

  // ดึงข้อมูลทั้งหมด
  async findAll(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  // ดึงข้อมูลตาม ID
  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  // แก้ไขข้อมูล
  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const updatedProduct = await this.productModel
      .findByIdAndUpdate(id, updateProductDto, { new: true })
      .exec();
    if (!updatedProduct) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return updatedProduct;
  }

  // ลบข้อมูล
  async remove(id: string): Promise<Product> {
    const deletedProduct = await this.productModel.findByIdAndDelete(id).exec();
    if (!deletedProduct) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return deletedProduct;
  }
  
  // ค้นหาขั้นสูง Advanced Search
  async findAdvanced(name?: string, minPrice?: number, maxPrice?: number, sortOrder?: 'asc' | 'desc') {
  const query: any = {};

  // 1. ค้นหาชื่อที่มีคำว่า... (Case-insensitive)
  if (name) {
    query.name = { $regex: name, $options: 'i' };
  }

  // 2. ราคาอยู่ระหว่าง min และ max
  if (minPrice !== undefined || maxPrice !== undefined) {
    query.price = {};
    if (minPrice !== undefined) query.price.$gte = minPrice;
    if (maxPrice !== undefined) query.price.$lte = maxPrice;
  }

  // 3. การเรียงลำดับ (แพงไปถูก = desc)
  const sort: any = {};
  if (sortOrder) {
    sort.price = sortOrder === 'desc' ? -1 : 1;
  }

  return this.productModel.find(query).sort(sort).exec();
 }
}