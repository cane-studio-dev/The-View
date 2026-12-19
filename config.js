// ============ إعدادات المشروع (الملف الوحيد اللي بتعدّله) ============
// بيانات Firebase بتاعة مشروع the-view-1c4ad (مربوطة).
export const CONFIG = {
  firebase: {
    apiKey: 'AIzaSyD9XMOoij-uPF3LUvJkOno6a-y6KgBl2T4',
    authDomain: 'the-view-1c4ad.firebaseapp.com',
    projectId: 'the-view-1c4ad',
    storageBucket: 'the-view-1c4ad.firebasestorage.app',
    messagingSenderId: '676534262871',
    appId: '1:676534262871:web:6c8befd7a780c2282b9712'
  },

  // إيميل حساب صاحب المطعم في Firebase Authentication (بيدخل بكلمة "theview" أو "ذا فيو" وكلمة المرور)
  adminEmail: 'theview@theview.app',
  // رفع صور الأصناف (مجاني): اعمل حساب Cloudinary وحط الاسم والـ unsigned preset هنا. لو فاضي بيتم ضغط الصورة وحفظها مباشرة.
  cloudinary: { cloudName: '', uploadPreset: '' },
  // رابط المتجر النهائي (للـ QR). لو فاضي بياخد الرابط الحالي.
  storeUrl: 'https://cane-studio-dev.github.io/The-View/',
  // مدة الكاش بالدقايق قبل ما المتجر يقرأ المنيو من جديد (بتوفّر القراءات)
  cacheMinutes: 3,
  credit: { name: 'Marwan Dev', phone: '01221599078' }
};
