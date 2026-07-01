import nodemailer from 'nodemailer';
import config from '../../config';

const transporter = nodemailer.createTransport({
  host: config.mail.host,
  port: config.mail.port,
  secure: config.mail.port === 465,
  auth: {
    user: config.mail.user,
    pass: config.mail.pass,
  },
});

type ISendMailOptions = {
  to: string;
  subject: string;
  html: string;
};

// Fire-and-forget mail sender used by e.g. auth (password reset) and
// input module (notify admin of a new pending input).
const sendMail = async (options: ISendMailOptions): Promise<void> => {
  await transporter.sendMail({
    from: `"Production Management System" <${config.mail.user}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
  });
};

export default sendMail;
