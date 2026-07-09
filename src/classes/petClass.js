import fs from "fs/promises";
import path from "path";
import { pathToFileURL } from "url";
import Pet from "../models/pet.js";
import petsData from "../../data/pets.js";

class PetClass {
  constructor() {
    this.filePath = path.join(process.cwd(), "data", "pets.js");
    this.pets = petsData;
  }

  async readAllPets() {
    try {
      const fileUrl = pathToFileURL(this.filePath).href + `?t=${Date.now()}`;
      const module = await import(fileUrl);
      return module.default;
    } catch (error) {
      console.error("Error reading pets file:", error);
      throw error;
    }
  }

  async writeAllPets(pets) {
    try {
      const content = `export default ${JSON.stringify(pets, null, 2)};`;
      await fs.writeFile(this.filePath, content);
    } catch (error) {
      console.error("Error writing pets file:", error);
      throw error;
    }
  }

 async findAllPets(species = null) {
    const pets = await this.readAllPets();
    const petObjects = pets.map(
      (pet) =>
        new Pet(pet.id, pet.name, pet.species, pet.breed, pet.age, pet.status, pet.createdAt, pet.updatedAt)
    );
    // Apply filter if species is provided
    if (species) {
      return Pet.filterBySpecies(petObjects, species);
    }
    return petObjects;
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
      petData.createdAt,
      petData.updatedAt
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
      new Date().toISOString(),
      new Date().toISOString()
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
      null,
      new Date().toDateString()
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
