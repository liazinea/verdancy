import * as SQLite from "expo-sqlite";

export async function getDatabase() {
  try {
    const db = await SQLite.openDatabaseAsync("users.db");

    await db.runAsync(
      "CREATE TABLE IF NOT EXISTS users (" +
        "id INTEGER PRIMARY KEY AUTOINCREMENT," +
        "username TEXT NOT NULL," +
        "email TEXT NOT NULL," +
        "password TEXT NOT NULL," +
        "icon_uri TEXT," +
        "header_uri TEXT," +
        "bio TEXT" +
      ");"
    );

    await db.runAsync(
      "CREATE TABLE IF NOT EXISTS user_images (" +
        "id INTEGER PRIMARY KEY AUTOINCREMENT," +
        "user_id INTEGER NOT NULL," +
        "image_uri TEXT NOT NULL," +
        "description TEXT," +
        "created_at TEXT DEFAULT CURRENT_TIMESTAMP," +
        "FOREIGN KEY (user_id) REFERENCES users(id)" +
      ");"
    );

    return db;
  } catch (error) {
    console.error("Erro ao iniciar banco:", error);
    return null;
  }
}

export async function resetDatabase() {
  try {
    const db = await SQLite.openDatabaseAsync("users.db");

    await db.execAsync(`
      DROP TABLE IF EXISTS user_images;
      DROP TABLE IF EXISTS users;
    `);

    await db.execAsync(
      "CREATE TABLE IF NOT EXISTS users (" +
        "id INTEGER PRIMARY KEY AUTOINCREMENT," +
        "username TEXT NOT NULL," +
        "email TEXT NOT NULL," +
        "password TEXT NOT NULL," +
        "icon_uri TEXT," +
        "header_uri TEXT," +
        "bio TEXT" +
      ");"
    );

    await db.execAsync(
      "CREATE TABLE IF NOT EXISTS user_images (" +
        "id INTEGER PRIMARY KEY AUTOINCREMENT," +
        "user_id INTEGER NOT NULL," +
        "image_uri TEXT NOT NULL," +
        "description TEXT," +
        "created_at TEXT DEFAULT CURRENT_TIMESTAMP," +
        "FOREIGN KEY (user_id) REFERENCES users(id)" +
      ");"
    );

    console.log("🔥 Banco resetado com sucesso!");
    return true;

  } catch (error) {
    console.error("Erro ao resetar banco:", error);
    return false;
  }
}
