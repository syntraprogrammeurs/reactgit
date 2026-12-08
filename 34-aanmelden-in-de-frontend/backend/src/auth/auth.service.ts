import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { UsersRepository } from '../users/users.repository.js';
import type { UserWithRole } from '../users/users.repository.js';
import type { AuthResponse, AuthUser, JwtPayload } from './auth.types.js';
import type { LoginDto } from './dto/login.dto.js';
import type { RegisterDto } from './dto/register.dto.js';

function toAuthUser(user: UserWithRole): AuthUser {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role.name,
  };
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponse> {
    const email = dto.email.toLowerCase();

    if ((await this.usersRepository.findByEmail(email)) !== null) {
      throw new ConflictException('Er bestaat al een account met dit e-mailadres.');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.usersRepository.createCustomer({
      email,
      fullName: dto.fullName,
      passwordHash,
    });

    return this.createResponse(user);
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.usersRepository.findByEmail(dto.email.toLowerCase());

    // Dezelfde melding bij een onbekend e-mailadres en bij een fout wachtwoord:
    // zo verklappen we niet welke e-mailadressen een account hebben.
    if (
      user === null ||
      !(await bcrypt.compare(dto.password, user.passwordHash))
    ) {
      throw new UnauthorizedException('E-mailadres of wachtwoord is onjuist.');
    }

    return this.createResponse(user);
  }

  async getProfile(userId: number): Promise<AuthUser> {
    const user = await this.usersRepository.findById(userId);

    if (user === null) {
      throw new UnauthorizedException('Deze gebruiker bestaat niet meer.');
    }

    return toAuthUser(user);
  }

  private async createResponse(user: UserWithRole): Promise<AuthResponse> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role.name,
    };

    return {
      accessToken: await this.jwtService.signAsync(payload),
      user: toAuthUser(user),
    };
  }
}
