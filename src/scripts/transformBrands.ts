// Task 1 : Transform in-place in the same documents (same object Id) and the same collection.

import mongoose from "mongoose";
import Brand from "../models/Brand";
import { connectDB } from "../index";
import { transformBrandDocument } from "../utils/brandTransformer";

const run = async () => {
  await connectDB();

  const raw = mongoose.connection.collection("brands");
  const docs = await raw.find({}).toArray();

  for (const doc of docs) {
    const transformed = transformBrandDocument(doc);
    const validated = new Brand(transformed);

    await validated.validate();

    await raw.updateOne(
      { _id: doc._id },
      {
        $set: transformed,
        $unset: {
          yearCreated: "",
          yearsFounded: "",
          hqAddress: "",
          brand: "",
        },
      }
    );

    console.log(`Doc ${doc._id} Updated`);
  }

  console.log("Data Transformation Completed");

  process.exit(0);
};

run();