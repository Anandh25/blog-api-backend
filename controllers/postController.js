const Post = require("../models/postModel");

exports.createPost = async (req, res) => {
  try {
    const post = await Post.create({
      title: req.body.title,
      content: req.body.content,
      author: req.user._id,
    });
    res.status(201).json({
      status: "success",
      message: "Post created Successfully",
    });
  } catch (error) {
    console.log("fail");
    console.log(error.message);
  }
};

exports.getAllPosts = async (req, res) => {
  try {
    // 1️⃣ Pagination values
    const page = req.query.page || 1;
    const limit = req.query.limit || 5;

    // 2️⃣ Skip calculation
    const skip = (page - 1) * limit;

    // 3️⃣ Search query
    const search = req.query.search || "";

    const posts = await Post.find({
      $or: [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ],
    })
      .populate("author", "name email")
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      status: "success",
      results: posts.length,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "name email",
    );
    res.status(200).json({
      status: "success",
      data: post,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.updatePost = async (req, res) => {
  try {
    // 1. Find Post
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        status: "fail",
        message: "Psot not found",
      });
    }

    // 2. Check if logged-in user is author
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: "fail",
        message: "You are not allowed to update this post",
      });
    }

    // 3. Update Post

    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;

    await post.save();

    res.status(200).json({
      status: "success",
      message: "Post updated successfully",
      data: post,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.deletePost = async (req, res) => {
  try {
    // 1. Find post
    const post = await post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        status: "fail",
        message: "Post not found",
      });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: "fail",
        message: "You cannot delete this post",
      });
    }

    await post.deleteOne();

    res.status(200).json({
      status: "success",
      message: "Post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "error.message",
    });
  }
};
