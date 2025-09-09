
const toUsername = (fullName) =>
  fullName.trim().toLowerCase().replace(/\s+/g,"_") + Math.floor(100+Math.random()*900);
console.log(toUsername("Waseem Ali"));
