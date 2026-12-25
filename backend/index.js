// const express = require('express');
// common js standard
import 'dotenv/config'
import express from 'express'
import db from './db/db.config.js'
import mainRouter from'./src/api/main.routes.js'
import errorHandler from './src/middleware/error.handler.js'

// console.log(express);
const app = express();

// app.get('/',(req, res) =>{
    //
// });
// req-> middleware ->res
// function logger(res, res, next){
//     const url =req.url;
//     const method = req.method;
//     console.log(url, method);
//     // res.send('from logger middleware');
//     next();
// };
app.use(express.json())
// function errorHandler(err, req, res, next){
//     console.log(err.message);
//     res.status(500).send('Internal Server Error');
// }
// app.use('/api', logger);

// app.get('/', logger,(req, res) =>{
//     res.send('Hello World!');
// });
app.use('/api', mainRouter);

// app.get('/',(req, res) =>{
//     const url = req.url;
//     const method = req.method;
//     console.log(url, method);
//     res.send('hello World!');
// });

// app.get('/about',(req, res)=>{
//     const url =req.url;
//     const meathod = req.method;
//     console.log(url, method);
//     res.send('Hello World! from about route');

// });

// app.get('/about', (req,res)=>{
//     throw new Error('About route error');
// });
// app.get('/api/chat',(req, res) =>{
//         res.send('Hello World!from chat route');
//     });

// app.get('/api/conversation', (req, res) =>{
//     res.send('Hello World! from Conversation route');
// });

app.use(errorHandler);
const startServer = async () =>{

}
    try {
        const connection = await db.getConnection();
        connection.release();

app.listen(3000, (err) => {
    if(err){
        throw err;
    }
    console.log('server is running on port http://localhost:3000');
});
}catch (error){

    console.error('error starting server:', error.message)
}
// app.get('/api/chat',(req,res)=>{
//     res.send('Hello world! from chat route')
// });
startServer();