import express from "express";
import petRoutes from "./src/routes/petRoutes.js";
import pets from "./data/pets.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// routes
app.use("/api", petRoutes);

app.get("/", (req, res) => {
  res.json({ pets });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
