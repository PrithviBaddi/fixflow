# FixFlow

## Quick Start

1. Setup Supabase:
   - Go to https://supabase.com
   - Create project
   - Run `database-schema.sql` in SQL Editor
   - Get API keys

2. Configure:
   ```bash
   cd fixflow-backend
   nano .env  # Add Supabase credentials
   ```

3. Run:
   ```bash
   cd ..
   ./start-all.sh
   ```

## URLs
- Backend: http://localhost:3000/health
- Web: http://localhost:5173
- Mobile: Scan QR with Expo Go app
