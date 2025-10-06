import express, { urlencoded, json, Request, Response } from 'express';
import { AppDataSource } from './src/data-source';
import userRouter from './src/router/user.router';
import "dotenv/config";
import authRouter from './src/router/auth.router';


AppDataSource.initialize().then(async () => {
  const app = express();

  app.use(urlencoded({ extended: true }));
  app.use(json());
  app.use("/user", userRouter);
  app.use("/auth", authRouter);

  app.get("/", (req: Request, res: Response) => res.status(200).send({
    message: 'Hello World!',
  }));

  const port = process.env.PORT ?? 3000;

  app.listen(port, () => {
    console.log('App is now running at port ', port)
  })
}).catch((error) => console.log(error))

