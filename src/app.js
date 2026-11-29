function greet(name) {

  return `Hello, ${name}!`;

}

export default greet; // Ensure function is exportable
// If run directly, print output (useful for debugging)

if (require.main === module) {

  console.log(greet("World"));

}
