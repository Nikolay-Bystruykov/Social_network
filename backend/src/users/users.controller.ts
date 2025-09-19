import { Controller, Get, NotFoundException, Param, Query, Post, Body} from '@nestjs/common';
import { UsersService } from './users.service';


@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get('search')
  async search(@Query('q') query: string) {
    if (!query || query.trim().length < 2) {
      return [];
    }
    return this.usersService.search(query.trim().toLowerCase());
  }

  @Get(':username')
  async getProfile(@Param('username') username: string) {
  const user = await this.usersService.findByUsername(username);
  if (!user) {
    throw new NotFoundException('Пользователь не найден');
  }
  return user;
} 

  @Post('follow/:username')
  async follow(
    @Param('username') targetUsername: string,
    @Body() body: { followerUsername: string }
  ) {
    return this.usersService.followUser(body.followerUsername, targetUsername);
  }

  @Post('unfollow/:username')
  async unfollow(
    @Param('username') targetUsername: string,
    @Body() body: { followerUsername: string }
  ) {
    return this.usersService.unfollowUser(body.followerUsername, targetUsername);
  }
}