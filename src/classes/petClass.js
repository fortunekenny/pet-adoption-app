import fs from "fs/promises";
import path from "path";
import Pet from "../models/pet.js";

class PetClass {
  constructor() {
    this.filePath = path.join(process.cwd(), "data", "pets.json");
  }

  async readAllPets() {
    try {
      const data = await fs.readFile(this.filePath, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      console.error("Error reading pets file:", error);
      throw error;
    }
  }

  async writeAllPets(pets) {
    try {
      await fs.writeFile(this.filePath, JSON.stringify(pets, null, 2));
    } catch (error) {
      console.error("Error writing pets file:", error);
      throw error;
    }
  }

  async findAllPets() {
    const pets = await this.readAllPets();
    return pets.map(
      (pet) =>
        new Pet(pet.id, pet.name, pet.species, pet.breed, pet.age, pet.status),
    );
  }

  async findPetById(id) {
    const pets = await this.readAllPets();
    const petData = pets.find((pet) => pet.id === id);
    if (!petData) {
      throw new Error(`Pet with id ${id} not found`);
    }
    return new Pet(
      petData.id,
      petData.name,
      petData.species,
      petData.breed,
      petData.age,
      petData.status,
    );
  }

  async newPet(petData) {
    const pets = await this.readAllPets();
    const newId =
      pets.length > 0 ? Math.max(...pets.map((pet) => pet.id)) + 1 : 1;
    const newPet = new Pet(
      newId,
      petData.name,
      petData.species,
      petData.breed,
      petData.age,
      petData.status,
    );
    newPet.validate();
    pets.push(newPet.toJSON());
    await this.writeAllPets(pets);
    return newPet;
  }

  async updatePet(id, updatedData) {
    const pets = await this.readAllPets();
    const petIndex = pets.findIndex((pet) => pet.id === id);
    if (petIndex === -1) {
      throw new Error(`Pet with id ${id} not found`);
    }
    const updatedPet = new Pet(
      id,
      updatedData.name,
      updatedData.species,
      updatedData.breed,
      updatedData.age,
      updatedData.status,
    );
    updatedPet.validate();
    pets[petIndex] = updatedPet.toJSON();
    await this.writeAllPets(pets);
    return updatedPet;
  }

  async deletePet(id) {
    const pets = await this.readAllPets();
    const petIndex = pets.findIndex((pet) => pet.id === id);
    if (petIndex === -1) {
      throw new Error(`Pet with id ${id} not found`);
    }
    pets.splice(petIndex, 1);
    await this.writeAllPets(pets);
  }
}

export default PetClass;
