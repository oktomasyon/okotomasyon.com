/* ═══════════════════════════════════════════
   OK OTOMASYON — Render Motoru & İnteraktifler
   ═══════════════════════════════════════════ */

// ─── TCMB DÖVİZ KURU SİSTEMİ ───
let tcmbKur = null; // Güncel USD/TRY efektif satış kuru
const KDV_ORAN = 1.20; // %20 KDV

function formatTL(amount) {
    return '₺' + Math.round(amount).toLocaleString('tr-TR');
}

function getPrice(item) {
    if (item.priceUSD && tcmbKur) {
        return formatTL(item.priceUSD * tcmbKur * KDV_ORAN);
    }
    return item.price || '';
}

async function fetchTCMBKur() {
    // Cache kontrolü — 30 dakika geçerli
    const cached = localStorage.getItem('tcmbKurData');
    if (cached) {
        try {
            const data = JSON.parse(cached);
            if (Date.now() - data.timestamp < 30 * 60 * 1000) {
                tcmbKur = data.kur;
                console.log('📌 TCMB kuru (cache):', tcmbKur, 'TL/USD');
                updateAllPrices();
                return;
            }
        } catch (e) { /* cache hatalı, yeniden çek */ }
    }

    try {
        const res = await fetch('https://hasanadiguzel.com.tr/api/kurgetir');
        const json = await res.json();
        const usd = json.TCMB_AnlikKurBilgileri.find(c => c.CurrencyName === 'US DOLLAR');
        if (usd && usd.BanknoteSelling) {
            tcmbKur = parseFloat(usd.BanknoteSelling);
            localStorage.setItem('tcmbKurData', JSON.stringify({ kur: tcmbKur, timestamp: Date.now() }));
            console.log('✅ TCMB efektif satış kuru:', tcmbKur, 'TL/USD');
            updateAllPrices();
        }
    } catch (err) {
        console.warn('⚠️ TCMB kuru alınamadı, statik fiyatlar kullanılıyor:', err.message);
    }
}

function updateAllPrices() {
    if (!tcmbKur) return;
    // Products (KDV dahil)
    SITE.products.forEach(p => { if (p.priceUSD) p.price = formatTL(p.priceUSD * tcmbKur * KDV_ORAN); });
    // Climate (KDV dahil)
    SITE.climate.forEach(c => { if (c.priceUSD) c.price = formatTL(c.priceUSD * tcmbKur * KDV_ORAN); });
    // Sensors (KDV dahil)
    SITE.sensors.forEach(s => { if (s.priceUSD) s.price = formatTL(s.priceUSD * tcmbKur * KDV_ORAN); });
    // Sayfayı yeniden render et
    renderPage(currentLang);
}

// 6 Dilli Sistem Algılama (Tüm Dillerde Birebir Aynı Tasarım — Sadece Metin Değişir)
const SUPPORTED_LANGS = ['tr', 'en', 'ru', 'ar', 'fa', 'az'];
const langLabels = { tr: '🇹🇷 TR', en: '🇬🇧 EN', ru: '🇷🇺 RU', ar: '🇸🇦 AR', fa: '🇮🇷 FA', az: '🇦🇿 AZ' };
const PAGE_TITLES = {
    tr: 'OK Otomasyon | Sera Sulama, İklimlendirme ve GROVIA Otomasyon',
    en: 'OK Automation | Greenhouse Irrigation, Climate & GROVIA Automation',
    ru: 'OK Otomasyon | Системы полива, климат-контроль и автоматизация теплиц GROVIA',
    ar: 'OK Otomasyon | أنظمة ري الدفيئات والتحكم بالمناخ وخلية GROVIA',
    fa: 'OK Otomasyon | سیستم‌های آبیاری، کنترل اقلیم گلخانه و سلول GROVIA',
    az: 'OK Otomasyon | İstixana Suvarma, İqlim Nəzarəti və GROVIA Avtomatika'
};
const CART_I18N = {
    tr: { title: '🛒 Sepetiniz', empty: 'Sepetiniz boş', name: 'Adınız Soyadınız *', mail: 'E-Posta *', phone: 'Telefon *', note: 'Not (isteğe bağlı)', submit: '📩 Sipariş Gönder', success: '✅ Siparişiniz iletildi!', robot: '🤖 Robot kontrolü', robotErr: 'Robot kontrolü yanlış!', exVat: 'KDV Dahil' },
    en: { title: '🛒 Your Cart', empty: 'Your cart is empty', name: 'Full Name *', mail: 'Email *', phone: 'Phone *', note: 'Note (optional)', submit: '📩 Send Order', success: '✅ Your order has been sent!', robot: '🤖 Verification', robotErr: 'Verification answer is incorrect!', exVat: 'Incl. VAT' },
    ru: { title: '🛒 Корзина', empty: 'Корзина пуста', name: 'Имя и фамилия *', mail: 'E-mail *', phone: 'Телефон *', note: 'Примечание (по желанию)', submit: '📩 Отправить заказ', success: '✅ Заказ отправлен!', robot: '🤖 Проверка', robotErr: 'Неверный ответ проверки!', exVat: 'Вкл. НДС' },
    ar: { title: '🛒 سلة الطلبات', empty: 'السلة فارغة', name: 'الاسم الكامل *', mail: 'البريد الإلكتروني *', phone: 'الهاتف *', note: 'ملاحظة (اختياري)', submit: '📩 إرسال الطلب', success: '✅ تم إرسال طلبك بنجاح!', robot: '🤖 تحقق', robotErr: 'إجابة التحقق غير صحيحة!', exVat: 'شامل الضريبة' },
    fa: { title: '🛒 سبد سفارش', empty: 'سبد شما خالی است', name: 'نام و نام خانوادگی *', mail: 'ایمیل *', phone: 'تلفن *', note: 'یادداشت (اختیاری)', submit: '📩 ارسال سفارش', success: '✅ سفارش شما ارسال شد!', robot: '🤖 تأیید امنیتی', robotErr: 'پاسخ تأیید نادرست است!', exVat: 'با مالیات' },
    az: { title: '🛒 Səbətiniz', empty: 'Səbətiniz boşdur', name: 'Adınız Soyadınız *', mail: 'E-poçt *', phone: 'Telefon *', note: 'Qeyd (istəyə bağlı)', submit: '📩 Sifarişi Göndər', success: '✅ Sifarişiniz göndərildi!', robot: '🤖 Yoxlama', robotErr: 'Yoxlama cavabı yanlışdır!', exVat: 'ƏDV Daxil' }
};

function detectInitialLang() {
    if (typeof window.OK_INITIAL_LANG === 'string' && SUPPORTED_LANGS.includes(window.OK_INITIAL_LANG)) {
        return window.OK_INITIAL_LANG;
    }
    const cleanPath = location.pathname.toLowerCase().replace(/\.html$/, '').replace(/\/+$/, '') || '/';
    const pathMatch = cleanPath.match(/^\/(en|ru|ar|fa|az)$/);
    if (pathMatch && SUPPORTED_LANGS.includes(pathMatch[1])) {
        return pathMatch[1];
    }
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang && SUPPORTED_LANGS.includes(urlLang)) {
        return urlLang;
    }
    const stored = localStorage.getItem('okLang');
    return stored && SUPPORTED_LANGS.includes(stored) ? stored : 'tr';
}

let currentLang = detectInitialLang();

// ─── DİL SİSTEMİ ───
function setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = 'tr';
    currentLang = lang;
    localStorage.setItem('okLang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar' || lang === 'fa') ? 'rtl' : 'ltr';
    document.title = PAGE_TITLES[lang] || PAGE_TITLES.tr;
    const langBtn = document.getElementById('langBtn');
    if (langBtn) langBtn.textContent = langLabels[lang];
    const langDropdown = document.getElementById('langDropdown');
    if (langDropdown) langDropdown.classList.remove('active');
    if (location.protocol !== 'file:' && window.history && window.history.replaceState) {
        const cleanPath = location.pathname.toLowerCase().replace(/\.html$/, '').replace(/\/+$/, '') || '/';
        if (cleanPath === '/' || cleanPath === '/index' || /^\/(en|ru|ar|fa|az)$/.test(cleanPath)) {
            const nextUrl = lang === 'tr' ? '/' : '/' + lang;
            window.history.replaceState(null, '', nextUrl + location.hash);
        }
    }
    renderPage(lang);
    renderCartUI();
    if (activeBrochureId) {
        openProductModal(activeBrochureId, false, true);
    }
}

const BROCHURE_I18N = {
    tr: {
        zoomHint: 'Görseli büyütmek için tıklayın',
        selectedTitle: 'Seçtiğiniz Opsiyonlar',
        selectedEmpty: 'Standart paket tüm yazılımla tam gelir. Sağdan opsiyon seçerek teklif listenize ekleyebilirsiniz.',
        addOption: 'Teklife Ekle',
        addedOption: 'Seçildi',
        waSelectedBtn: 'Seçili Opsiyonlarla WhatsApp Teklifi',
        formQuoteBtn: 'Formdan Teklif İste',
        printBtn: 'PDF / Yazdır',
        copyLinkBtn: 'Broşür Linki',
        linkCopied: 'Link Kopyalandı!',
        stdHardwareTitle: 'Standart Donanım (Liste Fiyatına Dahil)',
        optAddableTitle: 'Bu Makineye Eklenebilir Opsiyonel Modüller',
        openBrochureSuffix: 'Broşürü & Opsiyonlar',
        stripDesc: 'Her makineyi kendi resmi ve tüm standart/opsiyonel modülleriyle tek ekranda inceleyin; opsiyonları işaretleyip doğrudan teklif oluşturun.'
    },
    en: {
        zoomHint: 'Click image to zoom',
        selectedTitle: 'Selected Options',
        selectedEmpty: 'Standard machine includes full software. Select optional modules on the right to add to your quote.',
        addOption: 'Add to Quote',
        addedOption: 'Selected',
        waSelectedBtn: 'WhatsApp Quote with Options',
        formQuoteBtn: 'Request Form Quote',
        printBtn: 'PDF / Print',
        copyLinkBtn: 'Copy Brochure Link',
        linkCopied: 'Link Copied!',
        stdHardwareTitle: 'Standard Hardware (Included in List Price)',
        optAddableTitle: 'Optional Modules Available for This Machine',
        openBrochureSuffix: 'Brochure & Options',
        stripDesc: 'Open any machine brochure with its image kept in view, compare standard hardware, tick options and request a custom quote.'
    },
    ru: {
        zoomHint: 'Нажмите на фото для увеличения',
        selectedTitle: 'Выбранные опции',
        selectedEmpty: 'Базовый комплект включает полный софт. Выберите опции справа для добавления в запрос.',
        addOption: 'Добавить в запрос',
        addedOption: 'Выбрано',
        waSelectedBtn: 'Запрос в WhatsApp с опциями',
        formQuoteBtn: 'Запрос через форму',
        printBtn: 'PDF / Печать',
        copyLinkBtn: 'Ссылка на брошюру',
        linkCopied: 'Скопировано!',
        stdHardwareTitle: 'Стандартная комплектация (в цене)',
        optAddableTitle: 'Опциональные модули для этой модели',
        openBrochureSuffix: 'Брошюра и опции',
        stripDesc: 'Откройте брошюру любой модели с фото машины на экране, отметьте нужные опции и отправьте расчёт.'
    },
    ar: {
        zoomHint: 'انقر للتكبير',
        selectedTitle: 'الخيارات المحددة',
        selectedEmpty: 'الباقة القياسية تشمل كامل البرمجيات. حدد الإضافات من الجانب لإضافتها إلى طلب العرض.',
        addOption: 'أضف للعرض',
        addedOption: 'محدد',
        waSelectedBtn: 'طلب عرض واتساب مع الخيارات',
        formQuoteBtn: 'طلب عبر النموذج',
        printBtn: 'PDF / طباعة',
        copyLinkBtn: 'نسخ رابط الكتالوج',
        linkCopied: 'تم النسخ!',
        stdHardwareTitle: 'المواصفات القياسية (مشمولة بالسعر)',
        optAddableTitle: 'الوحدات الاختيارية المتاحة لهذه الآلة',
        openBrochureSuffix: 'الكتالوج والخيارات',
        stripDesc: 'افتح الكتالوج الرقمي لأي آلة مع بقاء صورتها أمامك وحدد الخيارات المطلوبة لطلب عرض سعر مباشر.'
    },
    fa: {
        zoomHint: 'برای بزرگ‌نمایی کلیک کنید',
        selectedTitle: 'آپشن‌های انتخاب‌شده',
        selectedEmpty: 'بسته استاندارد شامل نرم‌افزار کامل است. برای افزودن به استعلام، آپشن‌ها را انتخاب کنید.',
        addOption: 'افزودن به استعلام',
        addedOption: 'انتخاب شد',
        waSelectedBtn: 'استعلام واتساپ با آپشن‌ها',
        formQuoteBtn: 'درخواست از طریق فرم',
        printBtn: 'PDF / چاپ',
        copyLinkBtn: 'کپی لینک کاتالوگ',
        linkCopied: 'لینک کپی شد!',
        stdHardwareTitle: 'تجهیزات استاندارد (شامل قیمت لیست)',
        optAddableTitle: 'ماژول‌های اختیاری قابل افزودن به این دستگاه',
        openBrochureSuffix: 'کاتالوگ و آپشن‌ها',
        stripDesc: 'کاتالوگ دیجیتال هر دستگاه را با تصویر ثابت آن باز کنید، آپشن‌ها را تیک بزنید و مستقیم پیش‌فاکتور بگیرید.'
    },
    az: {
        zoomHint: 'Böyütmək üçün klikləyin',
        selectedTitle: 'Seçilmiş Opsionlar',
        selectedEmpty: 'Standart paket tam proqramla gəlir. Təklifə əlavə etmək üçün sağdan opsionları seçin.',
        addOption: 'Təklifə Əlavə Et',
        addedOption: 'Seçildi',
        waSelectedBtn: 'Seçilmiş Opsionlarla WhatsApp Təklifi',
        formQuoteBtn: 'Formdan Təklif İstə',
        printBtn: 'PDF / Çap Et',
        copyLinkBtn: 'Broşür Linki',
        linkCopied: 'Link Kopyalandı!',
        stdHardwareTitle: 'Standart Avadanlıq (Siyahı Qiymətinə Daxil)',
        optAddableTitle: 'Bu Aparata Əlavə Oluna Bilən Opsional Modullar',
        openBrochureSuffix: 'Broşür və Opsionlar',
        stripDesc: 'İstənilən aparatın rəqəmsal broşürünü şəkli gözünüzün önündə qalaraq açın, opsionları seçin və birbaşa təklif yaradın.'
    }
};

let activeBrochureId = null;
const selectedBrochureOpts = new Set();

function buildBrochureWaUrl(p, L) {
    const opts = (SITE.optionalModules && SITE.optionalModules[L]) || [];
    const chosen = [...selectedBrochureOpts].map(i => opts[i]?.title).filter(Boolean);
    const optText = chosen.length ? ` | Opsiyonlar: ${chosen.join(', ')}` : '';
    const msg = `${p.name} (${p.price})${optText} — teknik bilgi ve proje teklifi almak istiyorum.`;
    return `https://wa.me/905334947193?text=${encodeURIComponent(msg)}`;
}

function updateBrochureSelectionUI() {
    const L = currentLang;
    const bi = BROCHURE_I18N[L] || BROCHURE_I18N.tr;
    const prods = getProductsList();
    const p = prods.find(item => item.id === activeBrochureId);
    if (!p) return;

    const opts = (SITE.optionalModules && SITE.optionalModules[L]) || [];
    const chosenIdx = [...selectedBrochureOpts].filter(i => opts[i] && !opts[i].isStandard);

    const summaryEl = document.getElementById('pmSelectedSummary');
    if (summaryEl) {
        if (chosenIdx.length === 0) {
            summaryEl.innerHTML = `<p class="pm-sel-empty">${bi.selectedEmpty}</p>`;
        } else {
            summaryEl.innerHTML = `
                <div class="pm-sel-chips">
                    ${chosenIdx.map(idx => `<span class="pm-sel-chip">${opts[idx].icon} ${opts[idx].title} <button type="button" onclick="toggleBrochureOption(${idx})" aria-label="✕">✕</button></span>`).join('')}
                </div>`;
        }
    }

    const waBtn = document.getElementById('pmWaBtn');
    if (waBtn) {
        waBtn.href = buildBrochureWaUrl(p, L);
    }

    document.querySelectorAll('.pm-opt-card[data-opt-idx]').forEach(card => {
        const idx = parseInt(card.dataset.optIdx, 10);
        const isOn = selectedBrochureOpts.has(idx);
        card.classList.toggle('pm-opt-selected', isOn);
        const btn = card.querySelector('.pm-opt-toggle');
        if (btn) {
            btn.classList.toggle('active', isOn);
            btn.textContent = isOn ? `✓ ${bi.addedOption}` : `+ ${bi.addOption}`;
        }
    });
}

function toggleBrochureOption(idx) {
    if (selectedBrochureOpts.has(idx)) {
        selectedBrochureOpts.delete(idx);
    } else {
        selectedBrochureOpts.add(idx);
    }
    updateBrochureSelectionUI();
}

function copyBrochureLink(id) {
    const L = currentLang;
    const bi = BROCHURE_I18N[L] || BROCHURE_I18N.tr;
    const url = location.protocol === 'file:'
        ? `${location.href.split('?')[0]}?model=${id}`
        : `${location.origin}${location.pathname}?model=${id}`;
    const btn = document.getElementById('pmCopyBtn');
    const markDone = () => {
        if (!btn) return;
        const orig = btn.dataset.orig || btn.textContent;
        btn.dataset.orig = orig;
        btn.textContent = `✓ ${bi.linkCopied}`;
        setTimeout(() => { btn.textContent = orig; }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(markDone).catch(markDone);
    } else {
        markDone();
    }
}

function requestBrochureFormQuote(id) {
    const L = currentLang;
    const prods = getProductsList();
    const p = prods.find(item => item.id === id);
    const opts = (SITE.optionalModules && SITE.optionalModules[L]) || [];
    const chosen = [...selectedBrochureOpts].map(i => opts[i]?.title).filter(Boolean);
    closeProductModal();
    const sec = document.getElementById('iletisim');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
        const form = document.getElementById('contactForm');
        if (!form || !p) return;
        const sel = form.querySelector('select[name="alan"]');
        if (sel) sel.value = 'sulama';
        const ta = form.querySelector('textarea[name="mesaj"]');
        if (ta) {
            const optPart = chosen.length ? `\nOpsiyonlar: ${chosen.join(', ')}` : '';
            ta.value = `${p.name} (${p.price})${optPart}\n`;
            ta.focus();
        }
    }, 350);
}

function renderCartLabels(L) {
    const ci = CART_I18N[L] || CART_I18N.tr;
    const panel = document.getElementById('cartPanel');
    if (!panel) return;
    const h3 = panel.querySelector('.cart-header h3');
    if (h3) h3.textContent = ci.title;
    const setLbl = (name, txt) => {
        const inp = panel.querySelector(`[name="${name}"]`);
        const lbl = inp && inp.closest('.form-group') && inp.closest('.form-group').querySelector('label');
        if (lbl) lbl.textContent = txt;
    };
    setLbl('isim', ci.name);
    setLbl('email', ci.mail);
    setLbl('telefon', ci.phone);
    setLbl('not', ci.note);
    const sub = panel.querySelector('.cart-submit');
    if (sub) sub.textContent = ci.submit;
    const suc = document.getElementById('cartSuccess');
    if (suc) suc.textContent = ci.success;
}

// ─── ANA RENDER FONKSİYONU ───
function renderPage(lang) {
    const L = SUPPORTED_LANGS.includes(lang) ? lang : currentLang;
    document.documentElement.lang = L;
    document.documentElement.dir = (L === 'ar' || L === 'fa') ? 'rtl' : 'ltr';
    document.title = PAGE_TITLES[L] || PAGE_TITLES.tr;
    const langBtn = document.getElementById('langBtn');
    if (langBtn) langBtn.textContent = langLabels[L];
    renderNav(L);
    renderHero(L);
    renderStats(L);
    renderAbout(L);
    renderValueCompare(L);
    renderProducts(L);
    renderGrovia(L);
    renderAgriNexus(L);
    renderClimate(L);
    renderSensors(L);
    renderEngineering(L);
    renderContact(L);
    renderFooter(L);
    renderCartLabels(L);
    initScrollAnimations();
}

// ─── NAVİGASYON ───
function renderNav(L) {
    const n = SITE.nav[L];
    const seoLinks = {
        tr: { grovia: 'GROVIA Hücresi Rehberi', sulama: 'Sulama Makineleri Rehberi', sulamaAuto: 'Sulama Otomasyonu Rehberi', agrinexus: 'AgriNexus Sera SCADA', iklim: 'İklimlendirme Rehberi', ecph: 'EC / pH Ölçüm Rehberi', bitki: 'Bitki Gelişim & Hidroponik', otomasyon: 'Genel Sera Otomasyonu' },
        en: { grovia: 'GROVIA Cell Guide', sulama: 'Irrigation Machines Guide', sulamaAuto: 'Irrigation Automation Guide', agrinexus: 'AgriNexus Greenhouse SCADA', iklim: 'Climate Control Guide', ecph: 'EC / pH Measurement Guide', bitki: 'Plant Growth & Hydroponics', otomasyon: 'Greenhouse Automation' },
        ru: { grovia: 'Гид по GROVIA', sulama: 'Системы полива (Гид)', sulamaAuto: 'Автоматизация полива', agrinexus: 'AgriNexus SCADA', iklim: 'Климат-контроль (Гид)', ecph: 'Измерение EC / pH', bitki: 'Гидропоника и рост', otomasyon: 'Автоматизация теплиц' },
        ar: { grovia: 'دليل خلية GROVIA', sulama: 'دليل آلات الري', sulamaAuto: 'أتمتة الري والتسميد', agrinexus: 'AgriNexus SCADA', iklim: 'دليل التحكم بالمناخ', ecph: 'دليل قياس EC / pH', bitki: 'نمو النبات والزراعة المائية', otomasyon: 'أتمتة الدفيئات' },
        fa: { grovia: 'راهنمای سلول GROVIA', sulama: 'راهنمای دستگاه‌های آبیاری', sulamaAuto: 'اتوماسیون آبیاری گلخانه', agrinexus: 'اسکادای AgriNexus', iklim: 'راهنمای کنترل اقلیم', ecph: 'راهنمای سنجش EC / pH', bitki: 'رشد گیاه و هیدروپونیک', otomasyon: 'اتوماسیون گلخانه' },
        az: { grovia: 'GROVIA Hüceyrəsi Bələdçisi', sulama: 'Suvarma Aparatları Bələdçisi', sulamaAuto: 'Suvarma Avtomatikası', agrinexus: 'AgriNexus SCADA', iklim: 'İqlim Nəzarəti Bələdçisi', ecph: 'EC / pH Ölçüm Bələdçisi', bitki: 'Bitki İnkişafı və Hidroponika', otomasyon: 'İstixana Avtomatikası' }
    }[L] || { grovia: 'GROVIA', sulama: 'Sulama', sulamaAuto: 'Sulama Otomasyonu', agrinexus: 'AgriNexus', iklim: 'İklimlendirme', ecph: 'EC/pH', bitki: 'Bitki Gelişim', otomasyon: 'Otomasyon' };
    const intlLinks = `<hr class="nav-dd-sep"><a href="/" onclick="event.preventDefault(); setLang('tr'); document.querySelector('.hamburger')?.classList.remove('active'); document.getElementById('mobileMenu')?.classList.remove('active');">🇹🇷 Türkçe</a><a href="/en" onclick="event.preventDefault(); setLang('en'); document.querySelector('.hamburger')?.classList.remove('active'); document.getElementById('mobileMenu')?.classList.remove('active');">🇬🇧 English</a><a href="/ru" onclick="event.preventDefault(); setLang('ru'); document.querySelector('.hamburger')?.classList.remove('active'); document.getElementById('mobileMenu')?.classList.remove('active');">🇷🇺 Русский</a><a href="/ar" onclick="event.preventDefault(); setLang('ar'); document.querySelector('.hamburger')?.classList.remove('active'); document.getElementById('mobileMenu')?.classList.remove('active');">🇸🇦 العربية</a><a href="/fa" onclick="event.preventDefault(); setLang('fa'); document.querySelector('.hamburger')?.classList.remove('active'); document.getElementById('mobileMenu')?.classList.remove('active');">🇮🇷 فارسی</a><a href="/az" onclick="event.preventDefault(); setLang('az'); document.querySelector('.hamburger')?.classList.remove('active'); document.getElementById('mobileMenu')?.classList.remove('active');">🇦🇿 Azərbaycanca</a>`;
    document.getElementById('navLinks').innerHTML = `
        <li><a href="#hakkimizda">${n.about}</a></li>
        <li class="nav-dropdown-parent">
            <a href="#urunler" class="nav-dropdown-trigger">${n.products} ▾</a>
            <div class="nav-dropdown-menu">
                <a href="#urunler">${n.products}</a>
                <a href="#grovia">${n.grovia || 'GROVIA'}</a>
                <a href="#iklimlendirme">${n.climate}</a>
                <a href="#sensorler">${n.sensors}</a>
                <hr class="nav-dd-sep">
                <a href="/grovia-sera-otomasyon">${seoLinks.grovia}</a>
                <a href="/sera-sulama-makinesi">${seoLinks.sulama}</a>
                <a href="/sulama-otomasyonu">${seoLinks.sulamaAuto}</a>
                <a href="/agrinexus-sera-scada">${seoLinks.agrinexus}</a>
                <a href="/sera-iklimlendirme">${seoLinks.iklim}</a>
                <a href="/ec-ph-olcum">${seoLinks.ecph}</a>
                <a href="/bitki-gelisim-kontrol">${seoLinks.bitki}</a>
                <a href="/sera-otomasyon">${seoLinks.otomasyon}</a>
            </div>
        </li>
        <li><a href="#grovia">${n.grovia || 'GROVIA'}</a></li>
        <li><a href="#agrinexus">${n.agrinexus}</a></li>
        <li><a href="#iklimlendirme">${n.climate}</a></li>
        <li><a href="#iletisim">${n.contact}</a></li>`;
    document.getElementById('navCta').textContent = n.cta;
    document.getElementById('mobileMenu').innerHTML = `
        <a href="#hakkimizda">${n.about}</a>
        <a href="#urunler">${n.products}</a>
        <a href="#grovia">${n.grovia || 'GROVIA'}</a>
        <a href="#agrinexus">${n.agrinexus}</a>
        <a href="#iklimlendirme">${n.climate}</a>
        <a href="#sensorler">${n.sensors}</a>
        <a href="/grovia-sera-otomasyon">${seoLinks.grovia}</a>
        <a href="/sera-sulama-makinesi">${seoLinks.sulama}</a>
        <a href="/sulama-otomasyonu">${seoLinks.sulamaAuto}</a>
        <a href="/agrinexus-sera-scada">${seoLinks.agrinexus}</a>
        <a href="/sera-otomasyon">${seoLinks.otomasyon}</a>
        <a href="#iletisim">${n.contact}</a>
        ${intlLinks}`;
}

// ─── HERO ───
function renderHero(L) {
    const h = SITE.hero[L];
    document.getElementById('heroContent').innerHTML = `
        <p class="hero-eyebrow">${h.eyebrow}</p>
        <h1>${h.h1}</h1>
        <p class="hero-desc">${h.desc}</p>
        <div class="hero-buttons">
            <a href="#urunler" class="btn-primary">${h.btn1}</a>
            <a href="#grovia" class="btn-outline">${h.btn2}</a>
            ${h.btn3 ? `<a href="#iletisim" class="btn-ghost-link">${h.btn3}</a>` : ''}
        </div>`;
}

// ─── STATS ───
function renderStats(L) {
    const s = SITE.stats[L];
    document.getElementById('statsInner').innerHTML = s.map((st, i) =>
        `<div class="stat-item reveal-up ${i > 0 ? 'delay-' + i : ''}">
            <div class="stat-number" data-count="${st.val}" data-suffix="${st.suffix}">0</div>
            <div class="stat-label">${st.label}</div>
        </div>`
    ).join('');
}

// ─── HAKKIMIZDA ───
function renderAbout(L) {
    const a = SITE.about[L];
    document.getElementById('aboutContent').innerHTML = `
        <p class="section-eyebrow">${a.eyebrow}</p>
        <h2>${a.h2}</h2>
        <p>${a.p1}</p>
        <p>${a.p2}</p>
        <div class="about-features">
            ${a.features.map(f => `
                <div class="about-feature">
                    <div class="feature-icon">${f.icon}</div>
                    <div><h4>${f.title}</h4><p>${f.desc}</p></div>
                </div>`).join('')}
        </div>`;
}

// ─── NEDEN OK OTOMASYON (DEĞER & İKNA) ───
function renderValueCompare(L) {
    const vc = SITE.valueCompare && SITE.valueCompare[L];
    const headerEl = document.getElementById('valueHeader');
    const gridEl = document.getElementById('valueGrid');
    if (!vc || !headerEl || !gridEl) return;
    headerEl.innerHTML = `
        <p class="section-eyebrow">${vc.eyebrow}</p>
        <h2>${vc.h2}</h2>
        <p class="section-desc">${vc.desc}</p>`;
    gridEl.innerHTML = vc.items.map((item, i) => `
        <div class="value-card reveal-up ${i > 0 ? 'delay-' + Math.min(i, 3) : ''}">
            <div class="value-icon">${item.icon}</div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        </div>`).join('');
}

// ─── ÜRÜNLER ───
function renderProducts(L) {
    const ps = SITE.productsSection[L];
    const guideTxt = {
        tr: 'Tüm Sulama Modelleri & Opsiyon Karşılaştırma Sayfası →',
        en: 'Full Irrigation Models & Options Page →',
        ru: 'Все модели полива и опции подробно →',
        ar: '← صفحة مقارنة كافة آلات الري والخيارات',
        fa: 'صفحه مقایسه کامل مدل‌های آبیاری و آپشن‌ها ←',
        az: 'Bütün Suvarma Modelləri və Opsionların Müqayisəsi →'
    }[L];
    document.getElementById('productsHeader').innerHTML = `
        <p class="section-eyebrow">${ps.eyebrow}</p>
        <h2>${ps.h2}</h2>
        <p class="section-desc">${ps.desc}</p>
        <a href="/sera-sulama-makinesi" class="section-guide-link">${guideTxt}</a>`;

    const prods = getProductsList();
    document.getElementById('productsGrid').innerHTML = prods.map((p, i) => {
        const badgeClass = p.id === 'promix' ? 'badge-popular' : p.id === 'promax' ? 'badge-pro' : p.id === 'alp2017' ? 'badge-flagship' : '';
        const wideClass = p.wide ? 'product-card-wide' : '';
        const delays = ['', '', 'delay-2', 'delay-3'];
        const specKeys = p.specLabels || [];
        return `<div class="product-card ${wideClass} reveal-up ${delays[i] || ''}">
            <div class="product-img-wrap" onclick="openProductModal('${p.id}')" style="cursor:pointer" title="${p.name} — ${ps.detailBtn}">
                <img src="${p.image}" alt="${p.name}">
                <span class="product-badge ${badgeClass}">${p.badge[L]}</span>
            </div>
            <div class="product-body">
                <div class="product-main-col">
                    <div class="product-std-badge">✓ ${ps.standardTitle}</div>
                    <h3 onclick="openProductModal('${p.id}')" style="cursor:pointer">${p.name}</h3>
                    <p class="product-tagline">${p.tagline[L]}</p>
                    <ul class="product-specs">
                        ${(p.specs[L] || []).map((s, j) => `<li><strong>${ps[specKeys[j]] || ''}:</strong> ${s}</li>`).join('')}
                    </ul>
                    <button type="button" class="product-opt-link" onclick="openProductModal('${p.id}', true)">${ps.optionalShort.replace('↓', '↗')}</button>
                </div>
                <div class="product-footer">
                    <div class="product-price">${p.price} <span>${ps.exVat}</span></div>
                    <div class="product-actions">
                        <button type="button" class="btn-detail-modal" onclick="openProductModal('${p.id}')">${ps.detailBtn}</button>
                        <button type="button" class="add-to-cart-btn" onclick="addToCart('${p.name.replace(/'/g, "\\'")}','${p.price}')">${ps.addCart}</button>
                    </div>
                </div>
            </div>
        </div>`;
    }).join('');

    const optBox = document.getElementById('sharedOptionsBox');
    const opts = SITE.optionalModules && SITE.optionalModules[L];
    const bi = BROCHURE_I18N[L] || BROCHURE_I18N.tr;
    const capData = SITE.plcCapacity && SITE.plcCapacity[L];
    const capHtml = (window.OKVisualDemos && typeof window.OKVisualDemos.renderCapacityMatrix === 'function' && capData)
        ? window.OKVisualDemos.renderCapacityMatrix(L, capData)
        : '';
    if (optBox && opts) {
        optBox.setAttribute('id', 'sharedOptionsBox');
        optBox.innerHTML = `
            <div class="shared-software-banner">
                <div class="ssb-icon">🚀</div>
                <div>
                    <h4>${ps.softwareBannerTitle}</h4>
                    <p>${ps.softwareBannerDesc}</p>
                </div>
            </div>
            ${capHtml}
            <div class="shared-brochure-strip" id="opsiyonel-moduller">
                <div class="sbs-head">
                    <div>
                        <h3>${ps.optionalTitle}</h3>
                        <p>${bi.stripDesc}</p>
                    </div>
                    <span class="opt-price-pill">${ps.modalOptBadge}</span>
                </div>
                <div class="sbs-models-grid">
                    ${prods.map(m => `
                        <button type="button" class="sbs-model-btn" onclick="openProductModal('${m.id}', true)">
                            <img src="${m.image}" alt="${m.name}" width="54" height="54" loading="lazy">
                            <div>
                                <strong>${m.name}</strong>
                                <span>${m.price} · ${bi.openBrochureSuffix} →</span>
                            </div>
                        </button>`).join('')}
                </div>
            </div>`;
    }
}

function focusGroviaUnitFromCard(unitKey) {
    const stageId = 'groviaInteractiveStage';
    const root = document.getElementById(stageId + '_root') || document.getElementById(stageId);
    const autoBtn = root && root.querySelector(`[data-okvd-auto="${stageId}"].is-playing`);
    if (autoBtn) autoBtn.click();
    if (window.OKVisualDemos && typeof window.OKVisualDemos.selectGroviaUnit === 'function') {
        window.OKVisualDemos.selectGroviaUnit(stageId, unitKey);
    }
    document.querySelectorAll('.grovia-unit-card[data-unit-key]').forEach(card => {
        const isSel = card.getAttribute('data-unit-key') === unitKey;
        card.classList.toggle('is-selected', isSel);
        card.setAttribute('aria-pressed', isSel ? 'true' : 'false');
    });
    if (root) {
        root.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// ─── GROVIA OTOMASYON HÜCRESİ ───
function renderGrovia(L) {
    const g = SITE.grovia && SITE.grovia[L];
    const el = document.getElementById('groviaContent');
    if (!g || !el) return;
    const hasVd = Boolean(window.OKVisualDemos && typeof window.OKVisualDemos.renderGroviaStageHtml === 'function');
    const stageHtml = hasVd
        ? `<div class="grovia-stage-wrap reveal-up" id="groviaInteractiveStageWrap">${window.OKVisualDemos.renderGroviaStageHtml('groviaInteractiveStage', L)}</div>`
        : '';
    el.innerHTML = `
        <div class="grovia-top-grid">
            <div class="grovia-intro reveal-up">
                <p class="section-eyebrow eyebrow-light">${g.eyebrow}</p>
                <h2>${g.h2}</h2>
                <p class="grovia-desc">${g.desc}</p>
                <div class="grovia-price-pill">📐 ${g.priceBadge}</div>
                <div class="grovia-cta-row">
                    <a href="/grovia-sera-otomasyon" class="btn-primary">${g.detailBtn}</a>
                    <a href="#iletisim" class="btn-grovia-outline">${g.quoteBtn}</a>
                    <a href="https://wa.me/905334947193?text=${encodeURIComponent('GROVIA Otomasyon Hücresi hakkında teknik bilgi ve teklif almak istiyorum.')}" target="_blank" class="btn-grovia-wa">💬 ${g.whatsappBtn}</a>
                </div>
            </div>
            <div class="grovia-visual-col reveal-up delay-1">
                <img src="grovia-showcase.png" alt="GROVIA Modüler Sera Otomasyon Hücresi" class="grovia-showcase-img" width="760" height="440">
            </div>
        </div>

        <div class="grovia-platforms-bar reveal-up">
            <span class="gpb-label">${g.platformsTitle}</span>
            <div class="gpb-pills">
                ${(g.platforms || []).map(p => `<span class="grovia-platform-pill">${p}</span>`).join('')}
            </div>
        </div>

        <div class="grovia-modes-grid reveal-up">
            ${g.modes.map(m => `
                <div class="grovia-mode-card">
                    <div class="gmc-icon">${m.icon}</div>
                    <h4>${m.title}</h4>
                    <p>${m.desc}</p>
                </div>`).join('')}
        </div>

        ${stageHtml}

        <div class="grovia-features-grid reveal-up">
            ${g.features.map(f => `
                <div class="anx-feature grovia-feature-card">
                    <div class="anx-icon">${f.icon}</div>
                    <div><h4>${f.title}</h4><p>${f.desc}</p></div>
                </div>`).join('')}
        </div>

        <div class="grovia-units-block reveal-up">
            <div class="grovia-units-header">
                <h3>${g.unitsTitle}</h3>
                <p>${g.unitsDesc}</p>
            </div>
            <div class="grovia-units-grid">
                ${(g.unitCapabilities || []).map(u => {
                    const miniSvg = (window.OKVisualDemos && typeof window.OKVisualDemos.renderGroviaUnitMini === 'function' && u.unitKey)
                        ? window.OKVisualDemos.renderGroviaUnitMini(u.unitKey)
                        : '';
                    const uKey = u.unitKey || '';
                    return `
                    <div class="grovia-unit-card" role="button" tabindex="0" aria-pressed="false" data-unit-key="${uKey}" onclick="focusGroviaUnitFromCard('${uKey}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();focusGroviaUnitFromCard('${uKey}');}">
                        <div class="guc-head">
                            ${miniSvg || `<span class="guc-icon">${u.icon}</span>`}
                            <h4>${u.title}</h4>
                        </div>
                        <p>${u.desc}</p>
                    </div>`;
                }).join('')}
            </div>
        </div>`;

    if (window.OKVisualDemos && typeof window.OKVisualDemos.initGroviaStage === 'function') {
        window.OKVisualDemos.initGroviaStage('groviaInteractiveStage', L);
    }
}

// ─── TAM EKRAN DİJİTAL MAKİNE BROŞÜRÜ & OPSİYON YAPILANDIRICI ───
function openProductModal(id, focusOptions = false, skipHistory = false) {
    const L = currentLang;
    const ps = SITE.productsSection[L];
    const bi = BROCHURE_I18N[L] || BROCHURE_I18N.tr;
    const prods = getProductsList();
    const p = prods.find(item => item.id === id);
    const overlay = document.getElementById('productModalOverlay');
    const modal = document.getElementById('productModal');
    if (!p || !overlay || !modal) return;

    activeBrochureId = p.id;
    if (!skipHistory && location.protocol !== 'file:' && window.history && window.history.pushState) {
        const sp = new URLSearchParams(location.search);
        if (sp.get('model') !== p.id) {
            sp.set('model', p.id);
            const nextUrl = `${location.pathname}?${sp.toString()}`;
            window.history.pushState({ model: p.id }, '', nextUrl);
        }
    }

    const opts = (SITE.optionalModules && SITE.optionalModules[L]) || [];
    const stdOpts = opts.map((o, idx) => ({ o, idx })).filter(x => x.o.isStandard);
    const addOpts = opts.map((o, idx) => ({ o, idx })).filter(x => !x.o.isStandard);
    const specKeys = p.specLabels || [];
    const badgeClass = p.id === 'promix' ? 'badge-popular' : p.id === 'promax' ? 'badge-pro' : p.id === 'alp2017' ? 'badge-flagship' : '';

    modal.className = 'product-modal pm-brochure';
    modal.innerHTML = `
        <div class="pm-topbar">
            <div class="pm-model-tabs" role="tablist">
                ${prods.map(m => `<button type="button" role="tab" aria-selected="${m.id === p.id}" class="pm-model-tab ${m.id === p.id ? 'active' : ''}" onclick="openProductModal('${m.id}', false, false)">${m.name}</button>`).join('')}
            </div>
            <div class="pm-top-tools">
                <button type="button" class="pm-tool-btn" id="pmCopyBtn" onclick="copyBrochureLink('${p.id}')">🔗 ${bi.copyLinkBtn}</button>
                <button type="button" class="pm-tool-btn" onclick="window.print()">🖨️ ${bi.printBtn}</button>
                <button type="button" class="pm-close" onclick="closeProductModal()" aria-label="${ps.modalClose}">✕</button>
            </div>
        </div>

        <div class="pm-catalog-layout">
            <aside class="pm-left-col">
                <div class="pm-hero-img-wrap" title="${bi.zoomHint}">
                    <img src="${p.image}" alt="${p.name}" class="pm-hero-img">
                    <span class="product-badge ${badgeClass}">${p.badge[L]}</span>
                    <span class="pm-zoom-pill">🔍</span>
                </div>
                <span class="pm-std-pill">✓ ${ps.modalStdBadge}</span>
                <h3>${p.name}</h3>
                <p class="pm-tagline">${p.tagline[L]}</p>
                <div class="pm-price">${p.price} <span>${ps.exVat}</span></div>

                <div class="pm-selected-box">
                    <div class="pm-sel-head">
                        <strong>${bi.selectedTitle}</strong>
                        <span class="opt-price-pill">${ps.modalOptBadge}</span>
                    </div>
                    <div id="pmSelectedSummary"></div>
                </div>

                <div class="pm-left-actions">
                    <a id="pmWaBtn" href="${buildBrochureWaUrl(p, L)}" target="_blank" class="btn-primary pm-wa-btn">💬 ${bi.waSelectedBtn}</a>
                    <button type="button" class="btn-detail-modal pm-form-btn" onclick="requestBrochureFormQuote('${p.id}')">📩 ${bi.formQuoteBtn}</button>
                    <button type="button" class="add-to-cart-btn pm-cart-btn" onclick="closeProductModal(); addToCart('${p.name.replace(/'/g, "\\'")}','${p.price}')">${ps.addCart}</button>
                </div>
            </aside>

            <div class="pm-right-col" id="pmRightCol">
                <section class="pm-section">
                    <div class="pm-sec-head">
                        <h4>⚙️ ${bi.stdHardwareTitle}</h4>
                    </div>
                    <div class="pm-specs-grid">
                        ${(p.specs[L] || []).map((s, j) => `
                            <div class="pm-spec-tile">
                                <span class="pm-spec-lbl">${ps[specKeys[j]] || ''}</span>
                                <strong>${s}</strong>
                            </div>`).join('')}
                    </div>
                    <div class="pm-software-note">
                        <strong>🚀 ${ps.softwareBannerTitle}</strong>
                        <p>${ps.softwareBannerDesc}</p>
                    </div>
                </section>

                ${stdOpts.length ? `
                <section class="pm-section pm-std-section">
                    ${stdOpts.map(({ o }) => {
                        const animHtml = (o.animKey && window.OKVisualDemos && typeof window.OKVisualDemos.renderOptionAnim === 'function')
                            ? `<div class="pm-opt-anim-wrap">${window.OKVisualDemos.renderOptionAnim(o.animKey, L)}</div>`
                            : '';
                        return `
                        <div class="opt-mod-card opt-mod-card-wide pm-std-soft-card">
                            <div class="opt-mod-top">
                                <div class="opt-mod-title-wrap">
                                    <span class="opt-mod-icon">${o.icon}</span>
                                    <div>
                                        <h4>${o.title}</h4>
                                        <p class="opt-mod-fullname">${o.fullName}</p>
                                    </div>
                                </div>
                                <span class="opt-badge-std">${ps.optStdTag}</span>
                            </div>
                            <div class="pm-opt-body-grid ${animHtml ? 'has-anim' : ''}">
                                <div class="pm-opt-copy">
                                    <div class="opt-mod-what"><strong>${ps.optWhatLabel}:</strong> ${o.what}</div>
                                    <div class="opt-mod-benefit"><strong>✓ ${ps.optBenefitLabel}:</strong> ${o.benefit}</div>
                                </div>
                                ${animHtml}
                            </div>
                        </div>`;
                    }).join('')}
                </section>` : ''}

                <section class="pm-section" id="pmOptionsAnchor">
                    <div class="pm-opt-head">
                        <h4>➕ ${bi.optAddableTitle}</h4>
                        <span class="opt-price-pill">${ps.modalOptBadge}</span>
                    </div>
                    <p class="pm-opt-note">${ps.optionalNote}</p>
                    <div class="pm-opts-cards">
                        ${addOpts.map(({ o, idx }) => {
                            const animHtml = (o.animKey && window.OKVisualDemos && typeof window.OKVisualDemos.renderOptionAnim === 'function')
                                ? `<div class="pm-opt-anim-wrap">${window.OKVisualDemos.renderOptionAnim(o.animKey, L)}</div>`
                                : '';
                            return `
                            <div class="pm-opt-card ${selectedBrochureOpts.has(idx) ? 'pm-opt-selected' : ''}" data-opt-idx="${idx}">
                                <div class="pm-opt-card-top">
                                    <div class="pm-opt-title-wrap">
                                        <span class="pm-opt-icon">${o.icon}</span>
                                        <div>
                                            <h5>${o.title}</h5>
                                            <small class="pm-opt-full">${o.fullName}</small>
                                        </div>
                                    </div>
                                    <button type="button" class="pm-opt-toggle ${selectedBrochureOpts.has(idx) ? 'active' : ''}" onclick="toggleBrochureOption(${idx})">${selectedBrochureOpts.has(idx) ? '✓ ' + bi.addedOption : '+ ' + bi.addOption}</button>
                                </div>
                                <div class="pm-opt-body-grid ${animHtml ? 'has-anim' : ''}">
                                    <div class="pm-opt-copy">
                                        <p class="pm-opt-what"><strong>${ps.optWhatLabel}:</strong> ${o.what}</p>
                                        <p class="pm-opt-ben"><strong>✓ ${ps.optBenefitLabel}:</strong> ${o.benefit}</p>
                                    </div>
                                    ${animHtml}
                                </div>
                            </div>`;
                        }).join('')}
                    </div>
                </section>
            </div>
        </div>`;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateBrochureSelectionUI();

    const rightCol = document.getElementById('pmRightCol');
    if (rightCol) {
        if (focusOptions) {
            const anchor = document.getElementById('pmOptionsAnchor');
            if (anchor) setTimeout(() => anchor.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        } else {
            rightCol.scrollTop = 0;
        }
    }
}

function closeProductModal(fromPopState = false) {
    activeBrochureId = null;
    const overlay = document.getElementById('productModalOverlay');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
    if (!fromPopState && location.protocol !== 'file:' && window.history && window.history.replaceState) {
        const sp = new URLSearchParams(location.search);
        if (sp.has('model')) {
            sp.delete('model');
            const qs = sp.toString();
            const nextUrl = location.pathname + (qs ? '?' + qs : '') + location.hash;
            window.history.replaceState(null, '', nextUrl);
        }
    }
}

window.addEventListener('popstate', () => {
    const m = new URLSearchParams(location.search).get('model');
    if (m && getProductsList().some(x => x.id === m)) {
        openProductModal(m, false, true);
    } else if (activeBrochureId) {
        closeProductModal(true);
    }
});

// ─── AGRINEXUS ───
function renderAgriNexus(L) {
    const a = SITE.agrinexus[L];
    document.getElementById('agrinexusContent').innerHTML = `
        <p class="section-eyebrow eyebrow-light">${a.eyebrow}</p>
        <h2>${a.h2}</h2>
        ${a.modularBadge ? `<div class="anx-modular-badge">🧩 ${a.modularBadge}</div>` : ''}
        <p class="agrinexus-desc">${a.desc}</p>
        ${a.platforms ? `<div class="anx-platforms-row">${a.platforms.map(pl => `<span class="anx-platform-pill">${pl}</span>`).join('')}</div>` : ''}
        <div class="anx-features-grid">
            ${a.features.map(f => `
                <div class="anx-feature">
                    <div class="anx-icon">${f.icon}</div>
                    <div><h4>${f.title}</h4><p>${f.desc}</p></div>
                </div>`).join('')}
        </div>`;
}

// ─── İKLİMLENDİRME ───
function renderClimate(L) {
    const cs = SITE.climateSection[L];
    const climateGuide = {
        tr: 'Sera İklimlendirme & VPD/DLI Detay Sayfası →',
        en: 'Greenhouse Climate & VPD/DLI Guide →',
        ru: 'Подробнее о климат-контроле и VPD/DLI →',
        ar: '← دليل التحكم بالمناخ وVPD/DLI',
        fa: 'راهنمای کامل کنترل اقلیم گلخانه و VPD/DLI ←',
        az: 'İstixana İqlim Nəzarəti və VPD/DLI Səhifəsi →'
    }[L];
    document.getElementById('climateHeader').innerHTML = `
        <p class="section-eyebrow">${cs.eyebrow}</p>
        <h2>${cs.h2}</h2>
        <p class="section-desc">${cs.desc}</p>
        <a href="/sera-iklimlendirme" class="section-guide-link">${climateGuide}</a>`;

    const items = getClimateList();
    document.getElementById('climateGrid').innerHTML = items.map((c, i) => {
        const featured = c.featured ? 'climate-card-featured' : '';
        const flagship = c.flagship ? 'climate-card-flagship' : '';
        const delays = ['', 'delay-1', 'delay-2', '', 'delay-1', 'delay-2'];
        const badgeClass = c.featured ? 'badge-popular' : c.flagship ? 'badge-flagship' : c.sectors >= 4 ? 'badge-pro' : '';
        const popLabel = c.popularLabel ? `<div class="climate-popular">${c.popularLabel[L]}</div>` : '';
        return `<div class="climate-product-card ${featured} ${flagship} reveal-up ${delays[i]}">
            ${popLabel}
            <div class="climate-product-img">
                <img src="${c.image}" alt="${c.name[L]}">
                <span class="climate-badge ${badgeClass}">${c.badge[L]}</span>
            </div>
            <div class="climate-product-body">
                <h3>${c.name[L]}</h3>
                <p class="climate-product-desc">${c.desc[L]}</p>
                <ul class="climate-specs">
                    ${c.specs[L].map(s => `<li>${s}</li>`).join('')}
                </ul>
                <div class="climate-product-footer">
                    <div class="climate-price">${c.price} <span>${cs.exVat}</span></div>
                    <button class="add-to-cart-btn" onclick="addToCart('${c.name[L].replace(/'/g, "\\'")}','${c.price}')">${cs.addCart}</button>
                </div>
            </div>
        </div>`;
    }).join('');
}

// ─── SENSÖR & ÖLÇÜM ───
let activeSensorFilter = 'all';
function renderSensors(L) {
    const ss = SITE.sensorsSection[L];
    const sensorGuide = {
        tr: 'EC / pH Ölçüm & PID Auto-Tune Rehberi →',
        en: 'EC / pH Measurement & PID Guide →',
        ru: 'Подробнее об измерении EC / pH →',
        ar: '← دليل قياس EC و pH',
        fa: 'راهنمای سنجش EC / pH و دوزینگ PID Auto-Tune ←',
        az: 'EC / pH Ölçüm və PID Auto-Tune Bələdçisi →'
    }[L];
    const exVatLbl = (CART_I18N[L] && CART_I18N[L].exVat) || 'KDV Dahil';
    document.getElementById('sensorsHeader').innerHTML = `
        <p class="section-eyebrow">${ss.eyebrow}</p>
        <h2>${ss.h2.replace('\n', '<br>')}</h2>
        <p class="section-desc">${ss.desc}</p>
        <a href="/ec-ph-olcum" class="section-guide-link">${sensorGuide}</a>`;

    // Kategori filtreleri
    const categories = [
        { key: 'all', tr: 'Tümü', en: 'All', ru: 'Все', ar: 'الكل', fa: 'همه', az: 'Hamısı' },
        { key: 'machine', tr: 'Makine', en: 'Machine', ru: 'Машина', ar: 'آلة', fa: 'دستگاه', az: 'Aparat' },
        { key: 'transmitter', tr: 'Transmitter', en: 'Transmitter', ru: 'Трансмиттер', ar: 'محول', fa: 'ترانسمیتر', az: 'Transmitter' },
        { key: 'metre', tr: 'Ölçüm Cihazı', en: 'Meter', ru: 'Измеритель', ar: 'جهاز قياس', fa: 'سنجنده', az: 'Ölçü Cihazı' },
        { key: 'probe', tr: 'Prob & Sensör', en: 'Probe & Sensor', ru: 'Датчик', ar: 'مسبار', fa: 'پراب و سنسور', az: 'Prob və Sensor' },
        { key: 'valve', tr: 'Vana', en: 'Valve', ru: 'Клапан', ar: 'صمام', fa: 'شیربرقی', az: 'Klapan' },
    ];

    document.getElementById('sensorsFilter').innerHTML = categories.map(c =>
        `<button class="sensor-filter-btn ${activeSensorFilter === c.key ? 'active' : ''}" onclick="filterSensors('${c.key}')">${c[L]}</button>`
    ).join('');

    const items = getSensorsList().filter(s => activeSensorFilter === 'all' || s.category === activeSensorFilter);

    document.getElementById('sensorsGrid').innerHTML = items.map((s, i) => {
        const name = typeof s.name === 'string' ? s.name : (s.name[L] || s.name.tr || '');
        const tagline = (s.tagline && s.tagline[L]) || '';
        const badge = (s.badge && s.badge[L]) || '';
        const specs = (s.specs && s.specs[L]) || [];
        const delays = ['', 'delay-1', 'delay-2', '', 'delay-1', 'delay-2', '', 'delay-1', 'delay-2', '', '', ''];
        return `<div class="sensor-card reveal-up ${delays[i] || ''}">
            <div class="sensor-card-img">
                <img src="${s.image}" alt="${name}" loading="lazy">
                <span class="sensor-badge">${badge}</span>
            </div>
            <div class="sensor-card-header">
                <span class="sensor-partner">${ss.partner}</span>
            </div>
            <div class="sensor-card-body">
                <h3>${name}</h3>
                <p class="sensor-tagline">${tagline}</p>
                <ul class="sensor-specs">
                    ${specs.map(sp => `<li>✓ ${sp}</li>`).join('')}
                </ul>
                ${s.price ? `<p class="sensor-price">${s.price} <span style="font-size:0.7em;font-weight:400;opacity:0.7">${exVatLbl}</span></p>` : ''}
            </div>
            <div class="sensor-card-footer">
                <a href="https://wa.me/905066800525?text=${encodeURIComponent(name + ' hakkında bilgi almak istiyorum')}" class="sensor-inquiry-btn" target="_blank">${ss.inquiryBtn}</a>
            </div>
        </div>`;
    }).join('');
}

function filterSensors(cat) {
    activeSensorFilter = cat;
    renderSensors(currentLang);
    // Yeni oluşturulan kartlara visible class'ı ekle (IntersectionObserver yeniden observe etmez)
    document.querySelectorAll('#sensorsGrid .sensor-card').forEach(el => {
        el.classList.add('visible');
    });
}

// ─── MÜHENDİSLİK ───
function renderEngineering(L) {
    const e = SITE.engineering[L];
    document.getElementById('engineeringHeader').innerHTML = `
        <p class="section-eyebrow">${e.eyebrow}</p>
        <h2>${e.h2}</h2>`;
    document.getElementById('engineeringGrid').innerHTML = e.items.map(f => `
        <div class="about-feature reveal-up">
            <div class="feature-icon">${f.icon}</div>
            <div><h4>${f.title}</h4><p>${f.desc}</p></div>
        </div>`).join('');
}

// ─── İLETİŞİM ───
function renderContact(L) {
    const c = SITE.contact[L];
    const ppl = SITE.people;
    document.getElementById('contactHeader').innerHTML = `
        <p class="section-eyebrow">${c.eyebrow}</p>
        <h2>${c.h2}</h2>
        <p class="section-desc">${c.desc}</p>`;

    document.getElementById('contactGrid').innerHTML = `
        <div class="contact-info reveal-up">
            <div class="contact-detail">
                <div class="contact-icon">🏢</div>
                <div><strong>${c.officeTitle}</strong><p>${c.officeDesc}</p></div>
            </div>
            <div class="contact-detail">
                <div class="contact-icon">📍</div>
                <div><strong>${({ tr: 'Adres', en: 'Address', ru: 'Адрес', ar: 'العنوان', fa: 'نشانی', az: 'Ünvan' })[L] || 'Address'}</strong><p>${c.address}</p></div>
            </div>
            ${ppl.map(p => `<div class="contact-detail">
                <div class="contact-icon">👤</div>
                <div><strong>${p.name}</strong><p>📧 ${p.email}<br>📞 ${p.phone}</p></div>
            </div>`).join('')}
        </div>
        <form class="contact-form reveal-up delay-1" name="iletisim" method="POST" id="contactForm">
            <input type="hidden" name="form-name" value="iletisim">
            <div class="form-group"><label>${c.formName}</label><input type="text" name="isim" required></div>
            <div class="form-group"><label>${c.formEmail}</label><input type="email" name="email" required></div>
            <div class="form-group">
                <label>${c.formArea}</label>
                <select name="alan">
                    <option value="">${c.formSelect}</option>
                    <option value="sulama">${c.formOpt1}</option>
                    <option value="grovia">${c.formOptGrovia || 'GROVIA Otomasyon Hücresi'}</option>
                    <option value="iklim">${c.formOpt2}</option>
                    <option value="agrinexus">${c.formOpt3}</option>
                    <option value="proje">${c.formOpt4}</option>
                    <option value="diger">${c.formOpt5}</option>
                </select>
            </div>
            <div class="form-group"><label>${c.formMsg}</label><textarea name="mesaj" placeholder="${c.formMsg.toLowerCase()}..."></textarea></div>
            <button type="submit" class="form-submit">${c.formBtn}</button>
            <div class="form-success" id="formSuccess">${c.formSuccess}</div>
        </form>`;
}

// ─── FOOTER ───
function renderFooter(L) {
    const f = SITE.footer[L];
    const n = SITE.nav[L];
    const ppl = SITE.people;
    const c = SITE.contact[L];
    const vb = (SITE.visitorBar && SITE.visitorBar[L]) || {};
    const guideLabels = {
        tr: { grovia: 'GROVIA Otomasyon Hücresi', sulama: 'Sera Sulama Makinesi', sulamaAuto: 'Sulama Otomasyonu', agrinexus: 'AgriNexus Sera SCADA', iklim: 'Sera İklimlendirme', ecph: 'EC / pH Ölçüm Sistemleri', bitki: 'Bitki Gelişim & Hidroponik', otomasyon: 'Sera Otomasyon Sistemleri' },
        en: { grovia: 'GROVIA Automation Cell', sulama: 'Irrigation Machines', sulamaAuto: 'Irrigation Automation', agrinexus: 'AgriNexus Greenhouse SCADA', iklim: 'Greenhouse Climate', ecph: 'EC / pH Measurement', bitki: 'Plant Growth & Hydroponics', otomasyon: 'Greenhouse Automation' },
        ru: { grovia: 'Ячейка GROVIA', sulama: 'Системы полива', sulamaAuto: 'Автоматизация полива', agrinexus: 'AgriNexus SCADA', iklim: 'Климат-контроль', ecph: 'Измерение EC / pH', bitki: 'Гидропоника и рост', otomasyon: 'Автоматизация теплиц' },
        ar: { grovia: 'خلية GROVIA', sulama: 'آلات الري والتسميد', sulamaAuto: 'أتمتة الري والتسميد', agrinexus: 'AgriNexus SCADA', iklim: 'مناخ الدفيئة', ecph: 'قياس EC و pH', bitki: 'نمو النبات والزراعة المائية', otomasyon: 'أتمتة الدفيئات' },
        fa: { grovia: 'سلول اتوماسیون GROVIA', sulama: 'دستگاه آبیاری گلخانه', sulamaAuto: 'اتوماسیون آبیاری گلخانه', agrinexus: 'اسکادای AgriNexus', iklim: 'کنترل اقلیم گلخانه', ecph: 'سیستم‌های سنجش EC / pH', bitki: 'رشد گیاه و هیدروپونیک', otomasyon: 'سیستم‌های اتوماسیون گلخانه' },
        az: { grovia: 'GROVIA Avtomatika Hüceyrəsi', sulama: 'İstixana Suvarma Aparatı', sulamaAuto: 'Suvarma Avtomatikası', agrinexus: 'AgriNexus SCADA', iklim: 'İstixana İqlim Nəzarəti', ecph: 'EC / pH Ölçüm Sistemləri', bitki: 'Bitki İnkişafı və Hidroponika', otomasyon: 'İstixana Avtomatika Sistemləri' }
    }[L];
    document.getElementById('footerSection').innerHTML = `
        <div class="footer-inner footer-inner-5">
            <div class="footer-brand">
                <div class="nav-logo"><img src="ok-icon.png" alt="OK Otomasyon - Sera Sulama ve Gübreleme Makineleri" class="nav-logo-img" width="40" height="40" loading="lazy"><span class="logo-k">K</span><span class="logo-divider"></span><span class="logo-accent">OTOMASYON</span></div>
                <p>${f.desc}</p>
            </div>
            <div class="footer-links">
                <h4>${f.quickLinks}</h4>
                <a href="#">${f.home}</a>
                <a href="#hakkimizda">${n.about}</a>
                <a href="#urunler">${n.products}</a>
                <a href="#grovia">${n.grovia || 'GROVIA'}</a>
                <a href="#agrinexus">${n.agrinexus}</a>
                <a href="#iletisim">${n.contact}</a>
            </div>
            <div class="footer-links">
                <h4>${n.products}</h4>
                <a href="#urunler">MİNİMİX</a>
                <a href="#urunler">PROMİX</a>
                <a href="#urunler">PROMAX</a>
                <a href="#urunler">ALP 2017</a>
                <a href="#iklimlendirme">${n.climate}</a>
            </div>
            <div class="footer-links">
                <h4>${f.solutionsTitle || 'Çözüm Rehberleri'}</h4>
                <a href="/grovia-sera-otomasyon">${guideLabels.grovia}</a>
                <a href="/sera-sulama-makinesi">${guideLabels.sulama}</a>
                <a href="/sulama-otomasyonu">${guideLabels.sulamaAuto}</a>
                <a href="/agrinexus-sera-scada">${guideLabels.agrinexus}</a>
                <a href="/sera-iklimlendirme">${guideLabels.iklim}</a>
                <a href="/ec-ph-olcum">${guideLabels.ecph}</a>
                <a href="/bitki-gelisim-kontrol">${guideLabels.bitki}</a>
                <a href="/sera-otomasyon">${guideLabels.otomasyon}</a>
            </div>
            <div class="footer-contact">
                <h4>${n.contact}</h4>
                <p>${c.address}</p>
                ${ppl.map(p => `<p>📧 ${p.email}</p><p>📞 ${p.phone}</p>`).join('')}
            </div>
        </div>
        <div class="intl-lang-bar">
            <a href="/" onclick="event.preventDefault(); setLang('tr');">🇹🇷 Türkçe</a>
            <a href="/en" onclick="event.preventDefault(); setLang('en');">🇬🇧 English</a>
            <a href="/ru" onclick="event.preventDefault(); setLang('ru');">🇷🇺 Русский</a>
            <a href="/ar" onclick="event.preventDefault(); setLang('ar');">🇸🇦 العربية</a>
            <a href="/fa" onclick="event.preventDefault(); setLang('fa');">🇮🇷 فارسی</a>
            <a href="/az" onclick="event.preventDefault(); setLang('az');">🇦🇿 Azərbaycanca</a>
        </div>
        <div class="visitor-bar">
            <span class="visitor-live"><span class="pulse-dot"></span> <span id="liveCount">1</span> ${vb.online || 'Çevrimiçi'}</span>
            <span class="visitor-sep">|</span>
            <span id="dailyVisits" class="visitor-daily">📅 0 ${vb.daily || 'Bugün'}</span>
            <span class="visitor-sep">|</span>
            <span id="weeklyVisits" class="visitor-weekly">📊 0 ${vb.weekly || 'Bu Hafta'}</span>
            <span class="visitor-sep">|</span>
            <span class="visitor-total">👁 <span id="totalVisits">0</span> ${vb.total || 'Toplam Ziyaret'}</span>
        </div>
        <div class="footer-bottom">${f.copyright}</div>`;
    if (typeof window.refreshVisitorBadge === 'function') window.refreshVisitorBadge();
}

// ─── ÜRÜN LİSTELERİ (localStorage öncelikli — admin değişikliklerini yansıtır) ───
function getProductsList() {
    const saved = localStorage.getItem('okProducts');
    return saved ? JSON.parse(saved) : SITE.products;
}
function getClimateList() {
    const saved = localStorage.getItem('okClimate');
    return saved ? JSON.parse(saved) : SITE.climate;
}
function getSensorsList() {
    const saved = localStorage.getItem('okSensors');
    return saved ? JSON.parse(saved) : SITE.sensors;
}

// ═══════════════════════════════════════════
// SCROLL ANİMASYONLAR & ETKİLEŞİMLER
// ═══════════════════════════════════════════

function initScrollAnimations() {
    // Reveal on scroll
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-up').forEach(el => obs.observe(el));

    // Counter animation
    document.querySelectorAll('.stat-number').forEach(el => {
        const countObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    const target = +el.dataset.count;
                    const suffix = el.dataset.suffix || '';
                    let current = 0;
                    const step = Math.ceil(target / 60);
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) { current = target; clearInterval(timer); }
                        el.textContent = current + suffix;
                    }, 25);
                    countObs.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        countObs.observe(el);
    });
}

// ─── NAV ETKİLERİ ───
window.addEventListener('scroll', () => {
    const nav = document.getElementById('mainNav');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ─── HAMBURGER MENU ───
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
        mobileMenu.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        });
    }

    // Dil seçici dropdown
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    if (langBtn && langDropdown) {
        langBtn.addEventListener('click', e => { e.stopPropagation(); langDropdown.classList.toggle('active'); });
        document.addEventListener('click', () => langDropdown.classList.remove('active'));
    }

    // İletişim formu (GitHub Pages uyumlu: Firebase + WhatsApp/E-posta yedekli)
    document.addEventListener('submit', async function (e) {
        if (e.target.id === 'contactForm') {
            e.preventDefault();
            const fd = new FormData(e.target);
            const payload = {
                name: fd.get('isim') || '',
                email: fd.get('email') || '',
                area: fd.get('alan') || '',
                message: fd.get('mesaj') || '',
                lang: currentLang,
                createdAt: new Date().toISOString()
            };
            let saved = false;
            try {
                if (typeof firebase !== 'undefined' && firebase.apps.length && firebase.database) {
                    await firebase.database().ref('contactLeads').push(payload);
                    saved = true;
                }
            } catch (err) {
                console.warn('Firebase form kaydı başarısız, WhatsApp yönlendirmesi açılıyor:', err.message);
            }
            const waText = `📩 *Yeni İletişim Talebi (okotomasyon.com)*\n👤 İsim: ${payload.name}\n📧 E-posta: ${payload.email}\n📌 Alan: ${payload.area}\n💬 Mesaj: ${payload.message}`;
            if (!saved) {
                window.open('https://wa.me/905334947193?text=' + encodeURIComponent(waText), '_blank');
            }
            document.getElementById('formSuccess').classList.add('show');
            e.target.reset();
            setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 6000);
        }
    });

    // İlk render
    renderPage(currentLang);

    // URL'de ?model=... varsa ilgili makine broşürünü doğrudan aç
    const initialModel = new URLSearchParams(window.location.search).get('model');
    if (initialModel && getProductsList().some(x => x.id === initialModel)) {
        openProductModal(initialModel, false, true);
    }

    // TCMB döviz kurunu çek ve fiyatları güncelle
    fetchTCMBKur();
});

// ═══════════════════════════════════════════
// SEPET SİSTEMİ
// ═══════════════════════════════════════════

let cart = JSON.parse(localStorage.getItem('okCart') || '[]');
let captchaA = 0, captchaB = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem('okCart', JSON.stringify(cart));
    renderCartUI();
    const icon = document.getElementById('cartIcon');
    icon.style.transform = 'scale(1.3)';
    setTimeout(() => icon.style.transform = 'scale(1)', 200);
    toggleCart(true);
}

function removeFromCart(idx) {
    cart.splice(idx, 1);
    localStorage.setItem('okCart', JSON.stringify(cart));
    renderCartUI();
}

function toggleCart(forceOpen) {
    const overlay = document.getElementById('cartOverlay');
    const panel = document.getElementById('cartPanel');
    if (forceOpen === true) { overlay.classList.add('active'); panel.classList.add('active'); }
    else { overlay.classList.toggle('active'); panel.classList.toggle('active'); }
}

function renderCartUI() {
    const ci = CART_I18N[currentLang] || CART_I18N.tr;
    const container = document.getElementById('cartItems');
    const checkout = document.getElementById('cartCheckout');
    document.getElementById('cartCount').textContent = cart.length;

    if (cart.length === 0) {
        container.innerHTML = `<p class="cart-empty">${ci.empty}</p>`;
        checkout.style.display = 'none';
        return;
    }

    container.innerHTML = cart.map((item, i) => `
        <div class="cart-item">
            <span class="cart-item-name">${item.name}</span>
            <span class="cart-item-price">${item.price}</span>
            <button class="cart-item-remove" onclick="removeFromCart(${i})">✕</button>
        </div>`).join('');
    checkout.style.display = 'block';

    captchaA = Math.floor(Math.random() * 10) + 1;
    captchaB = Math.floor(Math.random() * 10) + 1;
    document.getElementById('captchaLabel').textContent = `${ci.robot}: ${captchaA} + ${captchaB} = ?`;
    document.getElementById('cartProductsInput').value = cart.map(i => i.name + ' (' + i.price + ')').join(', ');
}

// Sepet form submit
document.addEventListener('DOMContentLoaded', () => {
    const cartForm = document.getElementById('cartForm');
    if (cartForm) {
        cartForm.addEventListener('submit', function (e) {
            e.preventDefault();
            if (parseInt(document.getElementById('captchaAnswer').value) !== captchaA + captchaB) {
                const ci = CART_I18N[currentLang] || CART_I18N.tr;
                alert(ci.robotErr); return;
            }
            const fd = new FormData(cartForm);
            const orderData = {
                date: new Date().toLocaleString('tr-TR'),
                products: fd.get('urunler'),
                name: fd.get('isim'),
                email: fd.get('email'),
                phone: fd.get('telefon'),
                note: fd.get('not') || ''
            };

            // Siparişi localStorage'a kaydet (admin görüntülemesi için)
            let orders = JSON.parse(localStorage.getItem('okOrders') || '[]');
            orders.push(orderData);
            localStorage.setItem('okOrders', JSON.stringify(orders));

            // Netlify Forms'a gönder
            fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fd).toString() })
                .then(res => {
                    if (res.ok && res.headers.get('content-type')?.includes('text/html') && location.hostname !== 'localhost') {
                        // Netlify başarılı
                        showOrderSuccess();
                    } else {
                        // Localhost veya Netlify hatası — e-posta fallback
                        sendOrderEmail(orderData);
                        showOrderSuccess();
                    }
                })
                .catch(() => {
                    sendOrderEmail(orderData);
                    showOrderSuccess();
                });
        });
    }

    function showOrderSuccess() {
        document.getElementById('cartSuccess').classList.add('show');
        cart = []; localStorage.removeItem('okCart'); renderCartUI();
        document.getElementById('cartForm').reset();
        setTimeout(() => { document.getElementById('cartSuccess').classList.remove('show'); toggleCart(); }, 4000);
    }

    function sendOrderEmail(order) {
        const msg = `🛒 *Yeni Sipariş - OK Otomasyon*\n\n📦 Ürünler: ${order.products}\n👤 İsim: ${order.name}\n📧 Email: ${order.email}\n📞 Telefon: ${order.phone}\n📝 Not: ${order.note}\n📅 Tarih: ${order.date}`;
        window.open('https://wa.me/905334947193?text=' + encodeURIComponent(msg), '_blank');
    }

    renderCartUI();
});

/* ═══════════════════════════════════════════
   ÜRÜN GÖRSELİ BÜYÜTME (LIGHTBOX)
   ═══════════════════════════════════════════ */
(function() {
    // Lightbox HTML oluştur
    var lightbox = document.createElement('div');
    lightbox.className = 'product-lightbox';
    lightbox.innerHTML = '<span class="product-lightbox-close">&times;</span><img src="" alt=""><div class="product-lightbox-title"></div>';
    document.body.appendChild(lightbox);

    var lbImg = lightbox.querySelector('img');
    var lbTitle = lightbox.querySelector('.product-lightbox-title');
    var lbClose = lightbox.querySelector('.product-lightbox-close');

    // Lightbox aç
    function openLightbox(src, title) {
        lbImg.src = src;
        lbTitle.textContent = title || '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Lightbox kapat
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Kapatma eventleri
    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
            closeProductModal();
        }
    });

    // Tüm ürün görsellerini tıklanabilir yap
    document.addEventListener('click', function(e) {
        var img = e.target;
        if (img.tagName !== 'IMG') return;

        var wrap = img.closest('.pm-hero-img-wrap, .climate-product-img, .sensor-card-img');
        if (!wrap) return;

        e.preventDefault();
        var title = '';
        var card = img.closest('.pm-left-col, .climate-product-card, .sensor-card');
        if (card) {
            var h3 = card.querySelector('h3');
            if (h3) title = h3.textContent;
        }
        openLightbox(img.src, title);
    });
})();
