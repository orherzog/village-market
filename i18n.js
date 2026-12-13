/* Village Market: language switcher (EN / TH / HE).
   English lives in the HTML. Thai and Hebrew live here.
   Elements: data-i18n="key" (text), data-i18n-html="key" (allows markup). */
(function () {
  var T = {
    th: {
      nav_about: 'เกี่ยวกับเรา', nav_inside: 'ภายในตลาด', nav_food: 'อาหาร', nav_bar: 'บาร์และคาเฟ่', nav_events: 'อีเวนต์', nav_vendors: 'สำหรับผู้ค้า', nav_contact: 'ติดต่อ',
      tag: 'หัวใจใหม่ของอาหารในโฉลกหลำ',
      loc: 'โฉลกหลำ เกาะพะงัน ริมถนนไปหาดมาลิบู',
      cta: 'ติดต่อเราทาง WhatsApp',
      cta_vendor_link: 'ผู้ค้าอาหาร? สนใจเช่าแผง',
      st_a: 'อาหารไทยและนานาชาติ', st_b: 'บาร์ 360°', st_c: 'มุมเด็ก',
      mq1: 'สตรีทฟู้ด', mq2: 'บาร์ 360°', mq3: 'กาแฟและอาหารเช้า', mq4: 'ดนตรีสด', mq5: 'มุมเด็ก', mq6: 'หาดมาลิบู',
      about_h: 'ที่ที่ชุมชนมาพบกับรสชาติ',
      about_p1: 'Village Market คือตลาดอาหารและบาร์ทางตอนเหนือของเกาะพะงัน สร้างขึ้นจากแนวคิดเดียว: สถานที่ที่คนท้องถิ่น ครอบครัว และนักท่องเที่ยวมานั่งโต๊ะเดียวกันทุกค่ำคืน',
      about_p2: 'แผงอาหารที่คัดสรรมาอย่างดีล้อมรอบบาร์ 360° ตรงกลาง มีคาเฟ่ไม้สำหรับยามเช้า มุมสำหรับเด็ก และเวทีสำหรับดนตรีสด รายล้อมด้วยไผ่ ต้นไม้ และท้องฟ้าเปิดโล่ง',
      in_h: 'ภายในตลาด',
      t1b: 'บาร์ 360°', t1p: 'อยู่ตรงกลาง เปิดทุกด้าน มีโต๊ะรายรอบ มองเห็นได้ตั้งแต่ถนน',
      t2b: 'แผงอาหาร', t2p: 'แผงอาหารคัดสรรรอบบาร์ แต่ละร้านเลือกจากคุณภาพและความหลากหลาย',
      t3b: 'ซุ้มของหวาน', t3p: 'จุดแวะของหวานเล็ก ๆ กลางตลาด',
      t4b: 'มุมเด็ก', t4p: 'ชิงช้าและพื้นที่เล่นข้างที่นั่ง ให้พ่อแม่ได้นั่งพักจริง ๆ',
      t5b: 'เวที', t5p: 'ดนตรีสด โอเพนไมค์ และงานพบปะ',
      t6b: 'ที่นั่งริมคลอง', t6p: 'โต๊ะเงียบสงบริมขอบสีเขียวของตลาด',
      t7b: 'คาเฟ่ไม้', t7p: 'กาแฟและอาหารเช้า เริ่มต้นวันบนเกาะ',
      t8b: 'จอดรถสะดวก', t8p: 'ที่จอดรถติดทางเข้า เข้าออกง่ายจากถนนหลัก',
      food_h: 'อาหาร',
      food_p: 'ตั้งแต่อาหารไทยต้นตำรับไปจนถึงอาหารจากทั่วโลก ทุกแผงคัดสรรจากคุณภาพ ความสด และความใส่ใจ มีรสชาติให้ทุกคนในโต๊ะเดียว',
      fc1: 'ทำสดใหม่', fc2: 'แกงไทย', fc3: 'ของปิ้งย่าง', fc4: 'ของหวาน',
      bar_when: 'หลังพระอาทิตย์ตก', bar_h: 'บาร์', bar_p: 'บาร์ 360° ใจกลางตลาด เบียร์เย็น ค็อกเทล และตู้โชว์เครื่องดื่มที่มองเห็นได้จากถนน',
      cafe_when: 'ยามเช้า', cafe_h: 'คาเฟ่', cafe_p: 'กาแฟและอาหารเช้าในคาเฟ่ไม้ของเรา เริ่มต้นวันแบบสบาย ๆ',
      ev_h: 'อีเวนต์',
      ev1: 'คืนเปิดตลาด', ev1d: 'ค่ำคืนแรกของตลาด เชิญทั้งหมู่บ้านมาร่วมงาน',
      ev2: 'คืนธีม', ev2d: 'อาหาร ดนตรี และธีมประจำค่ำคืน',
      ev3: 'ดนตรีสด', ev3d: 'วงดนตรีและศิลปินท้องถิ่นบนเวทีของเรา ทุกสัปดาห์',
      ev4: 'โอเพนไมค์', ev4d: 'นำเพลง บทกวี หรือมุกตลกของคุณมาเลย',
      ev5: 'เทศกาลตามฤดูกาล', ev5d: 'วันหยุดไทยและเทศกาลบนเกาะ ในสไตล์ตลาดของเรา',
      notify_q: 'อยากรู้ไหมว่าเราจะเปิดเมื่อไหร่?', notify_btn: 'แจ้งฉันทาง WhatsApp',
      film_h: 'ชมวิดีโอ', film_soon: 'เร็ว ๆ นี้',
      v_h: 'สแกนป้ายของเราใช่ไหม?',
      v_p: 'เรากำลังคัดเลือกผู้ค้าอาหารที่จะร่วมสร้าง Village Market ถ้าคุณภูมิใจในฝีมือทำอาหารและอยากมีแผงที่โฉลกหลำ ส่งข้อความมาเล่าเรื่องอาหารของคุณให้เราฟัง',
      v_why: '<b>ทำไมต้องที่นี่:</b> โฉลกหลำเป็นหนึ่งในย่านที่เติบโตเร็วที่สุดของเกาะพะงัน บ้านและผู้อยู่อาศัยใหม่ ๆ หมายถึงลูกค้าประจำตลอดทั้งปี ไม่ใช่แค่นักท่องเที่ยว และทางตอนเหนือของเกาะยังมีตลาดอาหารคุณภาพไม่มากนัก',
      v_btn: 'สนใจเช่าแผง',
      v_l1: 'ขนาดแผงตั้งแต่ 2.5×3 ม. ถึง 4×3.5 ม.', v_l2: 'รวมเก็บขยะ ทำความสะอาด น้ำ และทีมดูแลหน้างาน', v_l3: 'บาร์กลางตลาดและอีเวนต์ทุกสัปดาห์ที่ดึงคนเข้ามา', v_l4: 'ครอบครัว คนท้องถิ่น และนักท่องเที่ยวในที่เดียว', v_l5: 'สัญญาเช่าแผง 1 ปี',
      c_h: 'ทักทายเรา',
      c_p: 'โฉลกหลำ เกาะพะงัน ประเทศไทย<br>ริมถนนไปหาดมาลิบู<br><a class="map" href="https://www.google.com/maps/search/?api=1&query=9.786935,99.999540" target="_blank" rel="noopener">เปิดใน Google Maps</a>',
      ig: 'ติดตามเราบน Instagram',
      wa: 'สวัสดี Village Market! ',
      wa_vendor: 'สวัสดี! ฉันเป็นผู้ค้าอาหารและสนใจเช่าแผงที่ Village Market อาหารของฉันคือ: ',
      wa_notify: 'สวัสดี! ช่วยแจ้งฉันเมื่อ Village Market เปิดด้วยนะ 🙌'
    },
    he: {
      nav_about: 'אודות', nav_inside: 'בפנים', nav_food: 'אוכל', nav_bar: 'בר וקפה', nav_events: 'אירועים', nav_vendors: 'לספקים', nav_contact: 'צור קשר',
      tag: 'הלב החדש של סצנת האוכל בצ\'לוקלום',
      loc: 'צ\'לוקלום, קו פנגן, על הדרך לחוף מליבו',
      cta: 'דברו איתנו בוואטסאפ',
      cta_vendor_link: 'ספקי אוכל? רוצים דוכן',
      st_a: 'תאילנדי ובינלאומי', st_b: 'בר 360°', st_c: 'פינת ילדים',
      mq1: 'אוכל רחוב', mq2: 'בר 360°', mq3: 'קפה וארוחת בוקר', mq4: 'מוזיקה חיה', mq5: 'פינת ילדים', mq6: 'חוף מליבו',
      about_h: 'המקום שבו קהילה פוגשת טעם',
      about_p1: 'Village Market הוא שוק אוכל ובר בצפון קו פנגן, שנבנה סביב רעיון אחד: מקום שבו מקומיים, משפחות ומטיילים יושבים יחד סביב אותם שולחנות בכל ערב.',
      about_p2: 'דוכני אוכל שנבחרו בקפידה מקיפים בר 360° במרכז, עם בית קפה מעץ לבקרים, פינה לילדים ובמה למוזיקה חיה. מסביב במבוק, צמחייה ושמיים פתוחים.',
      in_h: 'בתוך השוק',
      t1b: 'בר 360°', t1p: 'בדיוק באמצע, פתוח מכל הצדדים, עם שולחנות מסביב. רואים אותו כבר מהכביש.',
      t2b: 'דוכני אוכל', t2p: 'מבחר דוכנים סביב הבר, כל אחד נבחר בזכות האיכות והגיוון.',
      t3b: 'קיוסקי קינוחים', t3p: 'תחנות מתוקות קטנות באמצע השוק.',
      t4b: 'פינת ילדים', t4p: 'נדנדות ומרחב משחק ליד הישיבה, כדי שההורים יוכלו באמת לשבת.',
      t5b: 'הבמה', t5p: 'מוזיקה חיה, ערבי אופן מייק ומפגשים.',
      t6b: 'ישיבה מול התעלה', t6p: 'שולחנות שקטים בקצה הירוק של השוק.',
      t7b: 'בית קפה מעץ', t7p: 'קפה וארוחת בוקר לפתוח את היום באי.',
      t8b: 'חניה נוחה', t8p: 'חניה ממש ליד הכניסה, צמוד לכביש הראשי.',
      food_h: 'האוכל',
      food_p: 'מהקלאסיקות התאילנדיות ועד מטבחים מכל העולם. כל דוכן נבחר בזכות האיכות, הטריות והאכפתיות, כך שיש משהו לכל טעם סביב אותו שולחן.',
      fc1: 'מוכן במקום', fc2: 'קארי תאילנדי', fc3: 'מהגריל', fc4: 'משהו מתוק',
      bar_when: 'אחרי השקיעה', bar_h: 'הבר', bar_p: 'בר 360° במרכז של הכל. בירה קרה, קוקטיילים ותצוגת משקאות שרואים מהכביש.',
      cafe_when: 'בבוקר', cafe_h: 'בית הקפה', cafe_p: 'קפה וארוחת בוקר בבית הקפה מעץ, הדרך הנינוחה להתחיל את היום.',
      ev_h: 'אירועים',
      ev1: 'ערבי פתיחה', ev1d: 'הערבים הראשונים של השוק, וכל הכפר מוזמן.',
      ev2: 'ערבי נושא', ev2d: 'אוכל, מוזיקה ונושא שסביבו נבנה הערב.',
      ev3: 'מוזיקה חיה', ev3d: 'להקות ואמנים מקומיים על הבמה שלנו, כל שבוע.',
      ev4: 'אופן מייק', ev4d: 'הביאו שיר, פואמה או בדיחה.',
      ev5: 'חגיגות עונתיות', ev5d: 'חגים תאילנדיים ופסטיבלים של האי, בסגנון השוק.',
      notify_q: 'רוצים לדעת מתי פותחים?', notify_btn: 'עדכנו אותי בוואטסאפ',
      film_h: 'צפו בסרט', film_soon: 'בקרוב',
      v_h: 'סרקתם את השלט שלנו?',
      v_p: 'אנחנו בוחרים את יצרני האוכל שיעצבו את Village Market. אם אתם מבשלים בגאווה ורוצים דוכן בצ\'לוקלום, שלחו לנו הודעה וספרו לנו על האוכל שלכם.',
      v_why: '<b>למה כאן:</b> צ\'לוקלום היא אחד האזורים שגדלים הכי מהר בקו פנגן. בתים ותושבים חדשים אומרים קהל קבוע לאורך כל השנה, לא רק תיירים, ובצפון האי יש מעט שווקי אוכל איכותיים.',
      v_btn: 'אני רוצה דוכן',
      v_l1: 'דוכנים בגדלים מ-\u20662.5×3\u2069 מ\' עד \u20664×3.5\u2069 מ\'', v_l2: 'פינוי אשפה, ניקיון, מים ותמיכה בשטח כלולים', v_l3: 'בר מרכזי ואירועים שבועיים שמביאים קהל', v_l4: 'משפחות, מקומיים ומטיילים במקום אחד', v_l5: 'חוזי דוכן לשנה',
      c_h: 'בואו להגיד שלום',
      c_p: 'צ\'לוקלום, קו פנגן, תאילנד<br>על הדרך לחוף מליבו<br><a class="map" href="https://www.google.com/maps/search/?api=1&query=9.786935,99.999540" target="_blank" rel="noopener">פתחו בגוגל מפות</a>',
      ig: 'עקבו אחרינו באינסטגרם',
      wa: 'היי Village Market! ',
      wa_vendor: 'היי! אני ספק/ית אוכל ומתעניין/ת בדוכן ב-Village Market. האוכל שלי: ',
      wa_notify: 'היי! אשמח לעדכון כש-Village Market נפתח 🙌'
    }
  };
  var EN_WA = {
    wa: 'Hi Village Market! ',
    wa_vendor: "Hi! I'm a food vendor and I'm interested in a stall at Village Market. My food: ",
    wa_notify: 'Hi! Please let me know when Village Market opens 🙌'
  };

  // Snapshot English from the HTML so switching back works.
  var EN = {};
  document.querySelectorAll('[data-i18n]').forEach(function (el) { EN[el.dataset.i18n] = el.textContent; });
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) { EN[el.dataset.i18nHtml] = el.innerHTML; });

  var NUMBER = (window.VM_WHATSAPP_NUMBER || '');
  function waLink(text) { return 'https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(text); }

  function apply(lang) {
    var d = T[lang] || {};
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.dataset.i18n; el.textContent = d[k] || EN[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.dataset.i18nHtml; el.innerHTML = d[k] || EN[k];
    });
    var w = lang === 'en' ? EN_WA : d;
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = waLink(w.wa); });
    document.querySelectorAll('.js-wa-vendor').forEach(function (a) { a.href = waLink(w.wa_vendor); });
    document.querySelectorAll('.js-wa-notify').forEach(function (a) { a.href = waLink(w.wa_notify); });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });
    try { localStorage.setItem('vm-lang', lang); } catch (e) {}
  }

  function initial() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && (q === 'en' || T[q])) return q;
    try { var s = localStorage.getItem('vm-lang'); if (s && (s === 'en' || T[s])) return s; } catch (e) {}
    var langs = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < langs.length; i++) {
      var l = (langs[i] || '').slice(0, 2).toLowerCase();
      if (l === 'th' || l === 'he' || l === 'iw') return l === 'iw' ? 'he' : l;
      if (l === 'en') return 'en';
    }
    return 'en';
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.lang); });
  });
  apply(initial());
})();
