import { Types } from "mongoose";

export interface IPost {
    _id?: Types.ObjectId;
    title: string;
    content: string;
    author: string;
    excerpt: string;
    coverImage?: string
    images?: string[]; 
    tags: string[];
    createdAt?: Date;
    updatedAt?: Date;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
        itemsPerPage: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

export interface QueryParams {
    page?: number;
    limit?: number;
    search?: string;
}