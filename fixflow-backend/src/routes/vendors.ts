import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';

const router = Router();

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

router.get('/jobs', async (req, res) => {
  try {
    const supabase = getSupabase();
    if (!supabase) {
      return res.status(500).json({ error: 'Supabase not configured.' });
    }
    const vendorId = req.headers['x-vendor-id'];
    const { data, error } = await supabase
      .from('tickets')
      .select('*')
      .eq('assigned_vendor_id', vendorId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (error) {
    console.error('Failed to fetch jobs', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

export default router;