import { Schema, model, models } from "mongoose";

const bookingSchema = new Schema({
  roomId: { type: Schema.Types.ObjectId, ref: "Room", required: false },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  userPhone: { type: String, required: true },
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  guests: { type: Number, required: true, default: 1 },
  status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
  totalPrice: { type: Number, required: true }
}, { timestamps: true });

const Booking = models.Booking || model("Booking", bookingSchema);

export default Booking;
