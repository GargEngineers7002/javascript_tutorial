let username = `  Chirag Garg   `;

console.log(username.trim());

console.log(username.charAt(4));
console.log(username.indexOf("i"));
console.log(username.lastIndexOf("a"));

console.log(username.toLowerCase());
console.log(username.toUpperCase());

console.log(username.length);
console.log(username.repeat(7));

console.log(username.startsWith(" "));
console.log(username.startsWith("C"));

console.log(username.endsWith("D"));
console.log(username.includes("D"));

console.log(username.replaceAll("a", "D"));
console.log(username.padStart(20, "0"));
console.log(username.padEnd(20, "0"));
