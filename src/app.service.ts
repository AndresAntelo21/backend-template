import { Injectable, NotFoundException } from '@nestjs/common';
import { ExampleDto, ExampleResponseDto } from './dto/example.dto';

@Injectable()
export class AppService {
  private examples: ExampleResponseDto[] = [];

  getHello(): string {
    return 'Hello World!';
  }

  createExample(exampleDto: ExampleDto): ExampleResponseDto {
    const newExample: ExampleResponseDto = {
      id: `id-${Date.now()}`,
      message: 'Ejemplo creado exitosamente',
      data: exampleDto
    };
    
    this.examples.push(newExample);
    return newExample;
  }

  getExampleById(id: string): ExampleResponseDto {
    const example = this.examples.find(ex => ex.id === id);
    
    if (!example) {
      throw new NotFoundException(`Ejemplo con ID ${id} no encontrado`);
    }
    
    return example;
  }
}
