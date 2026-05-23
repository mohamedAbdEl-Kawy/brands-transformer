// Task 1 - Data Transformation

export const transformBrandDocument = (doc: any) => {

  // 1. brandName
  let brandName = doc.brandName;

  if (!brandName && doc.brand?.name)  brandName = doc.brand.name;

  if (!brandName || typeof brandName !== "string")  brandName = "Unknown Brand";

//_______________________________________________________________________________________

  // 2. yearFounded
  let yearFounded = doc.yearFounded;

  if (!yearFounded && doc.yearCreated)  yearFounded = doc.yearCreated;

  if (!yearFounded && doc.yearsFounded) yearFounded = doc.yearsFounded;

  yearFounded = Number(yearFounded);

  if (isNaN(yearFounded) ||yearFounded < 1600 ||yearFounded > new Date().getFullYear()) {
    yearFounded = 1600; // mini-year
  }

//_______________________________________________________________________________________

  // 3.headquarters
  let headquarters = doc.headquarters;

  if (!headquarters && doc.hqAddress) {
    headquarters = doc.hqAddress;
  }

  if (!headquarters || typeof headquarters !== "string") {
    headquarters = "Unknown headquarters";
  }

//_______________________________________________________________________________________

  // 4. numberOfLocations
  let numberOfLocations = Number(doc.numberOfLocations);
  if (isNaN(numberOfLocations) || numberOfLocations < 1)  numberOfLocations = 1;


  return {
    brandName,
    yearFounded,
    headquarters,
    numberOfLocations,
  };
};