import { ProjectDocument } from '../schemas/project.schema';
import { ProjectResponseDto, ProjectMemberDto } from '../dto/project-response.dto';

export class ProjectMapper {
    static toResponseDto(project: ProjectDocument): ProjectResponseDto {
        const projectObject = project.toObject();
        return {
            _id: projectObject._id.toString(),
            name: projectObject.name,
            description: projectObject.description,
            owner: this.toMemberDto(projectObject.owner)!, 
            members: projectObject.members.map(member => this.toMemberDto(member)),
            status: projectObject.status,
            createdAt: projectObject.createdAt,
            updatedAt: projectObject.updatedAt
        };
    }

    static toMemberDto(member: any): ProjectMemberDto | null {
        if (!member) return null;
        return {
            _id: member._id.toString(),
            name: member.name,
            email: member.email,
            role: member.role
        };
    }

    static toResponseDtoList(projects: ProjectDocument[]): ProjectResponseDto[] {
        return projects.map(project => this.toResponseDto(project));
    }
}
