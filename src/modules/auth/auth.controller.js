import { Router } from "express";
import { signup ,Login, getUserById } from "./auth.service.js";
import { SuccessResponce } from "../../common/utils/responce/success.responce.js";
import { auth } from "../../middleware/auth.js";
const router = Router();

router.post("/signup", async (req, res) => {
  let addedUser = await signup(req.body);
  return SuccessResponce({
    res,
    message: "user added",
    status: 201,
    data: addedUser,
  });
});



router.post("/Login", async (req, res) => {
  let LoginUser = await Login(req.body , `${req.protocol}://${req.host}`);
  return SuccessResponce({res , message :"user Login succesfully" , status : 200 , data : LoginUser})
});




router.get("/get-by-id" , auth , async (req,res) => {
  let user = await getUserById(req.userId)
    res.json(user)
});




export default router;
