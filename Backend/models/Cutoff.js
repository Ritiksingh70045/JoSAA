import mongoose from "mongoose";

const cutoffSchema = new mongoose.Schema(
  {
    collegeType: {
      type: String,
      required: true,
      enum: ["IIT", "NIT", "IIIT", "GFTI"],
    },

    year: {
      type: Number,
      required: true,
    },

    collegeName: {
      type: String,
      required: true,
      trim: true,
    },

    round: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    openingRank: {
      type: Number,
      required: true,
    },

    closingRank: {
      type: Number,
      required: true,
    },

    branch: {
      type: String,
      required: true,
    },

    quota: {
      type: String,
      required: true,
      enum: ["AI", "HS", "OS"],
    },

    category: {
      type: String,
      required: true,
      enum: ["OPEN", "OBC", "SC"],
    },
    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female"],
    },
  },
  {
    timestamps: true,
  }
);

const Cutoff = mongoose.model("Cutoff", cutoffSchema);
export default Cutoff;
