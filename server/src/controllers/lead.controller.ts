import { Request, Response } from 'express';

import { LeadService } from '../services/lead.service';
import { sendResponse } from '../utils/response';

export class LeadController {
  private leadService = new LeadService();

  public list = async (req: Request, res: Response) => {
    const result = await this.leadService.list(req.user!, req.query);
    sendResponse(res, { data: result.leads, meta: result.meta });
  };

  public create = async (req: Request, res: Response) => {
    const lead = await this.leadService.create(req.user!, req.body);
    sendResponse(res, { data: lead }, 201);
  };

  public getById = async (req: Request, res: Response) => {
    const lead = await this.leadService.getById(req.user!, req.params.id);
    sendResponse(res, { data: lead });
  };

  public update = async (req: Request, res: Response) => {
    const lead = await this.leadService.update(req.user!, req.params.id, req.body);
    sendResponse(res, { data: lead });
  };

  public assign = async (req: Request, res: Response) => {
    const lead = await this.leadService.assign(req.user!, req.params.id, req.body.ownerId);
    sendResponse(res, { data: lead });
  };
}
