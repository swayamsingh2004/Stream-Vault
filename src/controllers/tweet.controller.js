import mongoose, { isValidObjectId } from "mongoose"
import {Tweet} from "../models/tweet.model.js"
import {User} from "../models/user.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import { application } from "express"

const createTweet = asyncHandler(async (req, res) => {
    const {content}=req.body
    if(!content || content.trim() === ""){
        throw new ApiError(400,"Tweet content not avaiable")
    }
    const currentuser=req.user;
    if(!currentuser){
        throw new ApiError(400,"User Not avaiable")
    }
    const tweet= await Tweet.create({
        content:content.trim(),
        owner:currentuser._id


    })
    return res.status(200).json(new ApiResponse(201,tweet,"tweet created successfully"))






    //TODO: create tweet
})

const getUserTweets = asyncHandler(async (req, res) => {
    
    let userId;

    if (req.params.userId) {
    userId = req.params.userId;   
        } else if (req.user) {
    userId = req.user._id;        
        }

if (!userId) {
    throw new ApiError(400, "UserId is required");
}
    if(req.params.userId){
        if(!mongoose.Types.ObjectId.isValid(userId)){
            throw new ApiError(400,"User is not valid")
        }
    }

   const page = 1;
const limit = 10;

const tweets = await Tweet
    .find({ owner: userId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

    return res.status(200).json(new ApiResponse(200,tweets,"tweets fetched"))





    // TODO: get user tweets
})

const updateTweet = asyncHandler(async (req, res) => {
    const {newdata}=req.body
    const tweetid=req.params.tweetId
    if(!tweetid){
        throw new ApiError(400,"Tweet id not found")
    }else{
        if(!mongoose.Types.ObjectId.isValid(tweetid)){
            throw new ApiError(400,"TweetId is not valid")
        }
    }

    if(!newdata || newdata.trim()==''){
         throw new ApiError(400,"Content is required")
    }
    const tweet=await Tweet.findById(tweetid)
    if(!tweet){
        throw new ApiError(400,"Tweet not found")
    }
     if(tweet.owner.toString()!==req.user._id.toString()){
        throw new ApiError(403,"not authorised to change it")
     }
     tweet.content=newdata.trim()
     await tweet.save()
     return res.status(200).json(new ApiResponse(200,tweet,"tweet updated sucessfully"))
    



    //TODO: update tweet
})

const deleteTweet = asyncHandler(async (req, res) => {
    const tweetid=req.params.tweetid
    if(!tweetid){

        throw new ApiError(404,"Tweet id not found")
    }
    if(!mongoose.Types.ObjectId.isValid(tweetid)){
        throw new ApiError(403,"Not a valid tweet id")
    }
    const tweet=await Tweet.findById(tweetid)
    if (!tweet) {
    throw new ApiError(404, "Tweet not found");
}
    if(tweet.owner.toString()!==req.user._id.toString()){
        throw new ApiError(403,"you are not authorised")
    }
    await tweet.deleteOne()
    return res.status(200).json(new ApiResponse(200,null,"Tweet deleted successfully"))
    //TODO: delete tweet
})

export {
    createTweet,
    getUserTweets,
    updateTweet,
    deleteTweet
}