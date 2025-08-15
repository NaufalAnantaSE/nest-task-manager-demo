import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
    @ApiProperty({
        description: 'User unique identifier (MongoDB ObjectId)',
        example: '689f1c1c96ffeff7e2737a16',
        format: 'string',
        minLength: 24,
        maxLength: 24
    })
    _id: string;

    @ApiProperty({
        description: 'User email address',
        example: 'john.doe@example.com',
        format: 'email'
    })
    email: string;

    @ApiProperty({
        description: 'User full name',
        example: 'John Doe',
        minLength: 2,
        maxLength: 100
    })
    name: string;

    @ApiProperty({
        description: 'User role in the system',
        example: 'user',
        enum: ['user', 'admin'],
        default: 'user'
    })
    role: string;

    @ApiProperty({
        description: 'Current status of the user account',
        example: 'active',
        enum: ['active', 'inactive'],
        default: 'active'
    })
    status: string;

    @ApiProperty({
        description: 'Timestamp when the user was created',
        example: '2025-08-15T10:00:00.000Z',
        format: 'date-time'
    })
    createdAt: Date;

    @ApiProperty({
        description: 'Timestamp when the user was last updated',
        example: '2025-08-15T10:00:00.000Z',
        format: 'date-time'
    })
    updatedAt: Date;
}

export class UpdateUserDto {
    @ApiProperty({
        description: 'User full name',
        example: 'John Doe',
        minLength: 2,
        maxLength: 100,
        required: false
    })
    name?: string;

    @ApiProperty({
        description: 'Current status of the user account',
        example: 'active',
        enum: ['active', 'inactive'],
        required: false,
        default: 'active'
    })
    status?: string;
}
