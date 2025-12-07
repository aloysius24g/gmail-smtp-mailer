import dotenv from "dotenv";
// Load the credentials from the env file.
dotenv.config();

import express, { Request } from "express";
import { mailRouter } from "./route";

const defaultPort = 3000;
const server = express();

// middlewares
server.use(express.json());

server.use('/mail', mailRouter)

// reject all other requests with 404
server.use((_req, res) => {
  return res.status(404).json({message: '404 not found'});
})

server.listen(process.env.port || defaultPort, () => {
  console.log(`server listining ${process.env.port || defaultPort}`)
});
