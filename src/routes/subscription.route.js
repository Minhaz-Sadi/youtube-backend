import { Router } from "express";
import { toggleSubscription, getUserChannelSubscribers, getSubscribedChannels } from "../controllers/subscription.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(verifyJWT)

router.route("/toggleSubscription/:channelId").post(toggleSubscription)
router.route("/getUserChannelSubscribers/:channelId").get(getUserChannelSubscribers)
router.route("/getSubscribedChannels/:subscriberId").get(getSubscribedChannels)



export default router