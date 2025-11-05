import { Request, Response } from 'express';

import { ConversationService } from '../services/conversation.service';
import { sendResponse } from '../utils/response';

export class ConversationController {
  private conversationService = new ConversationService();

  public list = async (req: Request, res: Response) => {
    const conversations = await this.conversationService.list(req.user!);
    sendResponse(res, { data: conversations });
  };

  public getById = async (req: Request, res: Response) => {
    const conversation = await this.conversationService.getById(req.user!, req.params.id);
    sendResponse(res, { data: conversation });
  };

  public sendMessage = async (req: Request, res: Response) => {
    const message = await this.conversationService.sendMessage(req.user!, req.params.id, req.body);
    sendResponse(res, { data: message }, 201);
  };

  public addInternalNote = async (req: Request, res: Response) => {
    const note = await this.conversationService.addInternalNote(req.user!, req.params.id, req.body.body);
    sendResponse(res, { data: note }, 201);
  };

  public assign = async (req: Request, res: Response) => {
    const conversation = await this.conversationService.assign(req.user!, req.params.id, req.body.assigneeId);
    sendResponse(res, { data: conversation });
  };
}
