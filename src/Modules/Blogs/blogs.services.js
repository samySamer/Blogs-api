import db from "../../DB/connection.js";

const CreateBlog = (req, res) => {
  const { title, body, user_Id } = req.body;
  const userQuery = "Select full_name from users where id =?";
  const userValues = [user_Id];
  db.execute(userQuery, userValues, (error, results) => {
    if (error)
      return res.status(500).json({ success: false, message: error.message });
    if (results.length > 0) {
      const query = "INSERT INTO blogs (title,body,user_Id) values (?,?,?)";
      const value = [title, body, user_Id];
      db.execute(query, value, (error, results) => {
        if (error)
          return res
            .status(500)
            .json({ success: false, message: error.message });
        if (results.affectedRows > 0) {
          return res
            .status(201)
            .json({ success: true, message: "Blog Created successfully!" });
        } else
          return res
            .status(404)
            .json({ success: false, message: "Couldn't Make Blog!" });
      });
    } else
      return res
        .status(404)
        .json({ success: false, message: "Invalid User ID" });
  });
};

const UpdateBlogById = (req, res) => {
  const { blogId } = req.params;
  const { title, user_id } = req.body;
  const userQuery = "SELECT full_name from users where id = ?";
  const userVal = [user_id];
  db.execute(userQuery, userVal, (error, results) => {
    if (error)
      return res.status(500).json({ success: false, message: error.message });
    if (results.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "User ID IS NOT FOUND!" });
    }

    const blogExistsQuery = "SELECT title,user_id from blogs where id = ?";
    const blogExistsValue = [blogId];
    db.execute(blogExistsQuery, blogExistsValue, (error, results) => {
      if (error)
        return res.status(500).json({ success: false, message: error.message });
      if (results.length > 0) {
        // if Blog exists
        if (results[0].user_id === user_id) {
          const blogQuery = "UPDATE blogs set title = ? where id = ?";
          const blogValue = [title, blogId, user_id];
          db.execute(blogQuery, blogValue, (error, results) => {
            if (error)
              return res
                .status(500)
                .json({ success: false, message: error.message });
            if (results.affectedRows > 0) {
              return res.status(200).json({
                success: true,
                message: "Title Updated Successfully!",
              });
            }
          });
        } else {
          return res.status(403).json({
            success: false,
            message: "You're Not authorized to edit this blog!",
          });
        }
      } else {
        // If blog doesn't exists
        return res
          .status(404)
          .json({ success: false, message: "The Blog doesn't Exists" });
      }
    });
  });
};
const DeleteBlogById = (req, res) => {
  const { blogId } = req.params;
  const { user_id } = req.body;
  const userQuery = "Select full_name from users where id = ?";
  const userValue = [user_id];
  db.execute(userQuery, userValue, (error, results) => {
    if (error)
      return res.status(500).json({ success: false, message: error.message });
    if (results.length === 0)
      return res
        .status(404)
        .json({ success: false, message: "USER NOT FOUND!" });
    const blogQuery = "Select title,user_id from blogs where id = ?";
    const blogValue = [blogId];
    db.execute(blogQuery, blogValue, (error, results) => {
      if (error)
        return res.status(500).json({ success: false, message: error.message });
      if (results.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Blog NOT FOUND!" });
      }
      if (results[0].user_id !== user_id) {
        return res.status(403).json({
          success: false,
          message: "You don't have access to delete this Blog",
        });
      }
      const blogExistsQuery = "Delete from blogs where id = ?";
      const blogExistsValue = [blogId];
      db.execute(blogExistsQuery, blogExistsValue, (error, results) => {
        if (error)
          return res
            .status(500)
            .json({ success: false, message: error.message });
        if (results.affectedRows === 0)
          return res
            .status(404)
            .json({ success: false, message: "No Blogs Found!" });
        return res
          .status(200)
          .json({ success: true, message: "Blog deleted Successfully!" });
      });
    });
  });
};

const GetSingleBlog = (req, res) => {
  const { blogId } = req.params;
  const query = "SELECT title,body from blogs where id = ?";
  const values = [blogId];
  db.execute(query, values, (error, results) => {
    if (error)
      return res.status(500).json({ success: false, message: error.message });
    if (results.length === 0)
      return res
        .status(404)
        .json({ success: false, message: "This Blog doesn't exists" });
    return res.status(200).json({ success: true, data: results[0] });
  });
};

const GetAllBlogs = (req, res) => {
  const query = "SELECT * from blogs";
  db.execute(query, (error, results) => {
    if (error)
      return res.status(500).json({ success: false, message: error.message });
    if (results.length === 0)
      return res
        .status(404)
        .json({ success: false, message: "This Blog doesn't exists" });
    return res.status(200).json({ success: true, data: results });
  });
};

export {
  CreateBlog,
  UpdateBlogById,
  DeleteBlogById,
  GetSingleBlog,
  GetAllBlogs,
};
