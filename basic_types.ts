// Basic types in TypeScript
const projectName: string = "OpenCode";
const version: number = 1.0;
const isActive: boolean = true;

// Arrays and Tuples
const tags: string[] = ["typescript", "opencode", "learning"];
const user: [number, string] = [1, "Admin"];

// Enums
enum Role {
    Admin,
    User,
    Guest
}

const currentRole: Role = Role.Admin;

console.log(`Project: ${projectName} (v${version}) - Role: ${currentRole}`);
