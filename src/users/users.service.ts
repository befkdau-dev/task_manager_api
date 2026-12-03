import { Injectable, OnModuleInit } from '@nestjs/common';
import { Users } from './user.entity.js';
import * as argon2 from 'argon2';

@Injectable()
export class UsersService implements OnModuleInit {
  private users: Users[];
  private nextId: 1;
  async onModuleInit() {
    this.users.push({
      id: this.nextId++,
      email: 'admin@example.com',
      passwordHash: await argon2.hash('admin12345'),
      roles: ['admin', 'user'],
    });
  }

  async findByEmail(email: string): Promise<Users | null> {
    return this.users.find((u) => u.email === email) ?? null;
  }
  async create(data: { email: string; passwordHash: string }): Promise<Users> {
    const user: Users = {
      id: this.nextId++,
      email: data.email,
      passwordHash: data.passwordHash,
      roles: ['user'],
    };
    this.users.push(user);
    return user;
  }
}
