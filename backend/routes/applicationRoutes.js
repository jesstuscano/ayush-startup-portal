const express = require("express");
const Application = require("../models/Application");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Startup submits application
router.post("/", protect, async (req, res) => {
  try {
    if (req.user.role !== "startup") {
      return res.status(403).json({ message: "Only startups can submit applications" });
    }

    const { startupName, founderName, ayushSector, description, documentLink } = req.body;

    if (!startupName || !founderName || !ayushSector || !description || !documentLink) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const application = await Application.create({
      startupName,
      founderName,
      ayushSector,
      description,
      documentLink,
      submittedBy: req.user._id,
    });

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: "Application submission failed", error: error.message });
  }
});

// Startup views own applications
router.get("/my", protect, async (req, res) => {
  try {
    const applications = await Application.find({ submittedBy: req.user._id });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch applications", error: error.message });
  }
});

// Official views all applications
router.get("/", protect, async (req, res) => {
  try {
    if (req.user.role !== "official") {
      return res.status(403).json({ message: "Only officials can view all applications" });
    }

    const applications = await Application.find()
      .populate("submittedBy", "name email role")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch applications", error: error.message });
  }
});

// Official updates application status
router.put("/:id/status", protect, async (req, res) => {
  try {
    if (req.user.role !== "official") {
      return res.status(403).json({ message: "Only officials can update status" });
    }

    const { status, remarks } = req.body;

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status, remarks },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: "Status update failed", error: error.message });
  }
});

module.exports = router;