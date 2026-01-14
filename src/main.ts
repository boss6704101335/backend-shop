// src/main.ts 
import { NestFactory } from '@nestjs/core'; 
import { AppModule } from './app.module'; 

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // เพิ่มบรรทัดนี้เพื่อให้ Frontend เข้าถึงข้อมูลได้
  app.enableCors({
    origin: 'http://localhost:3001', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  await app.listen(3000); //
}
bootstrap(); 