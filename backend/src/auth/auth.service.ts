import { Injectable, UnauthorizedException } from '@nestjs/common'; // ✅ Добавь UnauthorizedException
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(data: { username: string; email: string; password: string }) {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return this.usersService.create({ ...data, password: hashedPassword });
}

  async login(data: { identifier: string; password: string }) {
  if (!data) {
    throw new UnauthorizedException('Данные не указаны');
  }
  
  const { identifier, password } = data;

  if (!identifier || !password) {
    throw new UnauthorizedException('Логин и пароль обязательны');
  }

  const trimmedIdentifier = identifier.trim();

  const user = await this.usersService.findOne(trimmedIdentifier);
  if (!user) {
    throw new UnauthorizedException('Неверные данные для входа');
  }

  const isMatch = await bcrypt.compare(data.password, user.password);
  
if (!isMatch) {
  throw new UnauthorizedException('Неверный пароль');
}

  const payload = { username: user.username, sub: user._id };
  return { access_token: this.jwtService.sign(payload) };
}
}