const nodeMailer = require('nodemailer');

const transporter = nodeMailer.createTransport({
    service : "gmail",
    port : 587,
    secure : false,
    auth : {
        user : "harshilhiranipatel007@gmail.com",
        pass : "",// app password
    },
});

(async () => {
    const info = await transporter.sendMail({
        from : '"Harshil Hirani" <harshilhiranipatel007@gmail.com>',
        to : "hhirani848@rku.ac.in, harshilhirani576@gmail.com,maulik.kanzariya@prominentpixel.com, mkanzariya566@rku.ac.in, harshilhiranipatel007@gmail.com",
        subject : "Hello",
        text : "Hello World",
        html : "<b>Hello World<b>",
    });

    console.log("Message Sent : ", info.messageId);
})();