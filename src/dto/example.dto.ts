import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsEmail } from 'class-validator';

export class ExampleDto {
  @ApiProperty({
    description: 'Nombre del usuario',
    example: 'Juan Pérez',
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Correo electrónico del usuario',
    example: 'juan@ejemplo.com',
    required: true,
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'Descripción opcional',
    example: 'Esta es una descripción opcional',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;
}

export class ExampleResponseDto {
  @ApiProperty({
    description: 'ID único generado',
    example: 'abc-123-def',
  })
  id: string;

  @ApiProperty({
    description: 'Mensaje de confirmación',
    example: 'Usuario creado exitosamente',
  })
  message: string;

  @ApiProperty({
    description: 'Datos del usuario creado',
  })
  data: ExampleDto;
}
