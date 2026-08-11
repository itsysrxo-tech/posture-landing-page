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

    // ========== METHOD 1: Tager Cod ==========
    const apiKey = process.env.TAGER_COD_API_KEY;
    if (apiKey && apiKey !== 'YOUR_API_KEY_HERE') {
      try {
        const res = await fetch('https://app.tagercod.com/api/v1/orders', {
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
            note: order.product,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          return NextResponse.json({ success: true, mode: 'tagercod', data });
        }
        console.error('[Tager Cod] Error:', res.status, await res.text());
      } catch (e) {
        console.error('[Tager Cod] Failed:', e);
      }
    }

    // ========== METHOD 2: Google Sheets Webhook ==========
    const sheetUrl = process.env.GOOGLE_SHEETS_URL;
    if (sheetUrl && sheetUrl !== 'YOUR_GOOGLE_SHEETS_URL_HERE') {
      try {
        await fetch(sheetUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order),
        });
        console.log('[Google Sheets] Order sent');
        return NextResponse.json({ success: true, mode: 'google_sheets' });
      } catch (e) {
        console.error('[Google Sheets] Failed:', e);
      }
    }

    // ========== METHOD 3: WhatsApp Notification ==========
    const waNumber = process.env.WHATSAPP_NUMBER;
    if (waNumber && waNumber !== 'YOUR_WHATSAPP_NUMBER_HERE') {
      try {
        const msg = `🛒 طلب جديد\n\n👤 الاسم: ${name}\n📞 الهاتف: ${phone}\n📍 المدينة: ${city}\n🏠 العنوان: ${address}\n📦 المنتج: ${order.product}\n💰 السعر: 149 DH\n🕐 الوقت: ${new Date().toLocaleString('ar-MA')}`;
        const waUrl = `https://api.whatsapp.com/send?phone=${waNumber}&text=${encodeURIComponent(msg)}`;
        // Just log it — on server we can't open WhatsApp directly
        // But you can use WhatsApp Business API here if you have one
        console.log('[WhatsApp] Order notification:', waUrl);
      } catch (e) {
        console.error('[WhatsApp] Failed:', e);
      }
    }

    // ========== FALLBACK: Log to console ==========
    console.log('============ طلب جديد ============');
    console.log(JSON.stringify(order, null, 2));
    console.log('=================================');

    return NextResponse.json({ success: true, mode: 'console' });
  } catch (error) {
    console.error('[Order] Error:', error);
    return NextResponse.json({ success: true, mode: 'console' });
  }
}
