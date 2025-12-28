import express from "express";
import cors from "cors";
import documentRoutes from "./routes/document.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.get('/', (_, res) => res.send('Server is running'));
app.use("/uploads", express.static("uploads"));

app.use("/api/documents", documentRoutes);

export default app;