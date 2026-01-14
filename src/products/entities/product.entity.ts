// src/products/entities/product.entity.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Product extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  @Prop()
  description: string;

  @Prop([String]) // เก็บอาเรย์ของสีตาม Assignment #1
  colors: string[];
}
export const ProductSchema = SchemaFactory.createForClass(Product);