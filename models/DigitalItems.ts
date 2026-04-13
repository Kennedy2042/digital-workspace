import mongoose from "mongoose";

const DigitalItemSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
  },
  { timestamps: true }
);

export default mongoose.models.DigitalItem ||
  mongoose.model("DigitalItem", DigitalItemSchema);