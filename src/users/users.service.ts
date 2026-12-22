import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { hash } from 'bcryptjs';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User, UserDocument } from './entities/user.entity.js';

const SALT_ROUNDS = 12;
const MONGO_DUPLICATE_KEY = 11000;

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}

  async register(createUserDto: CreateUserDto) {
    const { password, ...profile } = createUserDto;

    if (await this.userModel.exists({ email: profile.email })) {
      throw new ConflictException('Email is already registered');
    }

    try {
      const user = await this.userModel.create({
        ...profile,
        password: await hash(password, SALT_ROUNDS),
      });
      return this.toResponse(user);
    } catch (error) {
      // Two simultaneous requests can both pass the check above; the unique
      // index on email rejects the second one.
      if ((error as { code?: unknown }).code === MONGO_DUPLICATE_KEY) {
        throw new ConflictException('Email is already registered');
      }
      throw error;
    }
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  private toResponse(user: UserDocument) {
    return {
      id: user.id as string,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      email: user.email,
      address: user.address,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
