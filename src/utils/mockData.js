// src/utils/mockData.js
export const mockAadhaarData = {
  "123456789012": { name: "Ramesh Kumar", dob: "1990-05-15", gender: "Male", mobile: "9876543210", email: "ramesh@example.com" },
  "987654321098": { name: "Sita Devi", dob: "1985-08-22", gender: "Female", mobile: "9988776655", email: "sita@example.com" }
};

export const mockPincodeData = {
  "500001": { city: "Hyderabad", state: "Telangana" },
  "500002": { city: "Secunderabad", state: "Telangana" },
  "520001": { city: "Vijayawada", state: "Andhra Pradesh" },
  "530001": { city: "Visakhapatnam", state: "Andhra Pradesh" },
  "600001": { city: "Chennai", state: "Tamil Nadu" },
  "560001": { city: "Bangalore", state: "Karnataka" },
  "682001": { city: "Kochi", state: "Kerala" }
};

export function mockVerifyAadhaar(aadhaar) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (aadhaar.length === 12 && /^\d+$/.test(aadhaar) && mockAadhaarData[aadhaar]) {
        resolve(mockAadhaarData[aadhaar]);
      } else {
        reject("Invalid Aadhaar or not found in demo records.");
      }
    }, 1000);
  });
}