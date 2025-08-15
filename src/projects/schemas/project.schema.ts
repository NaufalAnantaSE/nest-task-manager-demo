import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from '../../users/schemas/user-schema';

export type ProjectDocument = Project & Document;

@Schema({
    timestamps: true,
    versionKey: false,
    toJSON: {
        transform: (_, ret) => {
            const transformedRet = ret as any;

            if (transformedRet.owner) {
                transformedRet.owner = transformedRet.owner.toString();
            }
            if (transformedRet.members) {
                transformedRet.members = transformedRet.members.map(id => id.toString());
            }
            return transformedRet;
        }
    }
})
export class Project {
    @Prop({ required: true })
    name: string;

    @Prop()
    description: string;

    @Prop({ type: Types.ObjectId, ref: User.name, required: true })
    owner: Types.ObjectId;

    @Prop({ type: [{ type: Types.ObjectId, ref: User.name }], default: [] })
    members: Types.ObjectId[];

    @Prop({ enum: ['active', 'archived'], default: 'active' })
    status: string;

    createdAt?: Date;
    updatedAt?: Date;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
