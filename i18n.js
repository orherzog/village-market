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
    document.documentElement.dir = 'ltr';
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
      if (l === 'th') return 'th';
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
