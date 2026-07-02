class AdoptApplication {
  constructor(id, applicantName, petId, petName, applicantEmail, date) {
    this.id = id;
    this.applicantName = applicantName;
    this.petId = petId;
    this.petName = petName;
    this.applicantEmail = applicantEmail;
    this.date = date || new Date().toISOString;
  }
  validate() {
    if (
      !this.applicantName ||
      !this.petId ||
      !this.petName ||
      !this.applicantEmail
    ) {
      throw new Error("All fields are required");
    }
  }

  toJSON() {
    return {
      id: this.id,
      applicantName: this.applicantName,
      petId: this.petId,
      petName: this.petName,
      applicantEmail: this.applicantEmail,
      date: this.date,
    };
  }
}

export default AdoptApplication;
