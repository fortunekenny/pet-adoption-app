class Pet {
  constructor(id, name, species, breed, age, status, createdAt = null, updatedAt = null) {
    this.id = id;
    this.name = name;
    this.species = species;
    this.breed = breed;
    this.age = age;
    this.status = status;
    this.createdAt = createdAt || new Date().toISOString();
    this.updatedAt = updatedAt || new Date().toISOString();
  }

  validate() {
    if (
      !this.name ||
      !this.species ||
      !this.breed ||
      !this.age ||
      !this.status
    ) {
      throw new Error("All fields are required");
    }
    if (typeof this.age !== "number" || this.age < 0) {
      throw new Error("Age must be a non-negative number");
    }
    if (
      typeof this.name !== "string" ||
      typeof this.species !== "string" ||
      typeof this.breed !== "string" ||
      typeof this.status !== "string"
    ) {
      throw new Error("Name, species, breed, and status must be strings");
    }
  }

  //filter pets by species
  static filterBySpecies(pets, species) {
    if (!species) return pets;
    return pets.filter(pet => 
      pet.species.toLowerCase() === species.toLowerCase()
    );
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      species: this.species,
      breed: this.breed,
      age: this.age,
      status: this.status,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

export default Pet;
