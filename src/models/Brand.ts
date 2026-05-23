import mongoose, { Schema } from "mongoose";
import { IBrand } from "../utils/IBrand";


const brandSchema = new Schema<IBrand>(
  {
    brandName: {
      type: String,
      required: true,
      trim: true,
    },

    yearFounded: {
      type: Number,
      required: true,
      min: 1600,
      max: new Date().getFullYear(),
    },

    headquarters: {
      type: String,
      required: true,
      trim: true,
    },

    numberOfLocations: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IBrand>("Brand", brandSchema);