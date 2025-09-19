import { Controller, Get, Post, Put, Param, Body, NotFoundException, Request, UseGuards } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post as PostSchema, PostDocument } from './post.schema';
import { CreatePostDto } from './post.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(@InjectModel('Post') private postModel: Model<PostDocument>,
    private postsService: PostsService
  ) { }

  @Get()
  async getAllPosts() {
    return this.postModel.find().sort({ createdAt: -1 }).exec();
  }

  @Get('user/:username')
  async getPostsByUser(@Param('username') username: string) {
    return this.postModel
      .find({ username })
      .sort({ createdAt: -1 })
      .exec();
  }

  @Get('feed')
  @UseGuards(JwtAuthGuard)
  async getFeed(@Request() req) {
    const user = { username: req.user.username };
    return this.postsService.getFeed(user);
  }

  @Post()
  async createPost(@Body() createPostDto: CreatePostDto) {
    const newPost = new this.postModel({
      ...createPostDto,
      likes: 0,
      comments: [],
      likedBy: [],
    });
    return await newPost.save();
  }

  @Put(':id/like')
  @UseGuards(JwtAuthGuard)
  async likePost(@Param('id') id: string, @Request() req) {
    const post = await this.postModel.findById(id).exec();
    if (!post) throw new NotFoundException('Пост не найден');

    const username = req.user.username;
    if (post.likedBy.includes(username)) {
      post.likes = Math.max(0, post.likes - 1);
      post.likedBy = post.likedBy.filter(u => u !== username);
    } else {
      post.likes += 1;
      post.likedBy.push(username);
    }

    return await post.save();
  }

  @Post(':id/comment')
  async addComment(
    @Param('id') id: string,
    @Body('comment') comment: string,
  ) {
    const post = await this.postModel.findById(id).exec();
    if (!post) {
      throw new NotFoundException('Пост не найден');
    }
    post.comments.push(comment);
    return await this.postModel.findByIdAndUpdate(id, post, { new: true }).exec();
  }
}