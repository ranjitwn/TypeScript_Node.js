// 1️⃣ Define types or interfaces for API responses
interface UserProfile {
  id: number;
  username: string;
  email: string;
  lastLoginDate?: Date | null; // optional example field if API expands later
}

// Example function simulating an API call that returns a typed user profile
function getUserProfile(userId: number): Promise<UserProfile> {
  return fetch(`https://api.example.com/user/${userId}`)
    .then((response) => response.json())
    .then((data: UserProfile) => data);
}

// 2️⃣ Implement type guards
function isUserProfile(data: any): data is UserProfile {
  return (
    typeof data === 'object' &&
    data !== null &&
    typeof data.id === 'number' &&
    typeof data.username === 'string' &&
    typeof data.email === 'string'
  );
}

// 3️⃣ Handle external data with caution
async function fetchConfiguration() {
  const response = await fetch('https://api.example.com/configuration');
  const data = await response.json();

  if (typeof data === 'object' && data !== null && 'setting' in data) {
    console.log('Configuration loaded:', data);
  } else {
    console.error('Unexpected configuration format:', data);
  }
}

// 4️⃣ Example using broader types (unknown)
async function fetchRandomData() {
  const response = await fetch('https://api.example.com/random-data');
  const data: unknown = await response.json();

  if (typeof data === 'string') {
    console.log('Received string data:', data);
  } else if (Array.isArray(data)) {
    console.log('Received array data:', data);
  } else {
    console.log('Received other type of data:', data);
  }
}

// 5️⃣ Practical test simulation (for local console demonstration)
async function testApiDataExamples() {
  console.log('--- Example 1: Typed API data ---');
  const sampleUser: any = { id: 1, username: 'JohnDoe', email: 'john@example.com' };

  if (isUserProfile(sampleUser)) {
    console.log('User verified:', sampleUser.username);
  } else {
    console.log('Invalid user data structure');
  }

  console.log('--- Example 2: Handling random data ---');
  const randomData: unknown = ["test", 123, { value: true }];
  if (Array.isArray(randomData)) {
    console.log('Random data is an array:', randomData);
  }
}

testApiDataExamples();
