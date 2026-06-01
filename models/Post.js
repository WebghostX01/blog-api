import mongoose from 'mongoose';

const Post = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    tags: [String],
    slug: {
        type: String,
        unique: true
    },
    coverImage: {
        type: String,
    },
    status: {
        type: String,
        enum: ['draft', 'published'],
        default: 'draft'
    }
});

export default mongoose.model('Post', Post);