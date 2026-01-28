import mongoose, { Schema, HydratedDocument} from "mongoose";
import { IPost } from "../types";

export type IPostDocument = HydratedDocument<IPost>;

const PostSchema: Schema = new Schema(
    {
     title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxLength: [200, 'Title cannot exceed 200 characters']
     },
     content: {
        type: String,
        required: [true, 'Content is required']
     },
     author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true
     },
     excerpt: {
      type: String,
      required: [true, 'Excerpt is required'],
      maxlength: [300, 'Excerpt cannot exceed 300 characters']
     },
     images: {
      type:  [String],
      default: [],
     },
     coverImage: {
       type: String,
     },
     tags: {
      type: [String],
      default: []
     }
    },
    {
     timestamps: true,
     toJSON: { virtuals: true },
     toObject: { virtuals: true }
    }
);

// Virtual to get first image as coverImage for backward compatibility 
PostSchema.virtual('mainImage').get(function(this: IPostDocument) {
  return this.images && this.images.length > 0 
    ? this.images[0] 
    : this.coverImage;
});

PostSchema.pre('save', function(this: IPostDocument, next) {
  if (this.images && this.images.length > 0 && !this.coverImage) {
    this.coverImage = this.images[0];
  }
  //next();
});

// Create text index for search functionality
PostSchema.index({ title: 'text', content: 'text', author: 'text' });

export default mongoose.model<IPostDocument>('Post', PostSchema);