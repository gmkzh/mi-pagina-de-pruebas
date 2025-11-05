import { Request, Response } from 'express';

import { AnalyticsService } from '../services/analytics.service';
import { sendResponse } from '../utils/response';

export class AnalyticsController {
  private analyticsService = new AnalyticsService();

  public overview = async (req: Request, res: Response) => {
    const data = await this.analyticsService.getOverview(req.user!);
    sendResponse(res, { data });
  };

  public byOperator = async (req: Request, res: Response) => {
    const data = await this.analyticsService.getByOperator(req.user!);
    sendResponse(res, { data });
  };

  public funnels = async (req: Request, res: Response) => {
    const data = await this.analyticsService.getFunnels(req.user!);
    sendResponse(res, { data });
  };
}
