import {createTransport, type Transporter} from 'nodemailer'
import type { MailProvider } from './mail.interface.js';

interface INodemailerConfig{
  user:string;
  pass:string;
  host:string;
  port:number;
  fromEmail:string,
  
}



export class NodemailerProvider implements MailProvider{
  private client: Transporter;
  private readonly fromEmail:string;

    constructor(config:INodemailerConfig){
        this.client = createTransport({
            host:config.host,
            port:config.port,
            secure: config.port === 465,
            auth:{
                user: config.user,
                pass: config.pass,
            },
            // tls: {rejectUnauthorized: false}
        });
        this.fromEmail = config.fromEmail;
    }
   async send(email:string, subject:string, html:string) {
     await this.client.sendMail({
            from: this.fromEmail,
            to:email,
            subject:subject,
            html:html,
        });

}}