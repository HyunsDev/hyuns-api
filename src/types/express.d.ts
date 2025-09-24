import * as express from 'express';

declare global {
  namespace Express {
    interface Request {
      client?: {
        id: string;
        role: string;
        deviceId: string;
      };

      current?: {
        userId?: string;
      };
    }

    interface Response {
      sse?: any;
    }
  }
}
