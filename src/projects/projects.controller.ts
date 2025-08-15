import { Body, Controller, Get, Param, Post, Request, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags, ApiParam, ApiBody } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { AddMemberDto } from './dto/add-member.dto';
import { ProjectResponseDto } from './dto/project-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ProjectOwnerGuard } from './guards/project-owner.guard';
import { ProjectMapper } from './mappers/project.mapper';

@ApiTags('Projects')
@ApiBearerAuth()
@Controller('projects')
@UseGuards(JwtAuthGuard)
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) {}

    @Post()
    @ApiOperation({
        summary: 'Create a new project',
        description: 'Creates a new project with the authenticated user as owner and member'
    })
    @ApiBody({ type: CreateProjectDto })
    @ApiResponse({
        status: 201,
        description: 'Project successfully created',
        type: ProjectResponseDto
    })
    @ApiResponse({
        status: 400,
        description: 'Invalid input data'
    })
    @ApiResponse({
        status: 401,
        description: 'Unauthorized - JWT token is missing or invalid'
    })
    async createProject(
        @Body() createProjectDto: CreateProjectDto,
        @Request() req,
    ): Promise<ProjectResponseDto> {
        return this.projectsService.create(createProjectDto, req.user.userId);
    }

    @Post(':id/members')
    @UseGuards(ProjectOwnerGuard)
    @ApiOperation({
        summary: 'Add a member to project',
        description: 'Adds a new member to an existing project. Only project owner can perform this action.'
    })
    @ApiParam({
        name: 'id',
        description: 'Project ID',
        example: '689f1c1c96ffeff7e2737a16'
    })
    @ApiBody({ type: AddMemberDto })
    @ApiResponse({
        status: 200,
        description: 'Member successfully added to project',
        type: ProjectResponseDto
    })
    @ApiResponse({
        status: 404,
        description: 'Project or user not found'
    })
    @ApiResponse({
        status: 403,
        description: 'Forbidden - only project owner can add members'
    })
    @ApiResponse({
        status: 409,
        description: 'User is already a member of this project'
    })
    async addMember(
        @Param('id') id: string,
        @Body() addMemberDto: AddMemberDto,
    ): Promise<ProjectResponseDto> {
        return this.projectsService.addMember(id, addMemberDto);
    }

    @Get()
    @ApiOperation({
        summary: 'Get user projects',
        description: 'Retrieves all projects where the authenticated user is either owner or member'
    })
    @ApiResponse({
        status: 200,
        description: 'List of projects retrieved successfully',
        type: [ProjectResponseDto]
    })
    @ApiResponse({
        status: 401,
        description: 'Unauthorized - JWT token is missing or invalid'
    })
    async findUserProjects(@Request() req): Promise<ProjectResponseDto[]> {
        return this.projectsService.findUserProjects(req.user.userId);
    }

    @Get(':id')
    @ApiOperation({
        summary: 'Get project by ID',
        description: 'Retrieves detailed information about a specific project'
    })
    @ApiParam({
        name: 'id',
        description: 'Project ID',
        example: '689f1c1c96ffeff7e2737a16'
    })
    @ApiResponse({
        status: 200,
        description: 'Project details retrieved successfully',
        type: ProjectResponseDto
    })
    @ApiResponse({
        status: 404,
        description: 'Project not found'
    })
    async findOne(@Param('id') id: string): Promise<ProjectResponseDto> { 
        return this.projectsService.findById(id).then(project => ProjectMapper.toResponseDto(project));
    }
}
