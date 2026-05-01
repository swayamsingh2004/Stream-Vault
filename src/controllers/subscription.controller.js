import mongoose, {isValidObjectId} from "mongoose"
import {User} from "../models/user.model.js"
import { Subscription } from "../models/subscription.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"


const toggleSubscription = asyncHandler(async (req, res) => {
    const {channelId} = req.params
    if(!channelId){
        throw new ApiError(404,"Channel id not found")
    }
    if(!isValidObjectId(channelId)){
        throw new ApiError(403,"Not a valid channel id")
    }
    const userId=req.user._id
    if(userId.toString()===channelId.toString()){
        throw new ApiError(403,"Self subscription is not allowed")
    }
    const existingsub=await Subscription.findOne({
        subscriber:userId,
        channel:channelId
    })
    let message;
    if(existingsub){
        await Subscription.deleteOne({ _id: existingsub._id });
        message = "Unsubscribed";

    }else{
        await Subscription.create({
    subscriber: userId,
    channel: channelId
}); message="Subscribed"
    }
    return res.status(200).json(new ApiResponse(200,null,message))
    // TODO: toggle subscription
})

// controller to return subscriber list of a channel
const getUserChannelSubscribers = asyncHandler(async (req, res) => {
    const {channelId} = req.params
    if(!channelId){
        throw new ApiError(404,"Channel id not found")
    }
    if(!isValidObjectId(channelId)){
        throw new ApiError(403,"Not a valid channel id")
    }
    const userwhosubscribed= await Subscription.find({ channel: channelId }).populate("subscriber","username avatar")
    const count = await Subscription.countDocuments({ channel: channelId });
    return res.status(200).json(new ApiResponse (200,{userwhosubscribed,count},"list of people who subscribed"))
})

// controller to return channel list to which user has subscribed
const getSubscribedChannels = asyncHandler(async (req, res) => {
    const userId = req.user._id;  

    const subscriptions = await Subscription.find({
        subscriber: userId
    }).populate("channel", "username email");

    return res.status(200).json(
        new ApiResponse(200, subscriptions, "Subscribed channels fetched")
    );
});

export {
    toggleSubscription,
    getUserChannelSubscribers,
    getSubscribedChannels
}