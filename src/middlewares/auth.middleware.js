import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import jwt from "jsonwebtoken"
import { User } from "../model/user.model.js";




export const verifyJWT = asyncHandler(
    async(req, res, next)=> {
        const token = req.cookies?.access_token || req.header("Authorization")?.replace("Bearer ", "")
        console.log(token);
        

        if(!token){
            throw new ApiError(401, "Unauthorized request")
        }


        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

        // decodedToken--> _id, username, fullName, email
        console.log(decodedToken);
        
       const user = await User.findById(decodedToken?._id).select("-password -refreshToken");
        console.log(user);
        
       if(!user){
            throw new ApiError(401, "Invalid Access Token")
        }


        req.user = user;  // we add a new object in req
        next();
       
    }
)