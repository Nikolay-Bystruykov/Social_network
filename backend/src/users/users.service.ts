import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel('User') private userModel: Model<UserDocument>) {}

  async create(user: User): Promise<UserDocument> {
    const newUser = new this.userModel(user);
    return newUser.save();
  }

  async findOne(identifier: string): Promise<UserDocument | null> {
    return this.userModel.findOne({
      $or: [{ username: identifier }, { email: identifier }],
    }).exec();
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async findByUsername(username: string): Promise<UserDocument | null> {
    return this.userModel
      .findOne({ username: new RegExp(`^${username}$`, 'i') })
      .select('username followers following')
      .exec();
  }

  async findAll(): Promise<UserDocument[]> {
    return this.userModel.find().exec();
  }

  async search(query: string): Promise<UserDocument[]> {
    return this.userModel
      .find({
        $or: [
          { username: { $regex: query, $options: 'i' } },
          { email: { $regex: query, $options: 'i' } },
        ],
      })
      .select('username email')
      .limit(10)
      .exec();
  }

  async followUser(followerUsername: string, targetUsername: string): Promise<string> {
  const follower = await this.userModel.findOne({ username: followerUsername }).exec();
  const target = await this.userModel.findOne({ username: targetUsername }).exec();

  if (!target) {
    throw new NotFoundException('Пользователь не найден');
  }

  if (!follower) {
    throw new NotFoundException('Вы не авторизованы');
  }

  const followers = target.followers || [];

  if (followers.includes(followerUsername)) {
    throw new BadRequestException('Вы уже подписаны');
  }

  await this.userModel.updateOne(
    { username: followerUsername },
    { $push: { following: targetUsername } },
  );

  await this.userModel.updateOne(
    { username: targetUsername },
    { $push: { followers: followerUsername } },
  );

  return `Вы подписались на ${targetUsername}`;
}

async unfollowUser(followerUsername: string, targetUsername: string): Promise<string> {
  await this.userModel.updateOne(
    { username: followerUsername },
    { $pull: { following: targetUsername } },
  );

  await this.userModel.updateOne(
    { username: targetUsername },
    { $pull: { followers: followerUsername } },
  );

  return `Вы отписались от ${targetUsername}`;
}

}