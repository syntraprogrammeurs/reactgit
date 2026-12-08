import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

// Gebruik: @Roles('admin') boven een controller of methode.
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
