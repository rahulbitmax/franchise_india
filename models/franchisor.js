import mongoose from 'mongoose';

const franchisorSchema = new mongoose.Schema({
    categories: {
        type: String,
        required: true
    },
    sector: {
        type: String,
        required: true
    },
    serviceProduct: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    minInvestment: {
        type: Number,
        required: true
    },
    maxInvestment: {
        type: Number,
        required: true
    },
    areaRequired: {
        type: String,
        required: true
    },
    franchiseOutlets: {
        type: String,
        required: true
    },
    franchisorName: {
        type: String,
        required: true,
        trim: true
    },
    aboutSection: {
        type: String,
        required: true
    },
    logoUrl: {
        type: String,
        required: true
    }
}, { timestamps: true });

export default mongoose.model('Franchisor', franchisorSchema);