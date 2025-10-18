// databaseIntegration.ts
// --- Simulated Database Integration in TypeScript (Lesson Practice) ---

// Normally, TypeORM is imported like this:
// import { createConnection, Entity, PrimaryGeneratedColumn, Column, getRepository } from 'typeorm';

// For this lesson, we'll simulate TypeORM behavior without connecting to a real DB.

// ---------------------------------------------------------
// STEP 1: Define a User entity class (similar to TypeORM)
class User {
  id!: number; // simulated primary key
  name!: string;
  email!: string;
}

// ---------------------------------------------------------
// STEP 2: Simulate a user repository (like TypeORM's getRepository)
class MockUserRepository {
  private users: User[] = [];
  private currentId = 1;

  create(userData: Partial<User>): User {
    const user = new User();
    user.id = this.currentId++;
    user.name = userData.name ?? 'Unknown';
    user.email = userData.email ?? 'noemail@example.com';
    return user;
  }

  async save(user: User): Promise<User> {
    this.users.push(user);
    return user;
  }

  async findOne(id: number): Promise<User | undefined> {
    return this.users.find((u) => u.id === id);
  }
}

// ---------------------------------------------------------
// STEP 3: Functions that simulate CRUD behavior

async function createUser(name: string, email: string): Promise<User> {
  const userRepository = new MockUserRepository();
  const user = userRepository.create({ name, email });
  await userRepository.save(user);
  return user;
}

async function getUser(id: number): Promise<User | undefined> {
  const userRepository = new MockUserRepository();
  // For demo: create one fake user first
  const demoUser = userRepository.create({ name: 'Demo User', email: 'demo@example.com' });
  await userRepository.save(demoUser);
  return userRepository.findOne(id);
}

// ---------------------------------------------------------
// STEP 4: Demo execution

(async () => {
  console.log('--- Creating User ---');
  const newUser = await createUser('John Doe', 'john@example.com');
  console.log('Created User:', newUser);

  console.log('\n--- Fetching User by ID (example) ---');
  const foundUser = await getUser(1);
  console.log('Found User:', foundUser);
})();
