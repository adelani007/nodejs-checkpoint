const fs = require("fs");

// Create welcome.txt
fs.writeFile("./welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("Welcome.txt created successfully");

  // Read and log data from welcome.txt
  fs.readFile("welcome.txt", "utf-8", (err, data) => {
    if (err) throw err;
    console.log("Data from welcome.txt: ", data);
  });
});
