import express, {Request, Response} from 'express';
import sendMail from './mail';
import * as z from 'zod';

const BodyValidator = z.object();

export const mailRouter = express.Router();

mailRouter.post('/', async (req: Request, res: Response) => {
  const body = BodyValidator.safeParse(req.body);
  if(! body.success) {
    return res.status(500).json({message: 'bad data'});
  }
  const {error, info} = await sendMail({
    from: process.env.FROM,
    to: process.env.TO,
    subject: process.env.SUBJECT,
    cc: '',
    html: '<div style="color: white, background-color: black;">hello from my app hehehehe</div>'
  });

  if(error) {
    return res.status(500).json('hmm cant\' sent mail');
  }

  if(info) {
    return res.status(250).json('mail sented');
  }
});
