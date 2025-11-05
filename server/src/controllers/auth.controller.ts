import { Request, Response } from 'express';

import { AuthService } from '../services/auth.service';
import { sendResponse } from '../utils/response';

export class AuthController {
  private authService = new AuthService();

  public signUp = async (req: Request, res: Response) => {
    const result = await this.authService.signUp(req.body);
    sendResponse(res, { data: result }, 201);
  };

  public signIn = async (req: Request, res: Response) => {
    const result = await this.authService.signIn(req.body);
    sendResponse(res, { data: result });
  };

  public refreshToken = async (req: Request, res: Response) => {
    const result = await this.authService.refresh(req.body.refreshToken);
    sendResponse(res, { data: result });
  };

  public signOut = async (req: Request, res: Response) => {
    await this.authService.signOut(req.user!.id);
    sendResponse(res, { data: { success: true } });
  };
}
