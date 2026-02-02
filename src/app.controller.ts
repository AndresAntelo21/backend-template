import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { ExampleDto, ExampleResponseDto } from './dto/example.dto';

@ApiTags('app')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener mensaje de bienvenida' })
  @ApiResponse({
    status: 200,
    description: 'Mensaje de bienvenida exitoso',
    schema: {
      type: 'string',
      example: 'Hello World!'
    }
  })
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('example')
  @ApiOperation({ summary: 'Crear un ejemplo con datos' })
  @ApiBody({ type: ExampleDto })
  @ApiResponse({
    status: 201,
    description: 'Ejemplo creado exitosamente',
    type: ExampleResponseDto
  })
  @ApiResponse({
    status: 400,
    description: 'Datos de entrada inválidos'
  })
  createExample(@Body() exampleDto: ExampleDto): ExampleResponseDto {
    return this.appService.createExample(exampleDto);
  }

  @Get('example/:id')
  @ApiOperation({ summary: 'Obtener un ejemplo por ID' })
  @ApiParam({
    name: 'id',
    description: 'ID único del ejemplo',
    example: 'abc-123-def'
  })
  @ApiResponse({
    status: 200,
    description: 'Ejemplo encontrado',
    type: ExampleResponseDto
  })
  @ApiResponse({
    status: 404,
    description: 'Ejemplo no encontrado'
  })
  getExampleById(@Param('id') id: string): ExampleResponseDto {
    return this.appService.getExampleById(id);
  }
}
