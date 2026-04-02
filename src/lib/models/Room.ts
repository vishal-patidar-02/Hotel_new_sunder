import mongoose, { Schema, model, models } from "mongoose";

const roomSchema = new Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  features: [{ type: String }],
  amenities: [
    {
      name: { type: String },
      icon: { type: String }
    }
  ],
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

const Room = models.Room || model("Room", roomSchema);

export default Room;
