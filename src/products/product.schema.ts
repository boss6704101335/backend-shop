import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// สคีมาสินค้า Product Schema
@Schema({ timestamps: true }) // เพิ่ม timestamps อัตโนมัติ
export class Product extends Document {
  @Prop({ required: true }) 
  name: string; // ชื่อสินค้า

  @Prop({ required: true })
  price: number; // ราคาสินค้า

  @Prop()
  description: string;

  @Prop([String]) // เก็บสีเป็น Array
  colors: string[]; // สีของสินค้า
}
export const ProductSchema = SchemaFactory.createForClass(Product);