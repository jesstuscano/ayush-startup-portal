const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    startupName: {
      type: String,
      required: true,
    },

    founderName: {
      type: String,
      required: true,
    },

    ayushSector: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    documentLink: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    remarks: {
      type: String,
      default: "",
    },

    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);