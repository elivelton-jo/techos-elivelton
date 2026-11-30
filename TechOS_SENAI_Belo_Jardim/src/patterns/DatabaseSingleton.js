const { getPool } = require('../config/database');

// Singleton: todos os módulos reutilizam o mesmo pool de conexões.
class DatabaseSingleton {
  static #instance;
  constructor() {
    if (DatabaseSingleton.#instance) return DatabaseSingleton.#instance;
    this.pool = getPool();
    DatabaseSingleton.#instance = this;
  }
  static getInstance() {
    if (!DatabaseSingleton.#instance) DatabaseSingleton.#instance = new DatabaseSingleton();
    return DatabaseSingleton.#instance;
  }
}
module.exports = DatabaseSingleton;
