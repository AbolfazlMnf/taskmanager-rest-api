const nodemailer = require("nodemailer");
const smtpTransporter = require("nodemailer-smtp-transport");

const transporterDetail = smtpTransporter({
  host: "abolfazl.dev",
  port: 34,
  secure: true,
  auth: {
    user: "abolfazl@momeni.dev",
    pass: "gg1234",
  },
  tls: {
    rejectUnauthorized: false,
  },
});

exports.sendEmail = async (gmail, fullname, subject, message) => {
  try {
    const transporter = nodemailer.createTransport(transporterDetail);
    transporter.sendMail({
      from: "abolfazl@momeni.dev",
      to: gmail,
      subject: subject,
      html: `<h2>hi ${fullname}</h2>
            <p>${message}</p>
            `,
    });
  } catch (err) {
    console.log(err);
  }
};
