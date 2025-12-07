import mailer from "nodemailer";

// Mail transporter
const mailTransporter = mailer.createTransport({
  service: 'gmail',
  secure: false,
  auth: {
    user: process.env.FROM, 
    pass: process.env.PASSWORD
  }
});

function sendMail( mailOptions: Parameters<mailer.Transporter['sendMail']>[0]): Promise<any> {
  return new Promise((resolve, _reject) => {
    mailTransporter.sendMail(mailOptions, (e, i) => {
      resolve({error: e,info: i});
    });
  });
}

export default sendMail;
