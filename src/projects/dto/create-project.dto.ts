import { IsNotEmpty, IsOptional, IsString, Length, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProjectDto {
    @ApiProperty({
        description: 'The name of the project',
        example: 'example-project',
        minLength: 3,
        maxLength: 50,
        required: true
    })
    @IsString()
    @IsNotEmpty()
    @Length(3, 50)
    name: string;

    @ApiProperty({
        description: 'A detailed description of the project',
        example: 'This is an example project description.',
        required: false,
        maxLength: 500,
        nullable: true
    })
    @IsString()
    @IsOptional()
    @MaxLength(500)
    description?: string;
}
