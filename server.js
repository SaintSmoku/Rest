// const { error } = require("console");
// const fs = require("fs");

// const request = require("request");

// request.get("https://nodejs.org/docs/latest/api/cluster.json", ( error, response , body ) => {
//     fs.writeFileSync('./cluster.json', body);
// })

import http from "http";
import fs from "fs";
import os from "os";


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
            
            //res.write("Amjilttai hadgallaa.");

            const savedPassword = fs.readFileSync("./src/logininfo.txt", "utf8").split("&")[1].split("=")[1];
            const savedEmail = fs.readFileSync("./src/logininfo.txt", "utf8").split("&")[1].split("=")[1];

            // console.log(savedInfo);

            const inputEmail = parsedBody.split("&")[0].split("=")[1];
            const inputPassword = parsedBody.split("&")[1].split("=")[1];

        if (inputPassword === savedPassword) {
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

                const inputEmail = parsedBody.split("&")[0].split("=")[1];
                // const savedEmail = fs.readFileSync("./src/logininfo.txt", "utf8").split("&")[1].split("=")[1];

                const savedEmail = fs.readFileSync("./src/logininfo.txt", "utf8").split("&")[1].split("=")[1];

                console.log(parsedBody.split("&")[0]);
                console.log("savedEmail", savedEmail);

                // if (parsedBody.split("&").[0] !== 2) {

                // }
                fs.appendFileSync("./src/logininfo.txt", parsedBody + os.EOL);   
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
    } else if (url === "/error"){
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