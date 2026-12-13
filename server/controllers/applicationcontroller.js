
const Application = require("../models/Application");

// 1. CREATE a new job application
const createApplication = async (req, res) => {
    try {
        const { companyName, jobRole, status, jobLink } = req.body;

        if (!companyName || !jobRole) {
            return res.status(400).json({
                message: "Company name and job role are required"
            });
        }

        const application = await Application.create({
            companyName,
            jobRole,
            status,
            jobLink
        });

        res.status(201).json({
            message: "Application added successfully",
            data: application
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. READ all job applications
const getApplications = async (req, res) => {
    try {
        const applications = await Application.find().sort({ createdAt: -1 });

        res.status(200).json({
            count: applications.length,
            data: applications
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. UPDATE a job application
const updateApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application updated successfully",
            data: application
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 4. DELETE a job application
const deleteApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndDelete(req.params.id);

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully"
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    createApplication,
    getApplications,
    updateApplication,
    deleteApplication
};
