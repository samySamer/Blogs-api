import mysql2 from "mysql2";
const db = mysql2.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "blogsapp",
});
db.connect((error) => {
  if (error) console.log(error);
  return console.log("Database Connected Successfully");
});

export default db;
