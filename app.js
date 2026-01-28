// Module app.js - Fonctionnalités principales

class RevisionApp {
  constructor() {
    this.data = [];
    this.init();
  }

  init() {
    console.log('🚀 Application initialisée');
    this.loadData();
  }

  loadData() {
    const savedData = localStorage.getItem('studentData');
    if (savedData) {
      this.data = JSON.parse(savedData);
    }
  }

  saveData() {
    localStorage.setItem('studentData', JSON.stringify(this.data));
  }

  addQuestion(question, answer) {
    this.data.push({ question, answer, createdAt: new Date() });
    this.saveData();
  }

  getQuestions() {
    return this.data;
  }
}

// Initialiser l'app
const app = new RevisionApp();
