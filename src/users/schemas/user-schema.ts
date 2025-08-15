import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({
    timestamps: true,
    versionKey: false,
    toJSON: {
        transform: (_, ret: { [key: string]: any }) => {
            const { password, ...rest } = ret;
            return rest;
        }
    },
    toObject: {
        transform: (_, ret: { [key: string]: any }) => {
            const { password, ...rest } = ret;
            return rest;
        }
    }
})
export class User {
    @Prop({ required: true })
    name: string;

    @Prop()
    age?: number;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true, select: false })
    password?: string;

    @Prop({ enum: ['user', 'admin'], default: 'user' })
    role: string;

    @Prop({ enum: ['active', 'inactive'], default: 'active' })
    status: string;

}
export const UserSchema = SchemaFactory.createForClass(User);
