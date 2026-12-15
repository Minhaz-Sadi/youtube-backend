import express from 'express';
import cors from 'cors';
import userRouter from "./routes/user.route.js"
import videoRouter  from "./routes/video.route.js"
import subscriptionRouter  from "./routes/subscription.route.js";
import commentRouter  from "./routes/comment.route.js";
import likeRouter from "./routes/like.route.js"
import cookieParser from "cookie-parser"

const app = express();
app.use(cors({
    origin: process.env.CORS_ORIGIN, // all can req server if set *
    credentials: true // client can info/token pass in server
})) 

app.use(cookieParser())

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))

// users ---> Router

// localhost:3000/api/v1/users/register
app.use("/api/v1/users", userRouter)
app.use("/api/v1/video", videoRouter)
app.use("/api/v1/subscription", subscriptionRouter)
app.use("/api/v1/comment", commentRouter)
app.use("/api/v1/like", likeRouter)

// use for error handle
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message,
    })
})

export default app