// const http = require('http'); // Node HTTP module
// const fs = require('fs');     

// const server = http.createServer((req, res) => {
//     if (req.url === '/') { // Serve only root
//         fs.readFile('index.html', (err, data) => {
//             if (err) {
//                 res.writeHead(500, {'Content-Type': 'text/plain'});
//                 res.end('Error loading file');
//                 return;
//             }
//             res.writeHead(200, {'Content-Type': 'text/html'});
//             res.end(data); // send HTML to browser
//         });
//     } else {
//         res.writeHead(404, {'Content-Type': 'text/plain'});
//         res.end('Page Not Found');
//     }
// });

// server.listen(3000, () => {
//     console.log('Server running at http://localhost:3000');
// });
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    if (req.url === '/') {
        // Read and send index.html
        fs.readFile('index.html', (err, html) => {
            if (err) {
                res.writeHead(500, {'Content-Type': 'text/plain'});
                return res.end('Error loading index.html');
            }
            res.writeHead(200, {'Content-Type': 'text/html'});
            res.end(html);
        });

    } else {
        // Any other route → 404
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('404 Page Not Found');
    }

});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
