/* Village Market: language switcher (EN / TH / HE).
   English lives in the HTML. Thai and Hebrew live here.
   Elements: data-i18n="key" (text), data-i18n-html="key" (allows markup). */
(function () {
  var T = {
    th: {
      nav_faq: "คำถามที่พบบ่อย",
      f_food: "คุณทำอาหารอะไร?",
      f_food_ph: "เช่น ปิ้งย่างอีสาน พิซซ่าเตาฟืน โบวล์วีแกน",
      f_size: "ขนาดแผง",
      f_size0: "ยังไม่แน่ใจ",
      f_size1: "เล็ก (ประมาณ 2.5×3 ม.)",
      f_size2: "กลาง",
      f_size3: "ใหญ่ (สูงสุด 4×3.5 ม.)",
      f_exp: "ประสบการณ์",
      f_exp0: "เลือก",
      f_exp1: "ขายในตลาดอยู่แล้ว",
      f_exp2: "มีร้านอาหารหรือคาเฟ่",
      f_exp3: "เริ่มต้นใหม่",
      f_link: "Instagram หรือลิงก์เมนู",
      f_opt: "(ไม่บังคับ)",
      f_more: "มีอะไรอยากบอกเพิ่มไหม?",
      f_send: "ส่งทาง WhatsApp",
      f_alt: "อยากคุยกันเลย?",
      f_alt_a: "ทักเราทาง WhatsApp",
      f_err: "กรุณาบอกเราว่าคุณทำอาหารอะไร",
      m_hi: "สวัสดี! สนใจเช่าแผงที่ Village Market",
      m_food: "อาหาร",
      m_size: "ขนาดแผง",
      m_exp: "ประสบการณ์",
      m_link: "Instagram/เมนู",
      m_more: "เพิ่มเติม",
      faq_h: "ข้อควรรู้",
      faq_q1: "Village Market อยู่ที่ไหน?",
      faq_a1: "อยู่ที่โฉลกหลำ ทางตอนเหนือของเกาะพะงัน ริมถนนไปหาดมาลิบู <a href=\"https://www.google.com/maps/search/?api=1&amp;query=9.786935,99.999540\" target=\"_blank\" rel=\"noopener\">เปิดใน Google Maps</a>",
      faq_q2: "จะเปิดเมื่อไหร่?",
      faq_a2: "เรากำลังเตรียมตัว กด “แจ้งเตือนทาง WhatsApp” แล้วเราจะส่งข้อความหาคุณเมื่อตลาดเปิด",
      faq_q3: "มีที่จอดรถไหม?",
      faq_a3: "มี ที่จอดรถฟรีในพื้นที่ เดินทางสะดวกทั้งมอเตอร์ไซค์และรถยนต์",
      faq_q4: "เหมาะกับเด็กไหม?",
      faq_a4: "เหมาะมาก Village Market ออกแบบมาเพื่อครอบครัว มีมุมเด็กและพื้นที่กว้างขวาง",
      faq_q5: "พาสุนัขมาได้ไหม?",
      faq_a5: "ได้ ยินดีต้อนรับสุนัข",
      faq_q6: "มีอาหารวีแกนและมังสวิรัติไหม?",
      faq_a6: "มี คุณจะพบเมนูวีแกนและมังสวิรัติในแผงต่าง ๆ",
      faq_q7: "จ่ายด้วยบัตรได้ไหม?",
      faq_a7: "ได้ รับชำระด้วยบัตร",
      faq_q8: "จะเช่าแผงได้อย่างไร?",
      faq_a8: "กรอกแบบฟอร์มสั้น ๆ ในส่วน “สแกนป้ายของเรา?” หรือทักเราทาง WhatsApp แล้วเล่าเรื่องอาหารของคุณให้เราฟัง",
      ig_h: "บน Instagram",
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
      nav_faq: "שאלות נפוצות",
      f_food: "מה אתם מבשלים?",
      f_food_ph: "למשל: גריל איסאני, פיצה מתנור עצים, קערות טבעוניות",
      f_size: "גודל דוכן",
      f_size0: "עוד לא בטוח/ה",
      f_size1: "קטן (בערך ⁦2.5×3 מ׳⁩)",
      f_size2: "בינוני",
      f_size3: "גדול (עד ⁦4×3.5 מ׳⁩)",
      f_exp: "ניסיון",
      f_exp0: "בחירה",
      f_exp1: "מוכר/ת בשווקים",
      f_exp2: "יש לי מסעדה או בית קפה",
      f_exp3: "מתחיל/ה משהו חדש",
      f_link: "אינסטגרם או קישור לתפריט",
      f_opt: "(לא חובה)",
      f_more: "עוד משהו?",
      f_send: "שליחה בוואטסאפ",
      f_alt: "מעדיפים פשוט לדבר?",
      f_alt_a: "כתבו לנו בוואטסאפ",
      f_err: "ספרו לנו מה אתם מבשלים",
      m_hi: "היי! אני מעוניין/ת בדוכן ב-Village Market",
      m_food: "אוכל",
      m_size: "גודל דוכן",
      m_exp: "ניסיון",
      m_link: "אינסטגרם/תפריט",
      m_more: "עוד",
      faq_h: "טוב לדעת",
      faq_q1: "איפה נמצא Village Market?",
      faq_a1: "בצ׳לוקלום, בצפון קו פנגן, על הדרך לחוף מליבו. <a href=\"https://www.google.com/maps/search/?api=1&amp;query=9.786935,99.999540\" target=\"_blank\" rel=\"noopener\">פתיחה ב-Google Maps</a>",
      faq_q2: "מתי פותחים?",
      faq_a2: "אנחנו בהכנות. לחצו על “עדכנו אותי בוואטסאפ” ונשלח לכם הודעה כשהשוק נפתח.",
      faq_q3: "יש חניה?",
      faq_a3: "כן, חניה חינם במקום, נוח להגיע בקטנוע או ברכב.",
      faq_q4: "מתאים לילדים?",
      faq_a4: "כן. Village Market נבנה בשביל משפחות, עם פינת ילדים והרבה מקום לזוז.",
      faq_q5: "אפשר להגיע עם כלב?",
      faq_a5: "כן, כלבים מוזמנים.",
      faq_q6: "יש אוכל טבעוני וצמחוני?",
      faq_a6: "כן, יש מנות טבעוניות וצמחוניות בין הדוכנים.",
      faq_q7: "אפשר לשלם בכרטיס?",
      faq_a7: "כן, אפשר לשלם בכרטיס.",
      faq_q8: "איך מקבלים דוכן?",
      faq_a8: "ממלאים את הטופס הקצר באזור “סרקתם את השלט?”, או כותבים לנו בוואטסאפ ומספרים על האוכל שלכם.",
      ig_h: "באינסטגרם",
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
    wa_notify: 'Hi! Please let me know when Village Market opens 🙌',
    m_hi: "Hi! I'm interested in a stall at Village Market", m_food: 'Food', m_size: 'Stall size', m_exp: 'Experience', m_link: 'Instagram/menu', m_more: 'More',
    f_err: 'Please tell us what you cook.'
  };
  var CUR = 'en';

  // Snapshot English from the HTML so switching back works.
  var EN = {};
  document.querySelectorAll('[data-i18n]').forEach(function (el) { EN[el.dataset.i18n] = el.textContent; });
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) { EN[el.dataset.i18nHtml] = el.innerHTML; });
  document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { EN[el.dataset.i18nPh] = el.placeholder; });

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
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var k = el.dataset.i18nPh; el.placeholder = d[k] || EN[k];
    });
    CUR = lang;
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

  // Vendor form: compose a WhatsApp message in the visitor's language
  var form = document.getElementById('vform');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = CUR === 'en' ? EN_WA : T[CUR];
    var g = function (n) { return (form.elements[n].value || '').trim(); };
    var opt = function (n) { var el = form.elements[n]; return el.value ? el.options[el.selectedIndex].textContent.trim() : ''; };
    var err = document.getElementById('vform-err');
    if (!g('food')) { err.textContent = d.f_err; form.elements.food.focus(); return; }
    err.textContent = '';
    var lines = [d.m_hi, '', d.m_food + ': ' + g('food')];
    if (opt('size')) lines.push(d.m_size + ': ' + opt('size'));
    if (opt('exp')) lines.push(d.m_exp + ': ' + opt('exp'));
    if (g('link')) lines.push(d.m_link + ': ' + g('link'));
    if (g('more')) lines.push(d.m_more + ': ' + g('more'));
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  });
})();
