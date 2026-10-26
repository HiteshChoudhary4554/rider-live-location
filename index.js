import http  from 'node:http'
import express from "express";
import { Server } from "socket.io";
import path from 'node:path';


const PORT = 5000;
async function main() {
    const app = express();
    const server = http.createServer(app);

    const io = new Server();

    io.attach(server);

    app.use(express.static(path.resolve('./public')));

    io.on('connection', (socket) => {
        console.log(`[Socket : ${socket.id}] : connected success...`)
        socket.on('client:location:update', (userLocation) => {
            const [lat, lng] = userLocation;
            console.log(`[Socket : ${socket.id}] : Location updated to ${lat}, ${lng}`);
            
        })
    })

    app.get('/health', (req, res) => {
        res.status(200).json({
            msg : "api are alive..."
        })
    })
    server.listen(PORT, () => {
        console.log(`server listen on http://localhost:${PORT}`);
    }) 
}

main();