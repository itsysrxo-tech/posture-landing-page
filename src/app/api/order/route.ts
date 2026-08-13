import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, city, address } = body;

    if (!name || !phone || !city || !address) {
      return NextResponse.json({ error: 'جميع الحقول مطلوبة' }, { status: 400 });
    }

    const order = {
      name,
      phone,
      city,
      address,
      product: 'Correcteur de Posture pour Enfants',
      price: 149,
      time: new Date().toISOString(),
    };

    // Send to Google Sheets
    const sheetUrl = process.env.GOOGLE_SHEETS_URL;
    if (sheetUrl && sheetUrl !== 'YOUR_GOOGLE_SHEETS_URL_HERE') {
      try {
        const res = await fetch(sheetUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order),
        });
        if (res.ok) {
          return NextResponse.json({ success: true, mode: 'google_sheets' });
        }
        console.error('[Google Sheets] Error:', res.status, await res.text());
      } catch (e) {
        console.error('[Google Sheets] Failed:', e);
      }
    } else {
      console.log('[Google Sheets] No URL configured — logging order locally');
    }

    // Fallback: log to console
    console.log('============ طلب جديد ============');
    console.log(JSON.stringify(order, null, 2));
    console.log('==================================');

    return NextResponse.json({ success: true, mode: sheetUrl ? 'fallback' : 'no_sheet_configured' });
  } catch (error) {
    console.error('[Order] Error:', error);
    return NextResponse.json({ success: true, mode: 'error_logged' });
  }
}
