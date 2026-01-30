import Router from "express";
import {
  CreateBlog,
  UpdateBlogById,
  DeleteBlogById,
  GetSingleBlog,
  GetAllBlogs,
} from "./blogs.services.js";
const router = Router();
//CREATE One Blog : POST + /Blog:
router.post("/", CreateBlog);
// Update blog : /blog/:id PATCH
router.patch("/:blogId", UpdateBlogById);
// Delete blog : /:blogId delete
router.delete("/:blogId", DeleteBlogById);
//GET SINGLE BLOG:
router.get("/:blogId", GetSingleBlog);
// GET ALL BLOGS : GET + /blog
router.get("/", GetAllBlogs);
export default router;
