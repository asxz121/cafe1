# نظام إدارة الكافيه (Cafe Management System)

نظام متكامل لإدارة الكافيهات والمطاعم مبني على Node.js و MongoDB.

## المميزات

- 🔐 نظام مصادقة آمن مع JWT
- 👥 إدارة المستخدمين والأدوار
- 🏢 إدارة الشركات والفروع
- 💰 إدارة المبيعات والمخزون
- 👨‍💼 إدارة الموظفين والرواتب
- 📊 تقارير مالية شاملة
- 🛡️ حماية ضد الهجمات الأمنية

## المتطلبات

- Node.js (v14 أو أحدث)
- MongoDB (v4.4 أو أحدث)
- npm أو yarn

## التثبيت

1. **استنساخ المشروع**
```bash
git clone <repository-url>
cd caffe-v2-master
```

2. **تثبيت التبعيات**
```bash
npm install
```

3. **إعداد متغيرات البيئة**
```bash
cp env.example .env
```

ثم قم بتعديل ملف `.env` بالمعلومات المطلوبة:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/cafe-api

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-password
BASE_URL=http://localhost:3000
```

4. **تشغيل قاعدة البيانات**
تأكد من تشغيل MongoDB على المنفذ الافتراضي 27017

5. **تشغيل التطبيق**
```bash
npm start
```

## الأدوار والصلاحيات

### SuperAdmin
- إدارة جميع الشركات
- إنشاء مديرين جدد
- صلاحيات كاملة

### Admin
- إدارة الشركة المخصصة
- إدارة المستخدمين والفروع
- إدارة المبيعات والمخزون

### Manager
- إدارة الفرع المخصص
- عرض التقارير
- إدارة الموظفين

### Accountant
- إدارة الحسابات المالية
- إعداد التقارير المالية
- إدارة الرواتب

### Cashier
- تسجيل المبيعات
- إدارة النقدية
- طباعة الفواتير

## الأمان

### المميزات الأمنية المطبقة

- ✅ تشفير كلمات المرور بـ bcrypt
- ✅ JWT للمصادقة
- ✅ حماية ضد محاولات تسجيل الدخول المتكررة
- ✅ تحقق من المدخلات وتنظيفها
- ✅ Headers أمنية
- ✅ معالجة أخطاء شاملة

### التوصيات الأمنية

1. **تغيير JWT_SECRET** في الإنتاج
2. **استخدام HTTPS** في الإنتاج
3. **إعداد Firewall** مناسبة
4. **مراقبة السجلات** بانتظام
5. **تحديث التبعيات** دورياً

## هيكل المشروع

```
caffe-v2-master/
├── src/
│   ├── controllers/     # منطق التحكم
│   ├── models/         # نماذج قاعدة البيانات
│   ├── routes/         # مسارات API
│   ├── services/       # منطق الأعمال
│   ├── middleware/     # middleware مخصص
│   ├── common/         # أدوات مشتركة
│   └── db/            # إعداد قاعدة البيانات
├── public/
│   ├── views/         # قوالب Handlebars
│   ├── assets/        # الملفات الثابتة
│   └── partials/      # أجزاء القوالب
├── app.js             # نقطة البداية
└── package.json       # تبعيات المشروع
```

## API Endpoints

### المستخدمين
- `POST /users/login` - تسجيل الدخول
- `POST /users/add` - إضافة مستخدم جديد
- `GET /users/view` - عرض المستخدمين
- `POST /users/:id/block` - حظر/إلغاء حظر مستخدم

### الشركات
- `POST /companies/add` - إضافة شركة
- `GET /companies/view` - عرض الشركات
- `POST /companies/:id/edit` - تعديل شركة

### المبيعات
- `POST /sales/add` - إضافة مبيعات
- `GET /sales/view` - عرض المبيعات
- `GET /sales/report` - تقرير المبيعات

## التطوير

### تشغيل في وضع التطوير
```bash
npm run dev
```

### تشغيل الاختبارات
```bash
npm test
```

### بناء المشروع
```bash
npm run build
```

## المساهمة

1. Fork المشروع
2. إنشاء branch جديد (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push إلى Branch (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## الترخيص

هذا المشروع مرخص تحت رخصة ISC.

## الدعم

للدعم التقني، يرجى التواصل عبر:
- البريد الإلكتروني: support@example.com
- GitHub Issues

## التحديثات الأخيرة

### v2.0.0
- ✅ تحسينات أمنية شاملة
- ✅ معالجة أخطاء محسنة
- ✅ تحقق من المدخلات
- ✅ حماية ضد الهجمات
- ✅ واجهة مستخدم محسنة

---

**ملاحظة**: تأكد من تغيير جميع المفاتيح السرية قبل النشر في الإنتاج. 