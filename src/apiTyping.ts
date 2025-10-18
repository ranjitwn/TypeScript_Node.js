interface User {
  id: number;
  name: string;
  email: string;
}

async function getUsers(): Promise<User[]> {
  const response = await fetch('/api/users');
  const users: User[] = await response.json();
  return users;
}
