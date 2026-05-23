// Task 3 - Export the Brands collection

import fs from "fs";
import Brand from "../models/Brand";
import { connectDB } from "../index";

const run = async () => {
  await connectDB();

  const brands = await Brand.find().lean();

  fs.writeFileSync("./exports/brands-export.json", JSON.stringify(brands, null, 2));

  console.log("Brands exported!");

  process.exit(0);
};

run();