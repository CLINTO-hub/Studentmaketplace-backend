import express from "express";
import httpProxy from 'http-proxy';
import dotenv from 'dotenv';

dotenv.config();

const proxy = httpProxy.createProxyServer();
const app = express();

app.use(express.json())

app.use("/auth", (req, res) => {
    proxy.web(req, res, { target: "http://localhost:3001" });
})

app.use("/admin", (req, res) => {
    proxy.web(req, res, { target: "http://localhost:3002" });
})

app.use("/instructor", (req, res) => {
    proxy.web(req, res, { target: "http://localhost:3003" });
})

app.use("/partents", (req, res) => {
    proxy.web(req, res, { target: "http://localhost:3004" });
})

const port = process.env.PORT || 3006;

app.get('/', (req, res) => {
    res.send('Api is working')
})

app.listen(port, () => {
    console.log(`API Gateway listening on port ${port}`);
});


