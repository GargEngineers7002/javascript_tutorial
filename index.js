// Date objects: objects that contain values that represent dates and times.
//                Can be changed and formatted

let date = new Date();

console.log(date);

// Date( Year, month, day, hour, minute, second, ms)
date = new Date(2024, 0, 1, 2, 3, 4, 5);

console.log(date);

// string representation
date = new Date("2024-01-01T12:00:00Z");
console.log(date);

// computer thinks time began(Epic)
// takes time in milliseconds after that.
date = new Date(0);
console.log(date);

// individual things:
date = new Date();

console.log(date.getFullYear());
console.log(date.getMonth());
console.log(date.getDay());
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());
console.log(date.getDate());

// set all the things too
date.setFullYear(2024);
date.setMonth(0);
date.setDate(1);

console.log(date);

// Comparison:
const date1 = new Date("2023-01-31");
const date2 = new Date("2024-01-31");

if (date1 != date2) {
  console.log("dates not the same");
}
