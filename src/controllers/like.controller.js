import mongoose, {isValidObjectId} from "mongoose"
import {Like} from "../models/like.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"

const toggleVideoLike = asyncHandler(async (req, res) => {
    const { videoId } = req.params;

    if (!videoId) {
        throw new ApiError(400, "Video id is required");
    }

    if (!isValidObjectId(videoId)) {
        throw new ApiError(400, "Invalid video id");
    }

    const userId = req.user._id;

    const existingLike = await Like.findOne({
        likedBy: userId,
        video: videoId
    });

    let message;

    if (existingLike) {
        await Like.deleteOne({ _id: existingLike._id });
        message = "Unliked";
    } else {
        await Like.create({
            likedBy: userId,
            video: videoId
        });
        message = "Liked";
    }

    const count = await Like.countDocuments({ video: videoId });

    return res.status(200).json(
        new ApiResponse(200, { count }, message)
    );
});

const toggleCommentLike = asyncHandler(async (req, res) => {
    const { commentId } = req.params;

    if (!commentId) {
        throw new ApiError(400, "Comment id is required");
    }

    if (!isValidObjectId(commentId)) {
        throw new ApiError(400, "Invalid comment id");
    }

    const userId = req.user._id;

    const existingLike = await Like.findOne({
        likedBy: userId,
        comment: commentId
    });

    let message;

    if (existingLike) {
        await Like.deleteOne({ _id: existingLike._id });
        message = "Unliked";
    } else {
        await Like.create({
            likedBy: userId,
            comment: commentId
        });
        message = "Liked";
    }

    const count = await Like.countDocuments({ comment: commentId });

    return res.status(200).json(
        new ApiResponse(200, { count }, message)
    );
});
const toggleTweetLike = asyncHandler(async (req, res) => {
    const { tweetId } = req.params;

    if (!tweetId) {
        throw new ApiError(400, "Tweet id is required");
    }

    if (!isValidObjectId(tweetId)) {
        throw new ApiError(400, "Invalid tweet id");
    }

    const userId = req.user._id;

    const existingLike = await Like.findOne({
        likedBy: userId,
        tweet: tweetId
    });

    let message;

    if (existingLike) {
        await Like.deleteOne({ _id: existingLike._id });
        message = "Unliked";
    } else {
        await Like.create({
            likedBy: userId,
            tweet: tweetId
        });
        message = "Liked";
    }

    const count = await Like.countDocuments({ tweet: tweetId });

    return res.status(200).json(
        new ApiResponse(200, { count }, message)
    );
});

const getLikedVideos = asyncHandler(async (req, res) => {
    const userId = req.user._id;

    const likes = await Like
        .find({
            likedBy: userId,
            video: { $ne: null }
        })
        .populate("video")
        .sort({ createdAt: -1 });

    const videos = likes.map(like => like.video);

    return res.status(200).json(
        new ApiResponse(200, videos, "Liked videos fetched successfully")
    );
});

export {
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike,
    getLikedVideos
}