// const { error } = require("console");
// const fs = require("fs");

// const request = require("request");

// request.get("https://nodejs.org/docs/latest/api/cluster.json", ( error, response , body ) => {
//     fs.writeFileSync('./cluster.json', body);
// })

import http from "http";
import fs from "fs";
import os from "os";
import readline from "readline";


const server = http.createServer( (req, res) => {
    const { headers, url, method } = req;

    res.setHeader("content-type", "text/html");

    if (url === "/") {
        
        fs.readFile("./src/index.html", "utf8", (error, data) => {
            if (!error) {
                res.statusCode = 200;
                res.write(data);
                res.end();
            } else{
                res.statusCode = 500;
                res.write("<h1>500 Server Error</h1> <br><br> <h2>Sorry, Internal server error...</h2>");
                res.end();
            }});
                
    } else if (url === "/login"){
        fs.readFile("./src/login.html", "utf8", (error, data) => {
            if (!error) {
                res.statusCode = 200;
                res.write(data);
                res.end();
            } else{
                res.statusCode = 500;
                res.write("<h1>500 Server Error</h1> <br><br> <h2>Sorry, Internal server error...</h2>");
                res.end();
            }});
    } else if (url === "/logincheck" && method === "POST"){

        const registeredUsers = [];
        const body = [];

        req.on("data", (chunk) => {
                body.push(chunk); 
            })

            req.on("end", () => {
                const parsedBody = Buffer.concat(body).toString();

                const inputEmail = parsedBody.split("=")[1].split("&")[0];
                const inputPassword = parsedBody.split("=")[2];

                const [email, password] = parsedBody.split("&").map( part => part.split("=")[1]);
                
                const inputUser = { email, password };
                
                console.log(inputEmail);
                console.log(inputPassword);


                fs.readFileSync("./src/logininfo.txt", "utf8").split(os.EOL).forEach(line => {
                const [email, password] = line.split("&").map( part => part.split("=")[1]);
                registeredUsers.push({ email, password });
        });

        if (registeredUsers.find( user => user.email === inputUser.email && user.password === inputUser.password )){

                    res.statusCode = 302;
                    res.setHeader("Location", "/home");
                    res.end();
                    //res.write("Amjilttai nevterlee.");
                    
                } else {
                    res.statusCode = 302;
                    res.setHeader("Location", "/error");
                    res.end();
                    //res.write("Password buruu bna. Dahiad oroldono uu.");

                }
    });

        // console.log(registeredUsers);
        // console.log(registeredUsers.email);

        // registeredUsers.forEach( user => {
        //     console.log(user.email);
        // });

        

    //     async function processFileLines(filePath) {
    //             try {
    //                     const fileStream = fs.createReadStream(filePath);
    //                     const rl = readline.createInterface( { input: fileStream, crlfDelay: Infinity });
    //         rl.on('line', (line) => {
    //             // Process each line here
    //             // console.log(`Line from file: ${line}`);
                
    //             return line;           
    //         }
    //     );

    // // Wait for the 'close' event to ensure the file is fully read
    //             await new Promise((resolve) => rl.once('close', resolve)); 
    //                 console.log('Finished reading file line by line.');

    //                 } catch (err) {
    //                     console.error(`Error reading file: ${err.message}`);
    //                 }
    //             return registeredUsers;
    //         }
    //             // Example usage:
    //         console.log(processFileLines('./src/logininfo.txt')); 
            // processFileLines('./src/logininfo.txt');

            
            //res.write("Amjilttai hadgallaa.");

            // const savedPassword = fs.readFileSync("./src/logininfo.txt", "utf8").split("&")[1].split("=")[1];
            // const savedEmail = fs.readFileSync("./src/logininfo.txt", "utf8").split("&")[1].split("=")[1];

            // // console.log(savedInfo);

            // const inputEmail = parsedBody.split("&")[0].split("=")[1];
            // const inputPassword = parsedBody.split("&")[1].split("=")[1];

        // if (inputPassword === savedPassword) {
        //     res.statusCode = 302;
        //     res.setHeader("Location", "/home");
        //     res.end();
        //     //res.write("Amjilttai nevterlee.");
            
        // } else {
        //     res.statusCode = 302;
        //     res.setHeader("Location", "/error");
        //     res.end();
        //     //res.write("Password buruu bna. Dahiad oroldono uu.");
        // }
                
    } else if (url === "/register"){
        fs.readFile("./src/register.html", "utf8", (error, data) => {
            if (!error) {
                res.statusCode = 200;
                res.write(data);
                res.end();
            } else{
                res.statusCode = 500;
                res.write("<h1>500 Server Error</h1> <br><br> <h2>Sorry, Internal server error...</h2>");
                res.end();
            }});
    } else if (url === "/saveRegister" && method === "POST"){
        fs.readFile("./src/register.html", "utf8", (error, data) => {
            if (!error) {
                res.statusCode = 200;
                res.write(data);
                res.end();
            } else{
                res.statusCode = 500;
                res.write("<h1>500 Server Error</h1> <br><br> <h2>Sorry, Internal server error...</h2>");
                res.end();
            }});

            // Burtgel uusgeh heseg

            const body = [];

            req.on("data", (chunk) => {
                body.push(chunk); 
            })

            req.on("end", () => {
                const parsedBody = Buffer.concat(body).toString();

                const inputEmail = parsedBody.split("=")[1].split("&")[0];
                // const savedEmail = fs.readFileSync("./src/logininfo.txt", "utf8").split("&")[1].split("=")[1];

                const savedEmail = []

                fs.readFileSync("./src/logininfo.txt", "utf8").split(os.EOL).forEach(line => {
                    const email = line.split("&")[0].split("=")[1];
                        savedEmail.push(email);
                });

                if (savedEmail.find( email => email === inputEmail )) {
                    res.statusCode = 302;
                    res.setHeader("Location", "/registeredUser");
                    res.end();
                } else {
                    fs.appendFileSync("./src/logininfo.txt", parsedBody + os.EOL);   
                }
            });
            
    } else if (url === "/home"){
        fs.readFile("./src/home.html", "utf8", (error, data) => {
            if (!error) {
                res.statusCode = 200;
                res.write(data);
                res.end();
            } else{
                res.statusCode = 500;
                res.write("<h1>500 Server Error</h1> <br><br> <h2>Sorry, Internal server error...</h2>");
                res.end();
            }});
    } 
    else if (url === "/registeredUser"){
        fs.readFile("./src/registeredUser.html", "utf8", (error, data) => {
            if (!error) {
                res.statusCode = 200;
                res.write(data);
                res.end();
            } else{
                res.statusCode = 500;
                res.write("<h1>500 Server Error</h1> <br><br> <h2>Sorry, Internal server error...</h2>");
                res.end();
            }});
    }else if (url === "/error"){
        fs.readFile("./src/error.html", "utf8", (error, data) => {
            if (!error) {
                res.statusCode = 200;
                res.write(data);
                res.end();
            } else{
                res.statusCode = 500;
                res.write("<h1>500 Server Error</h1> <br><br> <h2>Sorry, Internal server error...</h2>");
                res.end();
            }});
    }else {
        res.statusCode = 404;
        res.write("<h1>404 Not Found</h1> <br><br> <h2>Sorry, You access wrong url...</h2>");
        res.end();
    }

    // console.log("Headers : ", headers);
    // console.log("Url : ", url);
    // console.log("Method : ", method);
    // console.log("Headers Connection : ", headers.connection);

})

server.listen(5000, () => {
    console.log("HTTP server is starting on 5000");
})