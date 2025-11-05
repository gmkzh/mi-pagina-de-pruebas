import { Request, Response } from 'express';

import { FlowService } from '../services/flow.service';
import { sendResponse } from '../utils/response';

export class FlowController {
  private flowService = new FlowService();

  public list = async (req: Request, res: Response) => {
    const flows = await this.flowService.list(req.user!);
    sendResponse(res, { data: flows });
  };

  public getById = async (req: Request, res: Response) => {
    const flow = await this.flowService.getById(req.user!, req.params.id);
    sendResponse(res, { data: flow });
  };

  public create = async (req: Request, res: Response) => {
    const flow = await this.flowService.create(req.user!, req.body);
    sendResponse(res, { data: flow }, 201);
  };

  public update = async (req: Request, res: Response) => {
    const flow = await this.flowService.update(req.user!, req.params.id, req.body);
    sendResponse(res, { data: flow });
  };
}
