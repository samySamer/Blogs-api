import Router from "express";
import {
  getUserById,
  updateUser,
  deleteUser,
  SearchUserByName,
} from "./users.services.js";
const router = Router();
//Get User By ID
router.get("/profile/:userId", getUserById);
// updateUser: PATCH + /user/:userId
router.patch("/:userId", updateUser);
// Delete User: DELETE + /user/:userId
router.delete("/:userId", deleteUser);

//SEARCH : GET + /search =>search for names
router.get("/search", SearchUserByName);
export default router;
