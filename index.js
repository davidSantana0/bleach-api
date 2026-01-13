import app from "./src/app.js";
import { ConnectDB } from "./src/repositories/Database.js";

const PORT = 3000;

async function startServer() {
  try {
    await ConnectDB(); 
    app.listen(PORT, () => {
      console.log(`Server running on port: ${PORT}`);
    });
  } catch (err) {
    console.error(`Error no server index.js: ${err}`);
  }
}

startServer();
