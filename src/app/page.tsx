'use client';

import { useState } from 'react';
import Image from 'next/image';

function scrollToForm() {
  const el = document.getElementById('order-form');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function LandingPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    address: '',
    color: 'أزرق',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* =============================== */}
      {/* 1. HERO SECTION */}
      {/* =============================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f0f6ff] to-white">
        <div className="mx-auto max-w-lg px-4 pt-8 pb-6 text-center">
          <h1 className="mb-4 text-2xl font-extrabold leading-tight text-[#1a1f3d] md:text-3xl">
            وليدك كيبقى منحني فوق الدفتر ملي كيقرا؟ 📚
          </h1>
          <p className="mb-5 text-base font-medium leading-relaxed text-[#3a4068]">
            خلي وقت القراية أكثر راحة وتنظيمًا مع{' '}
            <span className="font-bold text-[#1a1f3d]">
              Correcteur de Posture
            </span>{' '}
            القابل للتعديل.
          </p>

          <div className="relative mx-auto mb-5 aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/product.webp"
              alt="Correcteur de Posture pour Enfants – دعم مكتب القراية"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 80vw, 320px"
            />
          </div>

          <div className="mb-5">
            <span className="text-3xl font-black text-[#1a1f3d] md:text-4xl">
              149 DH{' '}
            </span>
            <span className="text-lg font-semibold text-[#3a4068]">فقط</span>
          </div>

          <div className="mb-5 flex flex-col items-center gap-1.5 text-sm font-medium text-[#3a4068]">
            <span>🚚 التوصيل شامل</span>
            <span>💵 الدفع عند الاستلام</span>
            <span>🇲🇦 التوصيل لجميع مدن المغرب</span>
          </div>

          <button
            onClick={scrollToForm}
            className="w-full max-w-sm rounded-2xl bg-[#e63946] px-8 py-4 text-xl font-extrabold text-white shadow-lg transition-all hover:bg-[#c1303c] active:scale-[0.98]"
          >
            اطلب دابا بـ 149 DH
          </button>
        </div>
      </section>

      {/* =============================== */}
      {/* 2. PROBLEM SECTION */}
      {/* =============================== */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-lg px-4">
          <h2 className="mb-4 text-center text-xl font-extrabold text-[#1a1f3d] md:text-2xl">
            القراية على المكتب كتحتاج وضعية منظمة
          </h2>
          <p className="mx-auto mb-6 max-w-md text-center text-base leading-relaxed text-[#3a4068]">
            منين الطفل كيبقى مركز فالقراية والكتابة، مهم يكون المكتب مرتب ووضعية
            الجلوس مناسبة. هاد الدعم كيساعد على تنظيم مكانية الجلوس أثناء استعمال
            المكتب.
          </p>
          <div className="mx-auto overflow-hidden rounded-2xl shadow-md">
            <div className="relative aspect-[4/3] w-full bg-[#f0f6ff]">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#3a4068]">
                <Image
                  src="/product.webp"
                  alt="طفل مغربي كيقرا على المكتب"
                  fill
                  className="object-cover opacity-80"
                  sizes="(max-width: 768px) 90vw, 500px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =============================== */}
      {/* 3. PRODUCT SOLUTION */}
      {/* =============================== */}
      <section className="bg-[#f0f6ff] py-10">
        <div className="mx-auto max-w-lg px-4 text-center">
          <h2 className="mb-4 text-xl font-extrabold text-[#1a1f3d] md:text-2xl">
            الحل البسيط لمكتب القراية 📚
          </h2>
          <p className="mb-6 text-base leading-relaxed text-[#3a4068]">
            <span className="font-bold">Correcteur de Posture</span> كيثبت فحافة
            المكتب وكيعطي للطفل نقطة دعم أمامية أثناء القراية والكتابة.
          </p>

          <div className="relative mx-auto mb-6 aspect-square w-full max-w-[280px] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/product.webp"
              alt="المنتج ثابت على المكتب"
              fill
              className="object-cover"
              sizes="280px"
            />
          </div>

          <div className="mb-6 flex flex-col gap-3 text-base font-semibold text-[#1a1f3d]">
            <span>✅ قابل للتعديل</span>
            <span>✅ سهل التركيب</span>
            <span>✅ تصميم مريح للاستعمال أثناء القراية</span>
          </div>

          <button
            onClick={scrollToForm}
            className="w-full max-w-sm rounded-2xl bg-[#e63946] px-8 py-4 text-xl font-extrabold text-white shadow-lg transition-all hover:bg-[#c1303c] active:scale-[0.98]"
          >
            اطلبو دابا بـ 149 DH
          </button>
        </div>
      </section>

      {/* =============================== */}
      {/* 4. BENEFITS CARDS */}
      {/* =============================== */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-lg px-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Card 1 */}
            <div className="rounded-2xl bg-[#f0f6ff] p-5 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#dceafb]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#2d6bcf]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0-4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5h-4m4 0v-4m0 4l-5-5"
                  />
                </svg>
              </div>
              <h3 className="mb-1 text-sm font-extrabold text-[#1a1f3d]">
                زاوية قابلة للتعديل
              </h3>
              <p className="text-xs leading-relaxed text-[#3a4068]">
                عدل الوضعية حسب المكتب وطريقة استعمال الطفل.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl bg-[#f0f6ff] p-5 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#dceafb]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#2d6bcf]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>
              <h3 className="mb-1 text-sm font-extrabold text-[#1a1f3d]">
                سهل التركيب
              </h3>
              <p className="text-xs leading-relaxed text-[#3a4068]">
                كيثبت بسهولة فحافة المكتب.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl bg-[#f0f6ff] p-5 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#dceafb]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#2d6bcf]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="mb-1 text-sm font-extrabold text-[#1a1f3d]">
                دعم أمامي مريح
              </h3>
              <p className="text-xs leading-relaxed text-[#3a4068]">
                مصمم باش يعطي دعم أثناء الكتابة والقراية.
              </p>
            </div>

            {/* Card 4 */}
            <div className="rounded-2xl bg-[#f0f6ff] p-5 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#dceafb]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#2d6bcf]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="mb-1 text-sm font-extrabold text-[#1a1f3d]">
                مناسب لمكتب القراية
              </h3>
              <p className="text-xs leading-relaxed text-[#3a4068]">
                حل عملي باش تنظم مساحة القراية ديال الطفل.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =============================== */}
      {/* 5. HOW IT WORKS */}
      {/* =============================== */}
      <section className="bg-[#f0f6ff] py-10">
        <div className="mx-auto max-w-lg px-4 text-center">
          <h2 className="mb-8 text-xl font-extrabold text-[#1a1f3d] md:text-2xl">
            كيفاش كيخدم؟
          </h2>

          <div className="flex flex-col gap-6">
            {/* Step 1 */}
            <div className="flex items-start gap-4 text-right">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2d6bcf] text-lg font-black text-white">
                1
              </div>
              <div className="flex-1">
                <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl shadow-md">
                  <Image
                    src="/product.webp"
                    alt="ثبتو فحافة المكتب"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 70vw, 300px"
                  />
                </div>
                <p className="text-base font-bold text-[#1a1f3d]">
                  ثبتو فحافة المكتب
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4 text-right">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2d6bcf] text-lg font-black text-white">
                2
              </div>
              <div className="flex-1">
                <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl shadow-md">
                  <Image
                    src="/product.webp"
                    alt="عدل الزاوية"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 70vw, 300px"
                  />
                </div>
                <p className="text-base font-bold text-[#1a1f3d]">عدل الزاوية</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4 text-right">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2d6bcf] text-lg font-black text-white">
                3
              </div>
              <div className="flex-1">
                <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl shadow-md">
                  <Image
                    src="/product.webp"
                    alt="بدا القراية"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 70vw, 300px"
                  />
                </div>
                <p className="text-base font-bold text-[#1a1f3d]">بدا القراية</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =============================== */}
      {/* 6. PRODUCT DEMONSTRATION */}
      {/* =============================== */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-lg px-4 text-center">
          <h2 className="mb-6 text-xl font-extrabold text-[#1a1f3d] md:text-2xl">
            شوف كيفاش كيركب فالمكتب
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="relative aspect-square overflow-hidden rounded-xl shadow-md">
              <Image
                src="/product.webp"
                alt="المنتج مثبت على المكتب"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 45vw, 200px"
              />
              <span className="absolute bottom-2 right-2 rounded-lg bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                ثابت على المكتب
              </span>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-xl shadow-md">
              <Image
                src="/product.webp"
                alt="آلية التعديل"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 45vw, 200px"
              />
              <span className="absolute bottom-2 right-2 rounded-lg bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                آلية التعديل
              </span>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-xl shadow-md">
              <Image
                src="/product.webp"
                alt="الطفل كيستعمل المنتج"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 45vw, 200px"
              />
              <span className="absolute bottom-2 right-2 rounded-lg bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                أثناء الاستعمال
              </span>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-xl shadow-md">
              <Image
                src="/product.webp"
                alt="الدعم المبطن"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 45vw, 200px"
              />
              <span className="absolute bottom-2 right-2 rounded-lg bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                الدعم المبطن
              </span>
            </div>
          </div>

          <div className="relative mx-auto mt-4 aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/product.webp"
              alt="تركيب المنتج على المكتب"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 80vw, 320px"
            />
            <span className="absolute bottom-3 right-3 rounded-lg bg-black/60 px-3 py-1.5 text-sm font-semibold text-white">
              التركيب على المكتب
            </span>
          </div>
        </div>
      </section>

      {/* =============================== */}
      {/* 7. LIFESTYLE SECTION */}
      {/* =============================== */}
      <section className="bg-[#1a1f3d] py-10">
        <div className="mx-auto max-w-lg px-4 text-center">
          <h2 className="mb-4 text-xl font-extrabold text-white md:text-2xl">
            مكتب منظم = قراية أكثر راحة
          </h2>
          <p className="mb-6 text-base leading-relaxed text-[#b0b8d6]">
            صممنا هاد الصفحة باش نوريك كيفاش المنتج كيستعمل فالحياة اليومية،
            بطريقة بسيطة وعملية.
          </p>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/product.webp"
              alt="مكتب منظم مع المنتج"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 80vw, 320px"
            />
          </div>
        </div>
      </section>

      {/* =============================== */}
      {/* 8. OFFER SECTION */}
      {/* =============================== */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-lg px-4 text-center">
          <h2 className="mb-2 text-2xl font-extrabold text-[#e63946] md:text-3xl">
            🔥 عرض الإطلاق
          </h2>
          <div className="mb-5">
            <span className="text-4xl font-black text-[#1a1f3d] md:text-5xl">
              149 DH
            </span>
          </div>

          <div className="mb-6 flex flex-col items-center gap-2 text-base font-medium text-[#3a4068]">
            <span>🚚 التوصيل شامل</span>
            <span>💵 الدفع عند الاستلام</span>
            <span>🇲🇦 التوصيل داخل المغرب</span>
          </div>

          <button
            onClick={scrollToForm}
            className="w-full max-w-sm rounded-2xl bg-[#e63946] px-8 py-4 text-xl font-extrabold text-white shadow-lg transition-all hover:bg-[#c1303c] active:scale-[0.98]"
          >
            اطلب دابا
          </button>

          <p className="mt-4 text-xs text-[#888]">
            الكمية كتختلف حسب المخزون.
          </p>
        </div>
      </section>

      {/* =============================== */}
      {/* 9. ORDER FORM */}
      {/* =============================== */}
      <section id="order-form" className="bg-[#f0f6ff] py-10 pb-28 md:pb-10">
        <div className="mx-auto max-w-lg px-4">
          <h2 className="mb-6 text-center text-xl font-extrabold text-[#1a1f3d] md:text-2xl">
            طلبك كيحتاج غير دقيقة 👇
          </h2>

          {submitted ? (
            <div className="rounded-2xl bg-white p-8 text-center shadow-md">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-extrabold text-[#1a1f3d]">
                شكراً لك! ✅
              </h3>
              <p className="text-base text-[#3a4068]">
                تم استلام طلبك بنجاح. غادي نتصلو بيك قريباً.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-6 shadow-md"
            >
              <div className="mb-4">
                <label className="mb-1.5 block text-sm font-bold text-[#1a1f3d]">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  required
                  placeholder="أدخل اسمك الكامل"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-[#dceafb] bg-[#f8faff] px-4 py-3 text-base text-[#1a1f3d] placeholder-[#999] outline-none transition-colors focus:border-[#2d6bcf]"
                />
              </div>

              <div className="mb-4">
                <label className="mb-1.5 block text-sm font-bold text-[#1a1f3d]">
                  رقم الهاتف
                </label>
                <input
                  type="tel"
                  required
                  placeholder="06XXXXXXXX"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-[#dceafb] bg-[#f8faff] px-4 py-3 text-base text-[#1a1f3d] placeholder-[#999] outline-none transition-colors focus:border-[#2d6bcf]"
                  dir="ltr"
                  style={{ textAlign: 'left' }}
                />
              </div>

              <div className="mb-4">
                <label className="mb-1.5 block text-sm font-bold text-[#1a1f3d]">
                  المدينة
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثلاً: الدار البيضاء"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-[#dceafb] bg-[#f8faff] px-4 py-3 text-base text-[#1a1f3d] placeholder-[#999] outline-none transition-colors focus:border-[#2d6bcf]"
                />
              </div>

              <div className="mb-4">
                <label className="mb-1.5 block text-sm font-bold text-[#1a1f3d]">
                  العنوان
                </label>
                <input
                  type="text"
                  required
                  placeholder="العنوان الكامل للتوصيل"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-[#dceafb] bg-[#f8faff] px-4 py-3 text-base text-[#1a1f3d] placeholder-[#999] outline-none transition-colors focus:border-[#2d6bcf]"
                />
              </div>

              <div className="mb-6">
                <label className="mb-1.5 block text-sm font-bold text-[#1a1f3d]">
                  اللون
                </label>
                <div className="flex gap-3">
                  {['أزرق', 'وردي', 'أخضر'].map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, color })
                      }
                      className={`flex-1 rounded-xl border-2 px-3 py-3 text-sm font-bold transition-all ${
                        formData.color === color
                          ? 'border-[#2d6bcf] bg-[#dceafb] text-[#1a1f3d]'
                          : 'border-[#dceafb] bg-[#f8faff] text-[#3a4068]'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#e63946] px-8 py-4 text-xl font-extrabold text-white shadow-lg transition-all hover:bg-[#c1303c] active:scale-[0.98]"
              >
                أكد الطلب بـ 149 DH
              </button>

              <div className="mt-4 flex flex-col items-center gap-1 text-xs text-[#888]">
                <span>💵 الأداء عند الاستلام</span>
                <span>🔒 معلوماتك كتستعمل فقط لمعالجة الطلب</span>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* =============================== */}
      {/* 10. FAQ */}
      {/* =============================== */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-lg px-4">
          <h2 className="mb-6 text-center text-xl font-extrabold text-[#1a1f3d] md:text-2xl">
            أسئلة شائعة
          </h2>

          <div className="flex flex-col gap-4">
            <FAQItem
              question="واش ساهل التركيب؟"
              answer="نعم، كيثبت فحافة المكتب ويمكن تعدل الوضعية ديالو."
            />
            <FAQItem
              question="واش الزاوية قابلة للتعديل؟"
              answer="نعم، يمكن تعديل الزاوية حسب وضعية المكتب والاستعمال."
            />
            <FAQItem
              question="كيفاش نخلص؟"
              answer="الأداء عند الاستلام."
            />
            <FAQItem
              question="واش كتوصلو لمدينتي؟"
              answer="التوصيل متوفر داخل المغرب حسب مناطق التوصيل."
            />
            <FAQItem
              question="شنو كيجيني مع الطلب؟"
              answer="كتوصل بالمنتج كما هو موضح فالصور، حسب اللون والمخزون المتوفر."
            />
          </div>
        </div>
      </section>

      {/* =============================== */}
      {/* 11. FINAL CTA */}
      {/* =============================== */}
      <section className="bg-[#1a1f3d] py-12">
        <div className="mx-auto max-w-lg px-4 text-center">
          <h2 className="mb-4 text-xl font-extrabold text-white md:text-2xl">
           وجد مكتب القراية ديال وليدك بطريقة أكثر تنظيمًا 📚
          </h2>
          <p className="mb-3 text-base leading-relaxed text-[#b0b8d6]">
            اطلب دابا وخلي المنتج يوصل حتى لباب دارك.
          </p>
          <div className="mb-6">
            <span className="text-3xl font-black text-white">149 DH</span>
          </div>
          <button
            onClick={scrollToForm}
            className="w-full max-w-sm rounded-2xl bg-[#e63946] px-8 py-4 text-xl font-extrabold text-white shadow-lg transition-all hover:bg-[#c1303c] active:scale-[0.98]"
          >
            اطلب دابا – الدفع عند الاستلام
          </button>
        </div>
      </section>

      {/* =============================== */}
      {/* 12. STICKY MOBILE CTA */}
      {/* =============================== */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] backdrop-blur-sm md:hidden">
        <button
          onClick={scrollToForm}
          className="w-full rounded-2xl bg-[#e63946] px-6 py-3.5 text-lg font-extrabold text-white shadow-lg transition-all active:scale-[0.98]"
        >
          بغيت نطلبو دابا
        </button>
      </div>
    </div>
  );
}

/* FAQ Accordion Component */
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-[#e8ecf4] bg-white shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-5 py-4 text-right"
      >
        <span className="text-sm font-bold text-[#1a1f3d]">{question}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-5 shrink-0 text-[#2d6bcf] transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {open && (
        <div className="border-t border-[#e8ecf4] px-5 py-3">
          <p className="text-sm leading-relaxed text-[#3a4068]">{answer}</p>
        </div>
      )}
    </div>
  );
}
