import "dotenv/config"
import express from "express";
import rootRouter from "./src/routers/root.router.js";
import cors from "cors"
import { appError } from "./src/common/helpers/app-error.helper.js";

const app = express();

app.use("/api", rootRouter);
app.use(appError);

const PORT = 3070;
app.listen(PORT, () => {
  console.log(`Server online at ${PORT}`);
});
