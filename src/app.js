
import { fileURLToPath } from "node:url";

function greet(name) {
  return `Hello, ${name}!`;
}

export default greet;

// Print output when this file is executed directly
// if (process.argv[1] === fileURLToPath(import.meta.url)) {
//   console.log(greet("World"));
// }
