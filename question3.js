// Q3.

function displayUser(
  { name, address: { city } = {}, role = "user" } = {}
) {
  console.log("Name:", name);
  console.log("City:", city);
  console.log("Role:", role);
}

// 1. No argument is passed
displayUser();

/*
Explanation:
- Since no argument is passed, the parameter default (= {}) is used.
- name becomes undefined.
- address becomes {} because of the nested default.
- city becomes undefined.
- role gets its default value "user".
- No error occurs.
*/


// 2. address is missing
displayUser({
  name: "John"
});

/*
Explanation:
- name is "John".
- address does not exist, so the nested default (= {}) is used.
- city becomes undefined.
- role is not provided, so it defaults to "user".
- No error occurs.
*/


// 3. name is missing
displayUser({
  address: {
    city: "New York"
  }
});

/*
Explanation:
- name is missing, so its value is undefined.
- city is extracted from address.
- role is not provided, so it defaults to "user".
*/


// 4. All properties are present
displayUser({
  name: "Alice",
  address: {
    city: "London"
  },
  role: "Admin"
});

/*
Explanation:
- All values are available.
- No default values are used.
*/


/*
Why is = {} important at both levels?

1. Parameter default (= {})

function displayUser({ ... } = {})
- If the function is called without an argument,
  JavaScript uses an empty object.
- This prevents:
  TypeError: Cannot destructure property 'name' of undefined.

Without it:
function displayUser({ name }) {}
displayUser(); 

2. Nested default (address: { city } = {})
- If address is missing,
  JavaScript uses an empty object for address.
- This prevents:
  TypeError: Cannot destructure property 'city' of undefined.

Without it:
function displayUser({ address: { city } }) {}
displayUser({});

So:
- Parameter = {} protects when no object is passed.
- Nested = {} protects when the address property is missing.
- role = "user" provides a default value if role is not present.
*/