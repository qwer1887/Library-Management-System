// Simple test script to verify API is working
const baseURL = "http://localhost:3000";

// Test registration
const testUser = {
  name: "Test User",
  email: "test@example.com",
  password: "testpass123",
  role: "member",
};

console.log("Testing API...");
console.log("Server should be running on:", baseURL);
console.log("Test user data:", testUser);

// You can use this with Postman or similar tools
console.log("\nPOST /users/register");
console.log("URL:", baseURL + "/users/register");
console.log("Body:", JSON.stringify(testUser, null, 2));
console.log("\nPOST /users/login");
console.log("URL:", baseURL + "/users/login");
console.log(
  "Body:",
  JSON.stringify(
    { email: testUser.email, password: testUser.password },
    null,
    2
  )
);
