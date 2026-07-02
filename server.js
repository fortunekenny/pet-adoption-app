import express from "express";
import petRoutes from "./src/routes/petRoutes.js";
import adoptRoutes from "./src/routes/adoptRoutes.js";
import pets from "./data/pets.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// routes
app.use("/api", petRoutes);
app.use("/api", adoptRoutes);

app.get("/", (req, res) => {
  res.json({ pets });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
