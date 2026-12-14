import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import mongoose, { isValidObjectId } from "mongoose";
import { Subscription } from "../model/subscription.mode.js";



const toggleSubscription = asyncHandler(
    async(req, res)=>{
        /*
        1.req.user._id
        2. channelId
        3. channelid , ami user - >subscribe? 
        4. if - > no - > subscribe
        5. if - >yes - >unsubscribe
        */

        const {channelId} = req.params

        if(!channelId){
            throw new ApiError(400, "channelId is required"); 
        }

        if(!isValidObjectId(channelId)){
            throw new ApiError(500, "malformated channelId"); 
        }

        const subscriberExists = await Subscription.aggregate([
            {
                $match:{
                    subscriber: new mongoose.Types.ObjectId(`${req.user._id}`),
                    channel: new mongoose.Types.ObjectId(`${channelId}`)
                }
            }
        ])

        console.log(subscriberExists);


        if(subscriberExists.length == 0){
            // subscribe
            const newSubscription = await Subscription.create({
                subscriber: req.user._id,
                channel: channelId
            })

            if(!newSubscription){
                throw new ApiError(500, "error while creationg subscription")
            }

            return res
            .status(201)
            .json(
                new ApiResponse(201, newSubscription, "successfully subscribed")
            )
        }

        else{
            // unsubscribe

            const rmSubscription = await Subscription.findByIdAndDelete(subscriberExists[0]._id); // remove

            if(!rmSubscription){
                throw new ApiError(500, "error while unsubscribing")
            }

            return res
            .status(200)
            .json(
                new ApiResponse(200, [], "successfully unsubscribed")
            )
        }
        
    }
)


const getUserChannelSubscribers = asyncHandler(
    async(req, res)=>{

    }
)


const getSubscribedChannels = asyncHandler(
    async(req, res)=>{

    }
)


export {toggleSubscription, getSubscribedChannels, getUserChannelSubscribers}