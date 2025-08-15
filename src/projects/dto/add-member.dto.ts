import { IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddMemberDto {
    @ApiProperty({
        description: 'Email address of the user to be added as a project member',
        example: 'member@example.com',
        format: 'email',
        required: true
    })
    @IsEmail()
    @IsNotEmpty()
    email: string;
}
