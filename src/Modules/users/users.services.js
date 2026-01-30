import db from "../../DB/connection.js";
const getUserById = (req, res) => {
  const { userId } = req.params;
  const query = `SELECT full_name,email,YEAR(CURDATE()) - YEAR(dob) as age from users WHERE id=?`;
  const value = [userId];
  db.execute(query, value, (error, results) => {
    error && res.status(500).json({ success: false, message: error.message });
    if (results.length > 0) {
      return res.status(200).json({ success: true, data: results[0] });
    }
    return res.status(404).json({ success: false, message: "User Not Found!" });
  });
};

const updateUser = (req, res) => {
  const { email, full_name } = req.body;
  console.log(email, full_name);
  const { userId } = req.params;
  const query = `UPDATE users set email = ? , full_name = ? where id=?`;
  const value = [email, full_name, userId];
  db.execute(query, value, (error, results) => {
    error && res.status(500).json({ success: false, message: error.message });
    if (results.affectedRows > 0) {
      return res
        .status(200)
        .json({ success: true, message: "user Updated Successfully!" });
    }
    return res.status(404).json({ success: false, message: "user Not found!" });
  });
};

const deleteUser = (req, res) => {
  const { userId } = req.params;
  const query = `Delete from users where id=?`;
  const value = [userId];
  db.execute(query, value, (error, results) => {
    error && res.status(500).json({ success: false, message: error.message });
    if (results.affectedRows > 0) {
      return res
        .status(200)
        .json({ success: true, message: "user Deleted Successfully!" });
    }
    return res.status(404).json({ success: false, message: "user Not found!" });
  });
};
const SearchUserByName = (req, res) => {
  const { name } = req.query;
  const query = `SELECT full_name,email, YEAR(CURDATE())- YEAR(DOB) as age from users where full_name LIKE ?`;
  const value = [`%${name}%`];
  db.execute(query, value, (error, results) => {
    error && res.status(500).json({ success: false, message: error.message });
    if (results.length > 0) {
      return res.status(200).json({ success: true, data: [...results] });
    } else
      return res
        .status(404)
        .json({ success: false, message: "NO users Found!" });
  });
};

export { getUserById, updateUser, deleteUser, SearchUserByName };
