import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { RequestWithUser } from './auth.guard.js';
import { ROLES_KEY } from './roles.decorator.js';

// Controleert of de aangemelde gebruiker een van de vereiste rollen heeft.
// Gebruik deze guard altijd na AuthGuard.
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[] | undefined>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (requiredRoles === undefined || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestWithUser>();

    if (!requiredRoles.includes(request.user.role)) {
      throw new ForbiddenException('Je hebt geen toestemming voor deze actie.');
    }

    return true;
  }
}
