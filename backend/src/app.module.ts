import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { UsersModule } from './users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './auth/jwt.strategy';
import { PostsModule } from './posts/posts.module';
import { PostsController } from './posts/posts.controller';
import { PostSchema } from './posts/post.schema';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/socialnetwork'),
    UsersModule,
    PostsModule,
    JwtModule.register({
      secret: 'secret_key',
      signOptions: { expiresIn: '60m' },
    }),
  ],
  controllers: [AuthController, PostsController],
  providers: [AuthService, JwtStrategy],
})
export class AppModule {}