import { Router } from 'express';
import { PostController } from '../controllers/post.controller';
import { upload } from '../middleware/upload.middleware';

const router = Router();

// Get all posts with pagination and search
router.get('/', PostController.getPosts);

// Get single post by ID
router.get('/:id', PostController.getPostById);

// Create new post with image upload (max 5 images)
router.post('/', upload.array('images', 5), PostController.createPost);

export default router;