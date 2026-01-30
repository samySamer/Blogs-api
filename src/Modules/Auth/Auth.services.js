import db from "../../DB/connection.js";
const register = (req, res) => {
  const { email, password, full_name, dob } = req.body;
  console.log(email, password, full_name, dob);
  db.execute(
    `INSERT INTO users (email,password,full_name,dob) values (?,?,?,?)`,
    [email, password, full_name, dob],
    (error, results) => {
      if (error)
        return res.status(500).json({ success: false, message: error.message });
      if (results.affectedRows > 0)
        return res
          .status(201)
          .json({ success: true, message: "user Added Successfully!" });
      return res
        .status(500)
        .json({ success: "false", message: "Failed to create new user!" });
    },
  );
};

const login = (req, res) => {
  const { email, password } = req.body;
  const query = "SELECT * from users where email=?";
  const value = [email];
  db.execute(query, value, (error, results) => {
    error && res.status(500).json({ success: false, message: error.message });
    if (results.length > 0) {
      if (results[0].password == password)
        return res
          .status(200)
          .json({ success: true, message: "You logged in Successfully!" });
      return res
        .status(404)
        .json({ success: false, message: "Wrong Password!" });
    }
    return res.status(400).json({ success: false, message: "Invalid Email!" });
  });
};

export { register, login };
