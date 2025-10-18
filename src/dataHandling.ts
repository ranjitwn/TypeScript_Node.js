// ------------------------------
// Working with JSON
// ------------------------------
interface User {
  id: number;
  name: string;
  email: string;
}

const userJson = `{"id": 1, "name": "Ola Nordmann", "email": "ola@example.com"}`;
const user: User = JSON.parse(userJson);

console.log("User name:", user.name); // Type-safe access


// ------------------------------
// Interfaces for complex structures
// ------------------------------
interface Address {
  street: string;
  city: string;
  postalCode: string;
}

interface Customer {
  id: number;
  name: string;
  address: Address;
}


// ------------------------------
// Type Guard Example
// ------------------------------
function isCustomer(obj: any): obj is Customer {
  return 'id' in obj && 'name' in obj && 'address' in obj;
}

const possibleCustomer = {
  id: 2,
  name: "John Doe",
  address: { street: "Main St", city: "Oslo", postalCode: "1234" }
};

if (isCustomer(possibleCustomer)) {
  console.log("Customer verified:", possibleCustomer.name);
}


// ------------------------------
// Practical Example: Fetching User Data
// ------------------------------
async function fetchUserData(userId: number): Promise<User> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
  const userData = (await response.json()) as User;
  return userData;
}

fetchUserData(1)
  .then((user) => console.log(`Fetched User: ${user.name}, Email: ${user.email}`))
  .catch((error) => console.error("Error fetching user:", error));
