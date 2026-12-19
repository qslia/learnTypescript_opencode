"use strict";
// Basic types in TypeScript
const projectName = "OpenCode";
const version = 1.0;
const isActive = true;
// Arrays and Tuples
const tags = ["typescript", "opencode", "learning"];
const user = [1, "Admin"];
// Enums
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["User"] = 1] = "User";
    Role[Role["Guest"] = 2] = "Guest";
})(Role || (Role = {}));
const currentRole = Role.Admin;
console.log(`Project: ${projectName} (v${version}) - Role: ${currentRole}`);
