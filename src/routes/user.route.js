import { Router } from "express";
import {registerUser, loginUser, logoutUser, refreshAccessToken, changeCurrentPassword, updateAccountDetails, getCurrentUser} from '../controllers/user.controller.js';
import { upload } from "../middlewares/multer.middleware.js"; 
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1,

        },
        {
            name: "coverImage",
            maxCount: 1
        }
    ])
    , registerUser)


router.route("/login").post(loginUser)
router.route("/logout").post(verifyJWT, logoutUser)

router.route("/refreshAccessToken").post(refreshAccessToken)

router.route("/change-password").patch(verifyJWT, changeCurrentPassword)
router.route("/change-account-details").patch(verifyJWT, updateAccountDetails)

router.route("/get-current-user").get(verifyJWT, getCurrentUser)

export default router