// Task 2 - Data Seeding
import { faker } from "@faker-js/faker";
import ExcelJS from "exceljs";
import Brand from "../models/Brand";
import { connectDB } from "../index";

const run = async () => {
  await connectDB();

  const seedCases: any[] = [];

  for (let i = 0; i < 10; i++) {
    const brand = await Brand.create({
      brandName: faker.company.name(),

      yearFounded: faker.number.int({
        min: 1600,
        max: 2025,
      }),

      headquarters: faker.location.city(),

      numberOfLocations: faker.number.int({
        min: 1,
        max: 10000,
      }),
    });

    seedCases.push({
      case: i + 1,
      brandName: brand.brandName,
      description: `Generated valid brand case ${i + 1}`,
    });

    console.log(`Seeded: ${brand.brandName}`);
  }


  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Seed Cases");

  worksheet.columns = [
    { header: "Case", key: "case", width: 10 },
    { header: "Brand Name", key: "brandName", width: 35 },
    { header: "Description", key: "description", width: 50 },
  ];

  worksheet.addRows(seedCases);

  await workbook.xlsx.writeFile("./docs/seed-cases.xlsx");

  console.log("Excel documentation generated");

  process.exit(0);
};

run();