import fs from "fs/promises";
import path from "path";
import { pathToFileURL } from "url";
import AdoptApplication from "../models/adoptApplication.js";

class AdoptAppClass {
  constructor() {
    this.filePath = path.join(process.cwd(), "data", "application.js");
  }

  async readAllApplications() {
    try {
      const fileUrl = pathToFileURL(this.filePath).href + `?t=${Date.now()}`;
      const module = await import(fileUrl);
      return module.default;
    } catch (error) {
      console.error("Error reading applications file:", error);
      throw error;
    }
  }

  async writeAllApplications(applications) {
    try {
      const content = `export default ${JSON.stringify(applications, null, 2)};`;
      await fs.writeFile(this.filePath, content);
    } catch (error) {
      console.error("Error writing applications file:", error);
      throw error;
    }
  }

  async findAllApplications() {
    const applications = await this.readAllApplications();
    return applications.map(
      (app) =>
        new AdoptApplication(
          app.id,
          app.applicantName,
          app.petId,
          app.petName,
          app.applicantEmail,
          app.date,
        ),
    );
  }

  async findApplicationById(id) {
    const applications = await this.readAllApplications();
    const appData = applications.find((app) => app.id === id);
    if (!appData) {
      throw new Error(`Application with id ${id} not found`);
    }
    return new AdoptApplication(
      appData.id,
      appData.applicantName,
      appData.petId,
      appData.petName,
      appData.applicantEmail,
      appData.date,
    );
  }

  async newApplication(appData) {
    const applications = await this.readAllApplications();
    const newId =
      applications.length > 0
        ? Math.max(...applications.map((app) => app.id)) + 1
        : 1;
    const newApplication = new AdoptApplication(
      newId,
      appData.applicantName,
      appData.petId,
      appData.petName,
      appData.applicantEmail,
      appData.date,
    );
    newApplication.validate();
    applications.push(newApplication.toJSON());
    await this.writeAllApplications(applications);
    return newApplication;
  }

  async updateApplication(id, appData) {
    const applications = await this.readAllApplications();
    const index = applications.findIndex((app) => app.id === id);

    if (index === -1) {
      throw new Error(`Application with id ${id} not found`);
    }
    const updatedApplication = new AdoptApplication(
      id,
      appData.applicantName,
      appData.petId,
      appData.petName,
      appData.applicantEmail,
      appData.date,
    );
    updatedApplication.validate();
    applications[index] = updatedApplication.toJSON();
    await this.writeAllApplications(applications);
    return updatedApplication;
  }

  async deleteApplication(id) {
    const applications = await this.readAllApplications();
    const index = applications.findIndex((app) => app.id === id);
    if (index === -1) {
      throw new Error(`Application with id ${id} not found`);
    }
    applications.splice(index, 1);
    await this.writeAllApplications(applications);
  }
}

export default AdoptAppClass;
