class Pet {
  constructor(id, name, species, breed, age, status) {
    this.id = id;
    this.name = name;
    this.species = species;
    this.breed = breed;
    this.age = age;
    this.status = status;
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
    };
  }
}

export default Pet;
