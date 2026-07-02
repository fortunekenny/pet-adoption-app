import PetClass from "../classes/petClass.js";

class AdoptController {
  constructor(adoptAppClass) {
    this.adoptAppClass = adoptAppClass;
    this.petClass = new PetClass();
  }

  async findAllApplications(req, res) {
    try {
      const applications = await this.adoptAppClass.findAllApplications();
      res.status(200).json(applications);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getApplicationById(req, res) {
    try {
      const application = await this.adoptAppClass.findApplicationById(
        parseInt(req.params.id),
      );
      res.status(200).json(application);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async submitApplication(req, res) {
    try {
      const { applicantName, petId, petName, applicantEmail, date } = req.body;
      const pet = await this.petClass.findPetById(parseInt(petId));
      if (!pet) {
        return res.status(404).json({ error: "Pet not found" });
      }
      if (pet.status === "adopted") {
        return res.status(400).json({ error: "Pet is already adopted" });
      }
      pet.status = "adopted";
      await this.petClass.updatePet(parseInt(petId), pet);

      const newApplication = await this.adoptAppClass.newApplication({
        applicantName,
        petId,
        petName,
        applicantEmail,
        date,
      });

      res.status(201).json(newApplication);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async updateApplication(req, res) {
    try {
      const applicationData = { ...req.body };
      const updatedApplication = await this.adoptAppClass.updateApplication(
        parseInt(req.params.id),
        applicationData,
      );
      res.status(200).json(updatedApplication);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async deleteApplication(req, res) {
    try {
      await this.adoptAppClass.deleteApplication(parseInt(req.params.id));
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

export default AdoptController;
