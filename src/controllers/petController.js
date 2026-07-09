import petClass from "../classes/petClass.js";

class PetController {
  constructor() {
    this.petClass = new petClass();
  }

  async getAllPets(req, res) {
    try {
      const species = req.query.species; // Get species from query param
      const pets = await this.petClass.findAllPets(species);
      res.status(200).json({
        success: true,
        count: pets.length,
        data: pets
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }


  async getPetById(req, res) {
    try {
      const pet = await this.petClass.findPetById(parseInt(req.params.id));
      res.status(200).json(pet);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async createPet(req, res) {
    try {
      const petData = {
        ...req.body,
        age: parseInt(req.body.age),
      };
      const newPet = await this.petClass.newPet(petData);
      res.status(201).json(newPet);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async updatePet(req, res) {
    try {
      const petData = {
        ...req.body,
        age: parseInt(req.body.age),
      };
      const updatedPet = await this.petClass.updatePet(
        parseInt(req.params.id),
        petData,
      );
      res.status(200).json(updatedPet);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async deletePet(req, res) {
    try {
      await this.petClass.deletePet(parseInt(req.params.id));
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

export default PetController;
