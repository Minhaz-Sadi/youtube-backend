import { Router } from "express";
import {registerUser, loginUser, logoutUser, refreshAccessToken, changeCurrentPassword,
     updateAccountDetails, getCurrentUser, UpdateUserAvatar, UpdateUserCoverImage} from '../controllers/user.controller.js';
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

router.route("/update-avatar").patch(verifyJWT, upload.single("avatar"), UpdateUserAvatar); // this sigle avatar send middleware for upload cloudinary
router.route("/update-cover-image").patch(verifyJWT, upload.single("coverImage"), UpdateUserCoverImage); // this sigle avatar send middleware for upload cloudinary

export default router