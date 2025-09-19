// import { Controller, Post, Body, Get, Param } from '@nestjs/common';
// import { Comment } from './comment.entity';

// @Controller('comments')
// export class CommentsController {
//   private comments: Comment[] = [];

//   @Get(':postId')
//   getCommentsByPostId(@Param('postId') postId: string): Comment[] {
//     return this.comments.filter(c => c.postId === Number(postId));
//   }

//   @Post()
//   addComment(@Body() comment: Comment): Comment {
//     this.comments.push(comment);
//     return comment;
//   }
// }