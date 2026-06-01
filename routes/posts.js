import express from 'express'
import { getAllPosts, createPost, getPost, updatePost, deletePost } from '../controllers/postController.js'
import upload from '../middleware/upload.js'

const router = express.Router()

router.get('/', getAllPosts)
router.post('/', upload.single('coverImage'), createPost)
router.get('/:id', getPost)
router.put('/:id', updatePost)
router.delete('/:id', deletePost)

export default router