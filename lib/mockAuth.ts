type MockUser = {
  email: string;
  password: string;
  token: string;
};

const mockUsers: MockUser[] = [
  {
    email: "admin@test.com",
    password: "admin123",
    token: "mock-admin-token-001",
  },
  {
    email: "manager@test.com",
    password: "manager123",
    token: "mock-manager-token-002",
  },
  {
    email: "user@test.com",
    password: "user123",
    token: "mock-user-token-003",
  },
];

export function authenticateUser(email: string, password: string) {
  return (
    mockUsers.find(
      (user) => user.email === email && user.password === password,
    ) ?? null
  );
}
export function isValidMockToken(token: string | undefined) {
  return mockUsers.some((user) => user.token === token);
}
