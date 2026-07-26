//Q7
// WeakMap to store private data
const privateData = new WeakMap();
class User {
  constructor(name, password) {
    // Store private properties in WeakMap
    privateData.set(this, {
      name: name,
      password: password
    });
  }

  // Returns the user's name
  getName() {
    return privateData.get(this).name;
  }

  // Checks whether the password is correct
  checkPassword(pwd) {
    return privateData.get(this).password === pwd;
  }
}

// Example
const user = new User("Alice", "secret123");
console.log(user.getName()); // Alice
console.log(user.checkPassword("secret123")); // true
console.log(user.checkPassword("hello123"));  // false


// Private properties cannot be accessed directly
console.log(user.name);      // undefined
console.log(user.password);  // undefined


// The actual data is stored privately in the WeakMap
console.log(privateData.get(user));
// { name: 'Alice', password: 'secret123' }