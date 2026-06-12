// import { Router, type Request, type Response } from "express";
// import User from "../models/User.js";

// const router = Router();

// router.get("/users", async (req : Request, res : Response) => {
//   try {
//     const users = await User.find();

//     res.json(users);
//   } catch (err) {
//     const error = err instanceof Error ? err : new Error(String(err));

//     res.status(500).json({
//       message: "Failed to fetch users",
//       error: error.message,
//     });
//   }
// });

// router.post("/add-user", async (req : Request , res : Response) => {
//   try {
//     const user = await User.create(req.body);

//     res.json(user);
//   } catch (err) {
//     const error = err instanceof Error ? err : new Error(String(err));

//     res.status(500).json({
//       message: "Failed to add user",
//       error: error.message,
//     });
//   }
// });

// export default router;



import {getUsers, addUser, getUserByID, deleteUserByID, updateUserByID} from "../controllers/user.controller.js"
import {Router} from "express";

const router = Router();

router.get("/users", getUsers)
router.post("/add-user", addUser)
router.get("/user/:Eid", getUserByID)
router.delete("/user/:Eid", deleteUserByID)
router.put("/user/:Eid", updateUserByID)

export default router;