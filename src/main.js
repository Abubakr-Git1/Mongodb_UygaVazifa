import express from 'express';
import { config } from 'dotenv';
config();

import { connectDB } from './config/db.js';
import carsRouter from './router/cars.route.js';
import errorHandle from './utils/error-handle.js';

const app = express();
const PORT = +process.env.PORT;

app.use(express.json());

await connectDB();

app.use('/cars', carsRouter);

app.use(errorHandle);

app.listen(PORT, () => console.log('server running on port', PORT));


//get localhost:5000/cars
//getByID localhost:5000/cars/id
//post localhost:5000/cars
//update localhost:5000/cars/id
//delete localhost:5000/cars/id

//raw {"name": "lamborgini", "type": "sport", "isNew": true, "description": "bu moshina juda tez"}

//.env PORT=5000 MONGO_URI=mongodb://localhost:27017/cars