import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();

import videoRouter from './routes/video.routes.js'
import tweetRouter from './routes/tweet.routes.js'
import subscriberRouter from './routes/subscription.routes.js'
import playlistRouter from './routes/playlist.routes.js'
import likeRouter from './routes/like.routes.js'
import healthcheck from "./routes/healthcheck.routes.js"
import dashboard from "./routes/dashboard.routes.js"
import comment from "./routes/comment.routes.js"


app.use(cors({
    origin: function (origin, callback) {
        callback(null, true);
    },
    credentials: true,
}))

app.use(express.json({ limit: "16kb" }))
app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use(express.static("public"))
app.use(cookieParser())

import userRouter from './routes/user.routes.js'
app.use("/api/v1/users",      userRouter)
app.use("/api/v1/video",      videoRouter)
app.use("/api/v1/tweet",      tweetRouter)
app.use("/api/v1/subscriber", subscriberRouter)
app.use("/api/v1/playlist",   playlistRouter)
app.use("/api/v1/like",       likeRouter)
app.use("/api/v1/healthcheck", healthcheck)
app.use("/api/v1/dashboard",  dashboard)
app.use("/api/v1/comment",    comment)

export { app };