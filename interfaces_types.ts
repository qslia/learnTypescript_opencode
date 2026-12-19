// Interfaces and Type Aliases

// Using an Interface
interface UserProfile {
	id: number;
	username: string;
	email: string;
	isAdmin?: boolean; // Optional property
}

const user1: UserProfile = {
	id: 1,
	username: "coder99",
	email: "coder@example.com"
};

// Using a Type Alias
type Point = {
	x: number;
	y: number;
};

const origin: Point = { x: 0, y: 0 };

console.log(user1, origin);
