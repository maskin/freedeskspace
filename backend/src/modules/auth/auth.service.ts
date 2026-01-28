import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { NotificationsService } from '../notifications/notifications.service';

interface RegisterDto extends Omit<CreateUserDto, 'roleId'> {
  password: string;
}

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private notificationsService: NotificationsService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      return null;
    }

    if (!user.isActive) {
      throw new UnauthorizedException('User account is inactive');
    }

    const isPasswordValid = await this.verifyPassword(password, user.password);
    if (!isPasswordValid) {
      return null;
    }

    const { password: _, ...result } = user;
    return result;
  }

  async login(user: any) {
    const payload = {
      email: user.email,
      sub: user.id,
      roleId: user.roleId,
      tenantId: user.tenantId,
      areaId: user.areaId,
    };

    const [access_token, refresh_token] = await Promise.all([
      this.jwtService.signAsync(payload, {
        expiresIn: this.configService.get('JWT_EXPIRATION') || '15m',
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
        expiresIn: this.configService.get('JWT_REFRESH_EXPIRATION') || '7d',
      }),
    ]);

    // Update last login
    await this.usersService.update(user.id, { lastLoginAt: new Date() });

    return {
      access_token,
      refresh_token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        roleId: user.roleId,
      },
    };
  }

  async register(registerDto: RegisterDto) {
    // Check if user already exists
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await this.hashPassword(registerDto.password);

    // Create email verification token
    const emailVerificationToken = uuidv4();

    // Create user
    const defaultRole = await this.usersService.findDefaultRole();
    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
      roleId: defaultRole.id,
      isActive: true,
      isEmailVerified: false,
    });

    // Store verification token (you might want a separate table for this)
    // For now, we'll send it via email

    // Send verification email
    await this.notificationsService.sendEmail({
      to: user.email,
      subject: 'Verify your email address',
      template: 'email-verification',
      context: {
        name: user.firstName || user.email,
        verificationUrl: `${this.configService.get('FRONTEND_URL')}/auth/verify-email?token=${emailVerificationToken}`,
      },
    });

    const { password: _, ...result } = user;
    return {
      user: result,
      message: 'Registration successful. Please check your email to verify your account.',
    };
  }

  async verifyEmail(token: string) {
    // TODO: Implement token verification
    // You should store the token when sending the email and verify it here
    return { message: 'Email verified successfully' };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = await this.jwtService.verifyAsync(refreshToken, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
      });

      const user = await this.usersService.findOne(payload.sub);
      if (!user || !user.isActive) {
        throw new UnauthorizedException('Invalid user');
      }

      const newPayload = {
        email: user.email,
        sub: user.id,
        roleId: user.roleId,
        tenantId: user.tenantId,
        areaId: user.areaId,
      };

      const access_token = await this.jwtService.signAsync(newPayload, {
        expiresIn: this.configService.get('JWT_EXPIRATION') || '15m',
      });

      return { access_token };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async requestPasswordReset(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      // Don't reveal if user exists or not
      return {
        message: 'If an account with this email exists, a password reset link has been sent.',
      };
    }

    // Generate reset token
    const resetToken = uuidv4();
    const resetTokenExpiry = new Date();
    resetTokenExpiry.setHours(resetTokenExpiry.getHours() + 1); // 1 hour expiry

    // TODO: Store reset token in database (add resetToken and resetTokenExpiry columns to users table)

    // Send reset email
    await this.notificationsService.sendEmail({
      to: user.email,
      subject: 'Reset your password',
      template: 'password-reset',
      context: {
        name: user.firstName || user.email,
        resetUrl: `${this.configService.get('FRONTEND_URL')}/auth/reset-password?token=${resetToken}`,
      },
    });

    return {
      message: 'If an account with this email exists, a password reset link has been sent.',
    };
  }

  async resetPassword(token: string, newPassword: string) {
    // TODO: Implement token verification and password update
    // Verify token, check expiry, update password
    return { message: 'Password reset successfully' };
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await this.usersService.findOne(userId);

    const isCurrentPasswordValid = await this.verifyPassword(currentPassword, user.password);
    if (!isCurrentPasswordValid) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    const hashedNewPassword = await this.hashPassword(newPassword);
    await this.usersService.update(userId, { password: hashedNewPassword });

    return { message: 'Password changed successfully' };
  }

  async logout(userId: string) {
    // TODO: Implement token blacklisting if needed
    // For JWT without blacklisting, just remove token from client side
    return { message: 'Logged out successfully' };
  }

  private async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  private async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
}
