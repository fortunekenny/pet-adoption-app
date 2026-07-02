import express from "express";
import petRoutes from "./src/routes/petRoutes.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// routes
app.use("/api", petRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
