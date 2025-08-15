import { LoginUserDto } from './dto/login-dto';
import { RegisterUserDto } from './dto/register-dto';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { User, UserDocument } from 'src/users/schemas/user-schema';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private readonly UsersService: UsersService,
        private readonly jwtService: JwtService,
    ) {}

    async register(registerUserDto: RegisterUserDto): Promise<User> {
        const hashedPassword = await bcrypt.hash(registerUserDto.password, 10);
        const saveUser = await this.UsersService.create({
            ...registerUserDto,
            password: hashedPassword,
        });
        return saveUser;
    }

async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.UsersService.findByEmail(email, true);
    if (!user || !user.password) {
        return null;
    }

    const isPasswordValid = await bcrypt.compare(pass, user.password);
    if (!isPasswordValid) {
        return null;
    }

    const { password, ...result } = user.toObject();
    return result;
}


    async login(loginUserDto: LoginUserDto): Promise<any> {
        const user = await this.validateUser(loginUserDto.email, loginUserDto.password);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload = {
            email: user.email,
            sub: user._id,
            role: user.role
        };

        return {
            access_token: await this.jwtService.signAsync(payload),
            user: {
                email: user.email,
                name: user.name,
                role: user.role,
                status: user.status,
            }
        }
    }
}
