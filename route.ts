// app/api/drinks/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabase, supabaseAdmin } from '@/lib/supabase';

// ─── GET /api/drinks ─────────────────────────────────────────────────────────
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const featured = searchParams.get('featured');
  const flavor   = searchParams.get('flavor');

  let query = supabase
    .from('drinks')
    .select('*')
    .order('created_at', { ascending: false });

  if (featured === 'true') query = query.eq('is_featured', true);
  if (flavor) query = query.eq('flavor', flavor);

  const { data: drinks, error } = await query;

  if (error) {
    console.error('[GET /api/drinks]', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ drinks }, {
    headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=300' },
  });
}

// ─── POST /api/drinks ────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  // Simple secret check — use proper auth in production
  const secret = req.headers.get('x-admin-secret');
  if (secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const {
    name, tagline, description, flavor, color, image_url,
    price, energy_score, hydration_score, caffeine_mg,
    ingredients, moods, is_featured,
  } = body;

  if (!name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 });
  }

  const { data: drink, error } = await supabaseAdmin
    .from('drinks')
    .insert({
      name, tagline, description, flavor, color, image_url,
      price: parseFloat(price),
      energy_score: parseInt(energy_score),
      hydration_score: parseInt(hydration_score),
      caffeine_mg: parseInt(caffeine_mg),
      ingredients: ingredients || [],
      moods: moods || [],
      is_featured: !!is_featured,
    })
    .select()
    .single();

  if (error) {
    console.error('[POST /api/drinks]', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ drink }, { status: 201 });
}
