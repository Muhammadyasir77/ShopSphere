import "dotenv/config"
import { DB_Connection } from "./db/connection.js"
import { app } from "./app.js"
import dns from "dns"

dns.setServers([
  "8.8.8.8",
  "1.1.1.1"
]);


DB_Connection()
.then(() => {
    app.listen(process.env.PORT, () => {
        console.log("server is running at port: ", process.env.PORT)
    })
})
.catch((error) => {
    console.log("error while connecting to DB",error)
    process.exit(1)
})