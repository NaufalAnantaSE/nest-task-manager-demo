import { CanActivate, ExecutionContext, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ProjectsService } from '../projects.service';
import { Types } from 'mongoose';

@Injectable()
export class ProjectOwnerGuard implements CanActivate {
    constructor(private projectsService: ProjectsService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const projectId = request.params.id;
        const userId = request.user.userId; 

        const project = await this.projectsService.findById(projectId);
        if (!project) {
            throw new NotFoundException('Project not found');
        }

        
        let ownerId: string;
        if (project.owner instanceof Types.ObjectId) {
            ownerId = project.owner.toString();
        } else if (typeof project.owner === 'object' && project.owner !== null && '_id' in project.owner) {
            ownerId = (project.owner as any)._id.toString();
        } else {
            ownerId = String(project.owner);
        }

        const userIdString = String(userId);
        
        if (ownerId !== userIdString) {
            throw new ForbiddenException('Only project owner can perform this action hanya ');
        }

        return true;
    }
}
