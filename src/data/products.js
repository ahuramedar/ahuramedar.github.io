// Add new products by appending another object to this array — every
// listing page (home, category, all-products, search) reads from here
// automatically. No other file needs to change.
//
// `details` is free-form text written by the shop owner: description,
// specs, notes — whatever is useful. It is rendered as-is, with line
// breaks preserved, in a single unified section on the product page.

export const products = [
  {
    id: 1,
    slug: 'dimmer-220v',
    title: 'دیمر 220 ولت',
    shortDescription: 'مناسب کارهای روزمره',

    details: `این دیمر از طریق برق 220 ولت شهر تغذیه میکند و میتواند توسط ولوم تعبیه شده بر روی برد از ولتاژ 220 ولت به پائین را در خروجی خود با توان 1800W~2000W برقرار نماید
    
    روش استفاده محصول:
    محصول سری در مدار قرار میگیرد
    سیم آبی ورودی برق و سیم سبز خروجی است
    
    کاربرد:
    کنترل سرعت انواع موتور 
    پمپ تک فاز تا 2000وات
    کنترل روشنایی انواع لامپ های رشته ای LED بدون درایور داخلی 
    کنترل حرارت المنت های تک فاز تا 2000وات
    کنترل سرعت فرز، دریل یا هواکش و...
    
    نکات استفاده:
    مدار تحمل جریان تا 2000W را دارا میباشد ولی در صورت استفاده مداوم عمر محصول کاهش پبدا میکند و بهتر است بیش از 1800W استفاده نشود`,

    price: 400000,

    availability: 'موجود',

    categoryId: 2,

    images: [
      '/images/products/volum-220v-general-purpose/volum-220v-general-purpose-1.png',
      '/images/products/volum-220v-general-purpose/volum-220v-general-purpose-2.png',
      '/images/products/volum-220v-general-purpose/volum-220v-general-purpose-3.png',
      '/images/products/volum-220v-general-purpose/volum-220v-general-purpose-4.png',
      '/images/products/volum-220v-general-purpose/volum-220v-general-purpose-5.png',
    ],

    createdAt: '10/22/2026',
  },
  {
    id: 2,
    slug: 'esp32-wroom-devboard',
    title: 'برد توسعه ESP32-WROOM',
    shortDescription: 'برد توسعه با Wi-Fi و بلوتوث برای پروژه‌های اینترنت اشیا',

    details: `برد توسعه بر پایه ماژول ESP32-WROOM-32 با وای‌فای و بلوتوث داخلی، مناسب پروژه‌های اینترنت اشیا، خانه هوشمند، رباتیک و آموزش

    مشخصات ماژول:
    پردازنده دو هسته‌ای 32 بیتی Xtensa LX6 تا فرکانس 240MHz
    حافظه 520KB SRAM و 448KB ROM
    حافظه فلش 4MB
    وای‌فای 802.11 b/g/n در باند 2.4GHz
    بلوتوث 4.2 کلاسیک و BLE
    ولتاژ کاری ماژول 3.0 تا 3.6 ولت
    دمای کاری ماژول 40- تا 85 درجه سانتی‌گراد

    امکانات:
    UART ،SPI ،I2C ،I2S
    ADC و DAC
    PWM برای کنترل LED و موتور
    ورودی لمسی خازنی

    نکات استفاده:
    پایه‌های ورودی و خروجی با منطق 3.3 ولت کار می‌کنند و نباید مستقیم به سیگنال 5 ولت وصل شوند
    برخی پایه‌ها در زمان روشن شدن نقش تنظیم حالت راه‌اندازی دارند و هنگام اتصال مدار باید به آن‌ها توجه شود`,

    price: 850000,

    availability: 'موجود',

    categoryId: 1,

    images: [
      '/images/products/esp32-wroom-devboard/esp32-wroom-devboard-1.png',
    ],

    createdAt: '11/30/2026',
  },
]
