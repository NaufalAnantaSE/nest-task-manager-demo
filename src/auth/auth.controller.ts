import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBadRequestResponse, ApiConflictResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/register-dto';
import { LoginUserDto } from './dto/login-dto';
import { AuthUserDto, LoginResponseDto } from './dto/auth-response.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    @ApiOperation({
        summary: 'Register a new user',
        description: 'Creates a new user account with the provided details'
    })
    @ApiResponse({
        status: 201,
        description: 'User successfully registered',
        type: AuthUserDto
    })
    @ApiBadRequestResponse({
        description: 'Invalid input - email format, password requirements, etc.'
    })
    @ApiConflictResponse({
        description: 'Email already registered'
    })
    async register(@Body() registerUserDto: RegisterUserDto): Promise<AuthUserDto> {
        return this.authService.register(registerUserDto);
    }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({
        summary: 'User login',
        description: 'Authenticates user and returns JWT token'
    })
    @ApiResponse({
        status: 200,
        description: 'User successfully logged in',
        type: LoginResponseDto
    })
    @ApiBadRequestResponse({
        description: 'Invalid credentials'
    })
    async login(@Body() loginUserDto: LoginUserDto): Promise<LoginResponseDto> {
        return this.authService.login(loginUserDto);
    }
}
