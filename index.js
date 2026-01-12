// Part1: Core Modules
// 1. Use a readable stream to read a file in chunks and log each chunk.
// const fs = require("node:fs");
// const readStream = fs.createReadStream("./big.txt");
// readStream.on("data",(chunk)=>{
//     console.log("=======");
//     console.log(chunk);
// })

// 2. Use readable and writable streams to copy content from one file to another.
// const fs = require('fs');

// fs.createReadStream('./source.txt')
//     .pipe(fs.createWriteStream('./dest.txt'))
//     .on('finish', () => console.log('File copied using streams!'))
//     .on('error', err => console.error('Error during copy:', err));


// 3. Create a pipeline that reads a file, compresses it, and writes it to another file.
// require('fs')
//     .createReadStream('./data.txt')
//     .pipe(require('zlib').createGzip())
//     .pipe(require('fs').createWriteStream('./data.txt.gz'))
//     .on('finish', () => console.log('Compression done'));


// Part2: Simple CRUD Operations Using HTTP
// 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before).
// const http = require("node:http");
// const fs = require("node:fs");
// const server = http.createServer((req,res)=>{
//     const {url, method} = req;
//     if(method == "POST" && url == "/user"){
//         let data = "";
//         req.on("data", (chunk)=>{
//           data += chunk;
//           console.log(data);
//         });
//         req.on("end", ()=>{
//           data = JSON.parse(data);
//           let oldData = fs.readFileSync("./users.json",{encoding:"utf-8"});
//           oldData = JSON.parse(oldData);
//           oldData.push(data);
//           oldData = JSON.stringify(oldData);
//           fs.writeFileSync("./users.json", oldData);
//           res.writeHead(201,{"content-type":"application/json"});
//           res.write(JSON.stringify({message:"user added successfully."}));
//           res.end();
//         });
//     }
// });
// const port = 3000;
// server.listen(port, ()=>{
//    console.log("server is running on port", port);
// })


// 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL
// const http = require("node:http");
// const fs = require("node:fs");
// const server = http.createServer((req,res)=>{
//     const {url, method} = req;
//     if(method == "POST" && url == "/user"){
//         let data = "";
//         req.on("data", (chunk)=>{
//           data += chunk;
//           console.log(data);
//         });
//         req.on("end", ()=>{
//           data = JSON.parse(data);
//           let oldData = fs.readFileSync("./users.json",{encoding:"utf-8"});
//           oldData = JSON.parse(oldData);
//           oldData.push(data);
//           oldData = JSON.stringify(oldData);
//           fs.writeFileSync("./users.json", oldData);
//           res.write(JSON.stringify({message:"user added successfully."}));
//           res.end();
//         });
//     }else if(method == "PATCH" && url.startsWith("/user")){
//       const id = url.split("/")[2];
//       let data = "";
//       req.on("data", (chunk)=>{
//         data += chunk;
//       });
//       req.on("end", ()=>{
//        let users = fs.readFileSync("./users.json", {encoding:"utf-8"});
//        users = JSON.parse(users);
//        const indexUserExist = users.findIndex((ele)=>{
//         return ele.id == id;
//        });
//        if (indexUserExist == -1) {
//         res.writeHead(404, {"content-type":"applicaton/json"});
//         res.end(JSON.stringify({message:"user ID not found"}));
//         return;
//        }
//        data = JSON.parse(data);
//        Object.assign(users[indexUserExist], data);
//        fs.writeFileSync("./users.json",JSON.stringify(users));
//        res.writeHead(200, {"content-type":"application/json"});
//        res.end(JSON.stringify({message:"age updated sucessfully."}))
//       });
//     }
// });
// const port = 3000;
// server.listen(port, ()=>{
//    console.log("server is running on port", port);
// })


// 3. Create an API that deletes a User by ID. The user id should be retrieved from the URL
// const http = require("node:http");
// const fs = require("node:fs");
// const server = http.createServer((req,res)=>{
//      const parts = req.url.split("/");

//   if (req.method === "DELETE" && parts[1] === "user") {
//     const id = parseInt(parts[2]);
//     let users = JSON.parse(fs.readFileSync("users.json"));

//     const i = users.findIndex(u => u.id === id);
//     res.setHeader("Content-Type", "application/json");

//     if (i === -1)
//       return res.end(JSON.stringify({ message: "User ID not found." }));

//     users.splice(i, 1);
//     fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

//     return res.end(JSON.stringify({ message: "User deleted successfully." }));
//   }

//   res.end();
// });
// const port = 3000;
// server.listen(port, ()=>{
//    console.log("server is running on port", port);
// })



// 4. Create an API that gets all users from the JSON file.
// const http = require("node:http");
// const fs = require("node:fs");
// const server = http.createServer((req,res)=>{
//     const {url, method} = req;
//     if(method == "GET" && url == "/user"){
//       const data = fs.readFileSync("./users.json", {encoding:"utf-8"});
//       res.writeHead(200,{"content-type":"application/json"});
//       res.write(data);
//       res.end();
//     }
// });
// const port = 3000;
// server.listen(port, ()=>{
//    console.log("server is running on port", port);
// })



// 5. Create an API that gets User by ID.
// const http = require("node:http");
// const fs = require("node:fs");
// const server = http.createServer((req,res)=>{
//     const {url, method} = req;
//     if(method == "GET" && url == "/user"){
//       const data = fs.readFileSync("./users.json", {encoding:"utf-8"});
//       res.writeHead(200,{"content-type":"application/json"});
//       res.write(data);
//       res.end();
//     }
// });
// const port = 3000;
// server.listen(port, ()=>{
//    console.log("server is running on port", port);
// })