"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const database_1 = __importDefault(require("./config/database"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = parseInt(process.env.PORT || '3000', 10);
// Middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Database connection test
app.get('/api/db-test', async (req, res) => {
    try {
        const result = await database_1.default.query('SELECT NOW()');
        res.json({ message: 'Database connected!', time: result.rows[0] });
    }
    catch (error) {
        res.status(500).json({ error: 'Database connection failed' });
    }
});
// Test Route
app.get('/api/test', (req, res) => {
    res.json({ message: 'Butota API is running!' });
});
// Start Server
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map