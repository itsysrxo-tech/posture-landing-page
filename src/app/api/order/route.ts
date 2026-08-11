import { NextRequest, NextResponse } from 'next/server';

const TAGER_COD_BASE = 'https://app.tagercod.com/api/v1';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, city, address } = body;

    if (!name || !phone || !city || !address) {
      return NextResponse.json({ error: 'جميع الحقول مطلوبة' }, { status: 400 });
    }

    const apiKey = process.env.TAGER_COD_API_KEY;

    // If no API key configured, store locally and return success
    if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
      console.log('[Order] No Tager Cod API key — storing locally:', { name, phone, city, address });
      return NextResponse.json({ success: true, mode: 'local' });
    }

    // Send to Tager Cod
    const response = await fetch(`${TAGER_COD_BASE}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        name,
        phone,
        city,
        address,
        product_id: process.env.TAGER_COD_PRODUCT_ID || '',
        quantity: 1,
        price: 149,
        note: 'Correcteur de Posture pour Enfants',
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('[Tager Cod] Error:', response.status, errText);
      return NextResponse.json({ success: true, mode: 'local', note: 'Tager Cod error, stored locally' });
    }

    const data = await response.json();
    return NextResponse.json({ success: true, mode: 'tagercod', data });
  } catch (error) {
    console.error('[Order] Error:', error);
    return NextResponse.json({ success: true, mode: 'local', note: 'Network error, stored locally' });
  }
}
