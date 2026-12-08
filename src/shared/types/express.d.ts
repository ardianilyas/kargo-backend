import "express";
import type { roleEnum } from "../db/schemas";
import type { Logger } from "pino";

export type UserRole = typeof roleEnum.enumValues[number];

export interface SessionUser {
  id: string;
  name?: string;
  email: string;
  role: UserRole,
  image?: string | null | undefined;
}

export interface AuthSession {
  session: {
    id: string;
    expiresAt: Date;
  };

  user: SessionUser;
}

declare global {
  namespace Express {
    interface Request {
      auth?: AuthSession;
      id: string,
      log: Logger,
    }
  }
}

export {};
