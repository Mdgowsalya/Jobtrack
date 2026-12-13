
const mongoose = require("mongoose");

// Define the job application structure
const applicationSchema = new mongoose.Schema({

    companyName: {
        type: String,
        required: true,
        trim: true
    },

    jobRole: {
        type: String,
        required: true,
        trim: true
    },

    status: {
        type: String,
        enum: ["Applied", "Assessment", "Interview", "Selected", "Rejected"],
        default: "Applied"
    },

    applicationDate: {
        type: Date,
        default: Date.now
    },

    jobLink: {
        type: String,
        trim: true
    }

}, {
    timestamps: true
});

// Create and export the model
module.exports = mongoose.model("Application", applicationSchema);
