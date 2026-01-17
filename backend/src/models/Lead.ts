import mongoose, { Document, Schema } from 'mongoose';

export interface ILead extends Document {
    name: string;
    email: string;
    phone: string;
    status: 'New' | 'Contacted' | 'Qualified' | 'Converted' | 'Lost';
    createdAt: Date;
}

const LeadSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        status: {
            type: String,
            enum: ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'],
            default: 'New',
        },
    },
    { timestamps: true }
);

export default mongoose.model<ILead>('Lead', LeadSchema);
