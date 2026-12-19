// DOM: Document Object Model
//     Object{} that represents the page you see in the browser
//     and provides you with an api to interact with it.
//     Web browser constructs the DOM when it loads an HTML Document
//     and structures all the elements in a tree-like representation.
//     Javascript can access DOM dynamically
//     change the content, structure and style of a web page.

console.log(document);
console.dir(document);

document.title = "My Website";

document.body.style.backgroundColor = "hsl(0,0%,15%)";
