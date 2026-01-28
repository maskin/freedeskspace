import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Role } from './entities/role.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Role)
    private rolesRepository: Repository<Role>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    // Check if user with email already exists
    const existingUser = await this.usersRepository.findOne({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    const user = this.usersRepository.create(createUserDto);
    return await this.usersRepository.save(user);
  }

  async findAll(tenantId?: string): Promise<User[]> {
    const queryBuilder = this.usersRepository.createQueryBuilder('user');

    if (tenantId) {
      queryBuilder.where('user.tenantId = :tenantId', { tenantId });
    }

    return await queryBuilder.getMany();
  }

  async findOne(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ['role'],
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { email },
      relations: ['role'],
    });
  }

  async update(id: string, updateUserDto: Partial<UpdateUserDto>): Promise<User> {
    const user = await this.findOne(id);

    // Don't allow password update through this method (use AuthService for that)
    const { password, ...updateData } = updateUserDto as any;

    Object.assign(user, updateData);
    return await this.usersRepository.save(user);
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.usersRepository.remove(user);
  }

  async findDefaultRole(): Promise<Role> {
    let role = await this.rolesRepository.findOne({ where: { name: 'user' } });

    if (!role) {
      // Create default user role if it doesn't exist
      role = this.rolesRepository.create({
        name: 'user',
        description: 'Default user role',
      });
      await this.rolesRepository.save(role);
    }

    return role;
  }

  async findRoleByName(name: string): Promise<Role | null> {
    return await this.rolesRepository.findOne({ where: { name } });
  }

  async deactivateUser(id: string): Promise<User> {
    const user = await this.findOne(id);
    user.isActive = false;
    return await this.usersRepository.save(user);
  }

  async activateUser(id: string): Promise<User> {
    const user = await this.findOne(id);
    user.isActive = true;
    return await this.usersRepository.save(user);
  }
}
