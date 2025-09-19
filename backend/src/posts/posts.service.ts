import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './post.schema';
import { UsersService } from '../users/users.service';

@Injectable()
export class PostsService {
  constructor(@InjectModel('Post') private postModel: Model<PostDocument>,
  private usersService: UsersService 
  ) {}

  async create(post: any): Promise<PostDocument> {
  const newPost = new this.postModel({
    username: post.username,
    description: post.description,
    image: post.image,
    video: post.video,
  });

  try {
    return await newPost.save();
  } catch (error) {
    console.error('Ошибка валидации:', error.message);
    console.error('Поля:', newPost.toObject());
    throw error;
  }
}

  async findAll(): Promise<PostDocument[]> {
    return this.postModel.find().sort({ createdAt: -1 }).exec();
  }

  async findByUsername(username: string): Promise<PostDocument[]> {
    return this.postModel
      .find({ username })
      .sort({ createdAt: -1 })
      .exec();
  }

  async getFeed(user: { username: string }): Promise<PostDocument[]> {
    const currentUser = await this.usersService.findByUsername(user.username);
    if (!currentUser) return [];

    const following = currentUser.following || [];

    return this.postModel
      .find({ username: { $in: following } })
      .sort({ createdAt: -1 })
      .exec();
  }
}