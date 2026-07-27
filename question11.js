// Q11

const apiResponse = {
    data: {
        user_info: {
            first_name: "John",
            last_name: "Doe",
            is_active: true
        }
    },
    meta: {
        timestamp: "2024-01-01"
    }
};

// Destructuring
const {
    data: {
        user_info: {
            first_name: firstName,
            last_name: lastName,
            is_active: isActive = false,
            last_login: lastLogin = "Never"
        }
    }
} = apiResponse;

// Output
console.log("First Name:", firstName); // First Name: John
console.log("Last Name:", lastName);   // Last Name: Doe 
console.log("Is Active:", isActive);// Is Active: true
console.log("Last Login:", lastLogin);// Last Login: Never (default)

/*
Explanation
1. Renaming Properties
first_name: firstName
last_name: lastName
is_active: isActive
- The object property is renamed while destructuring.

Example:
first_name -> firstName
last_name -> lastName

2. Default Values
is_active: isActive = false
last_login: lastLogin = "Never"

- If the property exists, its value is used.
- If the property is missing or undefined, the default value is assigned.

Here:
- is_active exists, so isActive = true.
- last_login does not exist, so lastLogin = "Never".
*/