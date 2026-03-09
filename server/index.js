import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 4000;

app.use(cors(
    {
        origin: [
            "http://localhost:5174",
            "http://localhost:5173"
        ],
        methods: ["GET", "POST"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true
    }
));

app.use(express.json());

app.get('/api/data', (req, res) => {
    res.json({ message: 'Hello from the server!!!' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}); 