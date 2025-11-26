import { Router } from 'express';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const router = Router();

function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

router.post('/', async (req, res) => {
  try {
    const supabase = getSupabase();
    if (!supabase) {
      return res.status(500).json({ error: 'Supabase not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in .env' });
    }

    const { orgId, propertyId, unitNumber, title, description } = req.body;
    const ticketNumber = `TKT-${Date.now()}`;

    const { data, error } = await supabase
      .from('tickets')
      .insert([{
        org_id: orgId,
        property_id: propertyId,
        unit_number: unitNumber,
        ticket_number: ticketNumber,
        title,
        description,
        status: 'new',
      }])
      .select()
      .single();

    if (error) throw error;
    res.json({ ...data, ticketNumber });
  } catch (error) {
    console.error('Create ticket error:', error);
    res.status(500).json({ error: 'Failed to create ticket' });
  }
});

router.get('/', async (req, res) => {
  try {
    const supabase = getSupabase();
    if (!supabase) {
      return res.status(500).json({ error: 'Supabase not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in .env' });
    }

    const { org_id, status } = req.query;
    let query = supabase.from('tickets').select('*');

    if (org_id) query = query.eq('org_id', org_id);
    if (status) query = query.eq('status', status);

    const { data, error } = await query.order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data || []);
  } catch (error) {
    console.error('Fetch tickets error:', error);
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
});

router.patch('/:id/status', async (req, res) => {
  try {
    const supabase = getSupabase();
    if (!supabase) {
      return res.status(500).json({ error: 'Supabase not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in .env' });
    }

    const { id } = req.params;
    const { status } = req.body;

    const { data, error } = await supabase
      .from('tickets')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error('Update ticket status error:', error);
    res.status(500).json({ error: 'Failed to update ticket' });
  }
});

export default router;