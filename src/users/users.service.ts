import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from 'src/users/schemas/user-schema';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    ) {}

    async findByEmail(email: string, includePassword: boolean = false): Promise<UserDocument | null> {
        const query = this.userModel.findOne({ email });
        if (includePassword) {
            query.select('+password');
        }
        return query.exec();
    }

    async create(user: Partial<User>): Promise<User> {
        if (!user.email) {
            throw new ConflictException('Email is required');
        }
        const existingUser = await this.findByEmail(user.email);
        if (existingUser) {
            throw new ConflictException('Email already exists');
        }
        
        const newUser = new this.userModel({
            ...user,
            role: user.role ?? 'user',
            status: user.status ?? 'active'
        });
        
        await newUser.save();
        return newUser.toJSON();
    }
}
