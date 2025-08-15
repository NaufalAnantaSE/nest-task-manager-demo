import { Controller, Get, UseGuards, Request, NotFoundException } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation, ApiResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersService } from './users.service';
import { UserResponseDto } from './dto/user.dto';

@ApiTags('Users')
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @ApiBearerAuth()
    @ApiOperation({
        summary: 'Get user profile',
        description: 'Retrieves the profile information of the currently authenticated user based on their JWT token.'
    })
    @ApiResponse({
        status: 200,
        description: 'User profile retrieved successfully',
        type: UserResponseDto
    })
    @ApiUnauthorizedResponse({
        description: 'User is not authenticated or token is invalid'
    })
    @ApiResponse({
        status: 404,
        description: 'User not found'
    })
    @UseGuards(JwtAuthGuard)
    @Get('profile')
    async getProfile(@Request() req): Promise<UserResponseDto> {
        const user = await this.usersService.findByEmail(req.user.email);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        const userObj = user.toJSON();
        
        const response: UserResponseDto = {
            _id: userObj._id.toString(),
            email: userObj.email,
            name: userObj.name,
            role: userObj.role,
            status: userObj.status,
            createdAt: userObj.createdAt,
            updatedAt: userObj.updatedAt
        };
        
        return response;
    }
}
