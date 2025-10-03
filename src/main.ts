import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({whitelist:true,transform:true}));


  const config = new DocumentBuilder()
  .setTitle('Bookstore API')
  .setDescription('Simple Bookstore API built with NEST JS')
  .setVersion('1.0')
  .build();
  const document = SwaggerModule.createDocument(app,config);
  SwaggerModule.setup('api',app,document);

  const port =3000;
  await app.listen(process.env.PORT ?? port);
  console.log(`app running on port ${port}`);
}
bootstrap();
