const mongoose = require('mongoose');

const joinRequestSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        trim: true
    },
    address: {
        type: String,
        required: true
    },
    message: {
        type: String
    },
    status: {
        type: String,
        enum: ['pending', 'contacted', 'joined'],
        default: 'pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('JoinRequest', joinRequestSchema);
