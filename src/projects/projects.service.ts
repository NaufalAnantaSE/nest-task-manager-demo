import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Project, ProjectDocument } from './schemas/project.schema';
import { CreateProjectDto } from './dto/create-project.dto';
import { AddMemberDto } from './dto/add-member.dto';
import { ProjectResponseDto } from './dto/project-response.dto';
import { ProjectMapper } from './mappers/project.mapper';
import { UsersService } from '../users/users.service';

@Injectable()
export class ProjectsService {
    constructor(
        @InjectModel(Project.name) private projectModel: Model<ProjectDocument>,
        private usersService: UsersService,
    ) {}

    async create(createProjectDto: CreateProjectDto, userId: string): Promise<ProjectResponseDto> {
        if (!Types.ObjectId.isValid(userId)) {
            throw new NotFoundException('Invalid user ID');
        }

        const savedProject = await this.projectModel.create({
            ...createProjectDto,
            owner: new Types.ObjectId(userId),
            members: [new Types.ObjectId(userId)], 
        });

        const projectId = (savedProject as any)._id;
        if (!projectId) {
            throw new Error('Failed to create project');
        }

        const project = await this.findById(projectId.toString());
        return ProjectMapper.toResponseDto(project);
    }

    async findById(id: string): Promise<ProjectDocument> {
        if (!Types.ObjectId.isValid(id)) {
            throw new NotFoundException('Invalid project ID');
        }

        const project = await this.projectModel.findById(id)
            .populate('owner', '-password')
            .populate('members', '-password')
            .exec();
            
        if (!project) {
            throw new NotFoundException('Project not found');
        }
        return project;
    }

    async addMember(projectId: string, addMemberDto: AddMemberDto): Promise<ProjectResponseDto> {
        if (!Types.ObjectId.isValid(projectId)) {
            throw new NotFoundException('Invalid project ID');
        }

        const user = await this.usersService.findByEmail(addMemberDto.email);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const project = await this.projectModel.findById(projectId);
        if (!project) {
            throw new NotFoundException('Project not found');
        }
        
        const userId = (user as any)._id;
        if (!userId) {
            throw new NotFoundException('Invalid user data');
        }

        
        if (project.members.some(memberId => memberId.equals(userId))) {
            throw new ConflictException('User is already a member of this project');
        }

        const updatedProject = await this.projectModel.findByIdAndUpdate(
            projectId,
            { $addToSet: { members: userId } },
            { new: true }
        )
        .populate('owner', '-password')
        .populate('members', '-password')
        .exec();

        if (!updatedProject) {
            throw new NotFoundException('Failed to update project');
        }

        return ProjectMapper.toResponseDto(updatedProject);
    }

    async findUserProjects(userId: string): Promise<ProjectResponseDto[]> {
        if (!Types.ObjectId.isValid(userId)) {
            throw new NotFoundException('Invalid user ID');
        }

        const objectId = new Types.ObjectId(userId);
        const projects = await this.projectModel.find({
            $or: [
                { owner: objectId },
                { members: objectId }
            ]
        })
        .populate('owner', '-password')
        .populate('members', '-password')
        .exec();

        return ProjectMapper.toResponseDtoList(projects);
    }
}
