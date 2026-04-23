import Post from '../model/post.js';
const createPost = async (req, res)=> {
    try{
        const { userId, content , createdAt, updatedAt} = req.body;
        const newPost = await Post.create({userId, content, createdAt, updatedAt});
        res.status(201).json({message: "Post created successfully", post: newPost});
    } catch (err){
        res.status(500).json({message: "Failed to create post", error: err.message});
    }
}
const getAllPosts = async (req, res)=> {
    try{
        const posts = await Post.find();
        res.status(200).json({message: "Posts fetched successfully", posts: posts});
    } catch (err){
        res.status(500).json({message: "Failed to fetch posts", error: err.message});
    }
}
export { createPost, getAllPosts };