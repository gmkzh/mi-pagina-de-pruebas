import createHttpError from 'http-errors';

import { RoleName } from '@prisma/client';

import { env } from '../config/env';
import { prisma } from '../config/prisma';
import { hashPassword, comparePassword } from '../utils/password';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';

interface SignUpInput {
  tenantName: string;
  fullName: string;
  email: string;
  password: string;
  role: RoleName;
}

interface SignInInput {
  email: string;
  password: string;
}

export class AuthService {
  public async signUp(input: SignUpInput) {
    const existingUser = await prisma.user.findUnique({ where: { email: input.email } });
    if (existingUser) {
      throw createHttpError(409, 'El correo ya está registrado');
    }

    const tenant = await prisma.tenant.create({
      data: {
        name: input.tenantName,
        slug: input.tenantName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      },
    });

    const passwordHash = await hashPassword(input.password);

    const user = await prisma.user.create({
      data: {
        email: input.email,
        fullName: input.fullName,
        passwordHash,
        role: input.role,
        tenantId: tenant.id,
      },
    });

    return this.buildSession(user.id, user.email, user.fullName, user.role, tenant.id ?? undefined);
  }

  public async signIn(input: SignInInput) {
    const user = await prisma.user.findUnique({ where: { email: input.email } });

    if (!user) {
      throw createHttpError(401, 'Credenciales inválidas');
    }

    const validPassword = await comparePassword(input.password, user.passwordHash);

    if (!validPassword) {
      throw createHttpError(401, 'Credenciales inválidas');
    }

    return this.buildSession(user.id, user.email, user.fullName, user.role, user.tenantId ?? undefined);
  }

  public async refresh(token: string) {
    const payload = verifyRefreshToken(token);

    const stored = await prisma.refreshToken.findFirst({
      where: { token, revokedAt: null },
    });

    if (!stored || stored.expiresAt < new Date()) {
      throw createHttpError(401, 'Refresh token inválido');
    }

    return this.buildSession(payload.sub, payload.email, payload.fullName as string, payload.role as RoleName, payload.tenantId);
  }

  public async signOut(userId: string) {
    await prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  private async buildSession(userId: string, email: string, fullName: string, role: RoleName, tenantId?: string) {
    const payload = { sub: userId, email, fullName, role, tenantId };

    const [accessToken, refreshToken] = await Promise.all([
      signAccessToken(payload),
      signRefreshToken(payload),
    ]);

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId,
        expiresAt: new Date(Date.now() + parseDuration(env.JWT_REFRESH_EXPIRES_IN)),
      },
    });

    return {
      accessToken,
      refreshToken,
      user: { id: userId, email, fullName, role, tenantId },
    };
  }
}

const parseDuration = (duration: string) => {
  const match = duration.match(/^(\d+)([smhd])$/);
  if (!match) {
    throw new Error('Formato de duración inválido');
  }
  const value = Number(match[1]);
  const unit = match[2];

  const multipliers = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  } as const;

  return value * multipliers[unit as keyof typeof multipliers];
};
