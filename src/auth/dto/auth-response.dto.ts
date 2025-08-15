import { ApiProperty } from "@nestjs/swagger";

export class AuthUserDto {
    @ApiProperty({
        description: 'User email address',
        example: 'john.doe@example.com'
    })
    email: string;

    @ApiProperty({
        description: 'User full name',
        example: 'John Doe'
    })
    name: string;

    @ApiProperty({
        description: 'User role',
        example: 'user',
        enum: ['user', 'admin']
    })
    role: string;

    @ApiProperty({
        description: 'User status',
        example: 'active',
        enum: ['active', 'inactive']
    })
    status: string;
}

export class LoginResponseDto {
    @ApiProperty({
        description: 'JWT access token',
        example: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...'
    })
    access_token: string;

    @ApiProperty({
        description: 'Authenticated user information',
        type: AuthUserDto
    })
    user: AuthUserDto;
}
