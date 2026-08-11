const mongoose = require("mongoose");

const appSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    url: {
      type: String,
      default: "",
    },

    githubUrl: {
      type: String,
      default: "",
    },

    icon: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "Other",
    },

    favorite: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("App", appSchema);