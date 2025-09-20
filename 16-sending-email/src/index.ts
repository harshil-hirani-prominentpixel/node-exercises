const nodeMailer = require('nodemailer');

const transporter = nodeMailer.createTransport({
    host : "smptp.ethereal.email",
    port : 587,
    secure : false,
    auth : {
        user : "harshil.hirani@prominentpixel.com",
        pass : "",
    },
});

(async () => {
    const info = await transporter.sendEmail({
        from : '"Harshil Hirani" <harshil.hirani@prominentpixel.com>',
        to : "hhirani848@rku.ac.in, harshilhirani576@gmail.com,maulik.kanzariya@prominentpixel.com, mkanzariya566@rku.ac.in, harshilhiranipatel007@gmail.com",
        subject : "Hello",
        text : "Hello World",
        html : "<b>Hello Worold<b>",
    });

    console.log("Message Sent : ", info.messageId);
});