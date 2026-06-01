import Post from '../models/Post.js'
import slugify from 'slugify'

export const getAllPosts = async (req, res) => {
    try {
        const { keyword, tag, status,  } = req.query 
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 10
        const query = {
            ...(keyword && { title: { $regex: keyword, $options: 'i' } }),
            ...(tag && { tags: { $in: [tag] } }),
            ...(status && { status }),
        }
        const posts = await Post.find(query).skip((page - 1) * limit).limit(limit)
        res.status(200).json(posts)
}catch (error) {
    res.status(500).json({ message: error.message })
    }
}

export const createPost = async (req, res) => {
    const { title, content, tags, slug, status } = req.body
    const coverImage = req.file ? req.file.path : null
    try { 
        const newPost = new Post({
            title,
            content,
            tags,
            slug: slug || slugify(title, { lower: true }),
            coverImage,
            status
        })
        await newPost.save()
        res.status(201).json(newPost)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getPost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)
        if (!post) return res.status(404).json({ message: 'Post not found' })
        res.status(200).json(post)
    } catch (error) {
        res.status(500).json({ message: error.message })
}}

export const updatePost = async (req, res) => {
    try {
        const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!updatedPost) return res.status(404).json({ message: 'Post not found' })
        res.status(200).json(updatedPost)
    } catch (error) {
        res.status(500).json({ message: error.message })
}}

export const deletePost = async (req, res) => {
    try {
        const deletedPost = await Post.findByIdAndDelete(req.params.id)
        if (!deletedPost) return res.status(404).json({ message: 'Post not found' })
        res.status(200).json({ message: 'Post deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}