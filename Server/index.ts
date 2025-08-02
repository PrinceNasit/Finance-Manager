require("dotenv").config();
import express, { Express } from "express";
import cors from "cors";
import authRoute from "./Routes/authRoute";
import accountRoute from "./Routes/accountRoute";
import transactionRoute from "./Routes/transactionRoute";
import dashboardRoute from "./Routes/dashboardRoute";
import budgetRoute from './Routes/budgetRoute'
import collaborationRoute from './Routes/collaborationRoute'
import notificationRoute from './Routes/notificationRoute'
const app: Express = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
app.use("/auth", authRoute);
app.use("/account", accountRoute);
app.use("/transaction", transactionRoute);
app.use("/dashboard", dashboardRoute);
app.use("/budget",budgetRoute)
app.use("/collaboration",collaborationRoute)
app.use("/notification",notificationRoute)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
