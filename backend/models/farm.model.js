import mongoose from "mongoose";

const farmSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // One farmer can have only one farm
    },

    farmName: {
      type: String,
      required: true,
      trim: true,
    },

    crop: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    district: {
      type: String,
      required: true,
      trim: true,
    },

    village: {
      type: String,
      required: true,
      trim: true,
    },

    area: {
      type: Number,
      required: true,
      min: 0,
    },

    areaUnit: {
      type: String,
      enum: ["acre", "hectare"],
      default: "acre",
    },

    soilType: {
      type: String,
      enum: [
        "Black Soil",
        "Red Soil",
        "Alluvial Soil",
        "Laterite Soil",
        "Clay Soil",
        "Sandy Soil",
        "Loamy Soil",
        "Other",
      ],
      default: "Other",
    },

    irrigationType: {
      type: String,
      enum: [
        "Rain-fed",
        "Drip",
        "Sprinkler",
        "Canal",
        "Tube Well",
        "Other",
      ],
      default: "Rain-fed",
    },

    latitude: {
      type: Number,
      default: null,
    },

    longitude: {
      type: Number,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Farm = mongoose.model("Farm", farmSchema);

export default Farm;