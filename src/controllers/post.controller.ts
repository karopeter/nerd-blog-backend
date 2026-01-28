import { Request, Response, NextFunction } from "express";
import Post from "../models/Post.model";
import { PaginatedResponse, IPost, QueryParams } from "../types";

export class PostController {
    // Get all posts with pagination and search 
    static async getPosts(
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> {
      try {
       const { page = 1, limit = 9, search = ''}: QueryParams = req.query;

       const pageNum = Math.max(1, Number(page));
       const limitNum = Math.min(50, Math.max(1, Number(limit)));
       const skip = (pageNum - 1) * limitNum;

       // Build search query 
       const searchQuery = search 
          ? {
            $or: [
              { title: { $regex: search, $options: 'i' } },
              { content: { $regex: search, $options: 'i' } },
              { author: { $regex: search, $options: 'i' } },
              { tags: { $regex: search, $options: 'i' } }
            ]
          }
        : {};

        // Execute queries in parallel 
        const [posts, totalItems] = await Promise.all([
         Post.find(searchQuery)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum)
            .lean()
            .exec(),
         Post.countDocuments(searchQuery)
        ]);

       const totalPages = Math.max(1, Math.ceil(totalItems / limitNum));

        const response: PaginatedResponse<IPost> = {
          data: posts,
          pagination: {
            currentPage: pageNum,
              totalPages,
              totalItems,
              itemsPerPage: limitNum,
              hasNextPage: pageNum < totalPages,
              hasPrevPage: pageNum > 1
          }
        };

        res.status(200).json(response);
      } catch (error) {
       next(error);
      } 
    }

 
    // Get Single post by ID 
    static async getPostById(
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> {
       try {
        const { id } = req.params;

        const post = await Post.findById(id);

        if (!post) {
          res.status(404).json({ message: 'Post not found' });
          return;
        }
        
        res.status(200).json(post);
       } catch (error) {
        next(error);
       }
     }


    static async createPost(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
          const imageUrls = req.files 
            ? (req.files as Express.Multer.File[]).map(file => file.path)
            : [];

          let tags = req.body.tags;
          if (typeof tags === 'string') {
            tags = tags.split(',').map((tag: string) => tag.trim()).filter(Boolean);
          }

          const postData = {
            ...req.body,
            images: imageUrls,
            coverImage: imageUrls[0] || undefined, 
            tags: tags || []
          };


          const post = await Post.create(postData);
          res.status(201).json(post);
        } catch (error) {
          next(error);
        }
    }
}