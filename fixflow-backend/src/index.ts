import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import ticketRoutes from './routes/tickets';
import vendorRoutes from './routes/vendors';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/tickets', ticketRoutes);
app.use('/api/vendors', vendorRoutes);

app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'FixFlow API is running!',
    env: {
      supabaseUrl: process.env.SUPABASE_URL ? 'Configured ✅' : 'Missing ❌',
      supabaseKey: process.env.SUPABASE_ANON_KEY ? 'Configured ✅' : 'Missing ❌'
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 FixFlow API running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔑 Supabase URL: ${process.env.SUPABASE_URL ? '✅ Set' : '❌ Missing'}`);
  console.log(`🔑 Supabase Key: ${process.env.SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing'}`);
});