const fs = require('fs');

const requestHandler = (req, res) => {
    const url = req.url;
    const method = req.method;

    if (url === '/') {
        res.write('<html>');
        res.write('<head><title>Enter Message</title></head>');
        res.write(
            '<body><form action="/message" method="POST"><input type="text" name="message" /><button type="submit"></button></form></body>'
        );
        res.write('</html>');
        return res.end();
    }
    
    if (url === '/message' && method === 'POST') {
        const body = [];
        req.on('data', chunk => {
            console.log(chunk);
            body.push(chunk);
        });
        return req.on('end', () => {
            const parseBody = Buffer.concat(body).toString();
        });
    }
};

// module.exports = {
//     handler : requestHandler,
//     someText : 'Some hard coded text'
// };

module.exports.handler = requestHandler;
module.exports.someText = 'Some hard coded test.l';

