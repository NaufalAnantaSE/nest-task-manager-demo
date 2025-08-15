import { ApiProperty } from '@nestjs/swagger';

export class ProjectMemberDto {
    @ApiProperty({
        description: 'Unique identifier of the member',
        example: '689f1c1c96ffeff7e2737a16'
    })
    _id: string;

    @ApiProperty({
        description: 'Name of the member',
        example: 'John Doe'
    })
    name: string;

    @ApiProperty({
        description: 'Email address of the member',
        example: 'john.doe@example.com'
    })
    email: string;

    @ApiProperty({
        description: 'Role of the member',
        example: 'user',
        enum: ['user', 'admin']
    })
    role: string;
}

export class ProjectResponseDto {
    @ApiProperty({
        description: 'Unique identifier of the project',
        example: '689f1c1c96ffeff7e2737a16'
    })
    _id: string;

    @ApiProperty({
        description: 'Name of the project',
        example: 'example-project'
    })
    name: string;

    @ApiProperty({
        description: 'Description of the project',
        example: 'This is an example project description.',
        required: false,
        nullable: true
    })
    description?: string;

    @ApiProperty({
        description: 'Project owner details',
        type: ProjectMemberDto
    })
    owner: ProjectMemberDto;

    @ApiProperty({
        description: 'List of project members',
        type: [ProjectMemberDto]
    })
    members: ProjectMemberDto[];

    @ApiProperty({
        description: 'Current status of the project',
        example: 'active',
        enum: ['active', 'archived']
    })
    status: string;

    @ApiProperty({
        description: 'Project creation date',
        example: '2025-08-15T10:00:00.000Z'
    })
    createdAt: Date;

    @ApiProperty({
        description: 'Project last update date',
        example: '2025-08-15T10:00:00.000Z'
    })
    updatedAt: Date;
}
