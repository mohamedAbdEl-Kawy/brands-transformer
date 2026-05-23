# Brands Transformer

A Node.js + TypeScript utility for transforming, seeding, and exporting brand data using MongoDB/Mongoose.

## Overview

This project is designed to:
- transform brand data into a normalized format
- seed transformed brand data into MongoDB
- export saved brand data in JSON or other formats

It uses TypeScript, Mongoose, and helper scripts under `src/scripts`.

## Features

- `src/scripts/transformBrands.ts` - transform raw brand data into the project format
- `src/scripts/seedBrands.ts` - seed transformed brand documents into MongoDB
- `src/scripts/exportBrands.ts` - export data from MongoDB to files
- `src/data/brands.json` - source brand data used by scripts
- `src/models/Brand.ts` - Mongoose schema for brand documents
- `src/utils/brandTransformer.ts` - transformation helper logic

## Requirements

- Node.js 18+ (or compatible with package dependencies)
- npm
- MongoDB instance for seeding and exporting data

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the project root if you want to store environment variables, for example:

```env
MONGODB_URI=mongodb://localhost:27017/brands
```

> The repository does not include an env file by default.

## Available Scripts

- `npm run dev` - run the app with `ts-node` using `src/index.ts`
- `npm run transform` - run the brand transformation script
- `npm run seed` - run the brand seeding script
- `npm run export` - run the export script
- `npm run build` - compile TypeScript to JavaScript
- `npm run start` - run the compiled output from `dist/index.js`

## Usage

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure MongoDB connection if required.
3. Run the transformation and seeding scripts:
   ```bash
   npm run transform
   npm run seed
   ```
4. Export brand data as needed:
   ```bash
   npm run export
   ```

## Project Structure

```text
package.json
src/
  index.ts
  data/
    brands.json
  models/
    Brand.ts
  scripts/
    exportBrands.ts
    seedBrands.ts
    transformBrands.ts
  utils/
    brandTransformer.ts
    IBrand.ts
```

## Notes

- The project is configured as CommonJS.
- Build output is expected in `dist/` when running `npm run build`.
- Add a `.env` file for local environment variable management.

## License

ISC
