/* ═══════════════════════════════════════════
   OK OTOMASYON — Ortak Kurumsal Kabuk (SEO & Uluslararası Sayfalar)
   Tüm sayfaları ana sitenin birebir aynı menü, dil, sepet, canlı kur
   ve kurumsal alt bilgi deneyimiyle tek bir bütün haline getirir.
   ═══════════════════════════════════════════ */

(function () {
    const LANG = document.documentElement.lang || 'tr';
    const IS_RTL = LANG === 'ar' || LANG === 'fa';

    const I18N = {
        tr: {
            about: 'Hakkımızda', products: 'Ürünler', grovia: 'GROVIA', climate: 'İklimlendirme',
            sensors: 'Sensör & Ölçüm', automation: 'Sera Otomasyonu', growth: 'Bitki Gelişim',
            cta: 'Teklif Al', cartTitle: '🛒 Sepetiniz', cartEmpty: 'Sepetiniz boş',
            nameLbl: 'Adınız Soyadınız *', mailLbl: 'E-Posta *', phoneLbl: 'Telefon *',
            noteLbl: 'Not (isteğe bağlı)', submitBtn: '📩 Sipariş Gönder',
            successMsg: '✅ Siparişiniz iletildi!',
            quickLinks: 'Hızlı Bağlantılar', home: 'Ana Sayfa', solutions: 'Çözüm Rehberleri',
            contact: 'İletişim', address: 'Akdeniz Sanayi Sitesi 5040 Sokak No:54<br>Kepez / Antalya, Türkiye',
            brandDesc: '2000 yılından itibaren Antalya merkezli Ar-Ge ve üretim tesisimizde sera otomasyonu, sulama-gübreleme makineleri, GROVIA ve AgriNexus SCADA çözümleri üretiyoruz.',
            online: 'Çevrimiçi', daily: 'Bugün', weekly: 'Bu Hafta', total: 'Toplam Ziyaret',
            copy: '© 2026 OK Otomasyon. Tüm Hakları Saklıdır.',
            exVat: 'KDV Dahil', addCart: '🛒 Sepete Ekle', robotLbl: 'Robot kontrolü', robotErr: 'Robot kontrolü yanlış!'
        },
        en: {
            about: 'About Us', products: 'Products', grovia: 'GROVIA', climate: 'Climate',
            sensors: 'Sensors & EC/pH', automation: 'Automation', growth: 'Plant Growth',
            cta: 'Get Quote', cartTitle: '🛒 Your Cart', cartEmpty: 'Your cart is empty',
            nameLbl: 'Full Name *', mailLbl: 'Email *', phoneLbl: 'Phone *',
            noteLbl: 'Note (optional)', submitBtn: '📩 Send Order',
            successMsg: '✅ Your order has been sent!',
            quickLinks: 'Quick Links', home: 'Home', solutions: 'Solution Guides',
            contact: 'Contact', address: 'Akdeniz Industrial Zone, 5040 St No:54<br>Kepez / Antalya, Turkey',
            brandDesc: 'Engineering and manufacturing greenhouse automation, fertigation machines, GROVIA and AgriNexus SCADA in Antalya since 2000.',
            online: 'Online', daily: 'Today', weekly: 'This Week', total: 'Total Visits',
            copy: '© 2026 OK Otomasyon. All Rights Reserved.',
            exVat: 'Incl. VAT', addCart: '🛒 Add to Cart', robotLbl: 'Verification', robotErr: 'Verification answer is incorrect!'
        },
        ru: {
            about: 'О нас', products: 'Продукция', grovia: 'GROVIA', climate: 'Климат',
            sensors: 'Датчики EC/pH', automation: 'Автоматизация', growth: 'Рост растений',
            cta: 'Запрос', cartTitle: '🛒 Корзина', cartEmpty: 'Корзина пуста',
            nameLbl: 'Имя и фамилия *', mailLbl: 'E-mail *', phoneLbl: 'Телефон *',
            noteLbl: 'Примечание (по желанию)', submitBtn: '📩 Отправить заказ',
            successMsg: '✅ Заказ отправлен!',
            quickLinks: 'Быстрые ссылки', home: 'Главная', solutions: 'Разделы сайта',
            contact: 'Контакты', address: 'Akdeniz Sanayi Sitesi 5040 Sokak No:54<br>Kepez / Antalya, Турция',
            brandDesc: 'С 2000 года разрабатываем и производим в Анталии системы полива, климат-контроля, GROVIA и AgriNexus SCADA для теплиц.',
            online: 'Онлайн', daily: 'Сегодня', weekly: 'На неделе', total: 'Всего визитов',
            copy: '© 2026 OK Otomasyon. Все права защищены.',
            exVat: 'Вкл. НДС', addCart: '🛒 В корзину', robotLbl: 'Проверка', robotErr: 'Неверный ответ проверки!'
        },
        ar: {
            about: 'من نحن', products: 'المنتجات', grovia: 'GROVIA', climate: 'المناخ',
            sensors: 'حساسات EC/pH', automation: 'الأتمتة', growth: 'نمو النبات',
            cta: 'طلب عرض', cartTitle: '🛒 سلة الطلبات', cartEmpty: 'السلة فارغة',
            nameLbl: 'الاسم الكامل *', mailLbl: 'البريد الإلكتروني *', phoneLbl: 'الهاتف *',
            noteLbl: 'ملاحظة (اختياري)', submitBtn: '📩 إرسال الطلب',
            successMsg: '✅ تم إرسال طلبك بنجاح!',
            quickLinks: 'روابط سريعة', home: 'الرئيسية', solutions: 'أقسام الحلول',
            contact: 'اتصل بنا', address: 'Akdeniz Sanayi Sitesi 5040 Sokak No:54<br>Kepez / Antalya, تركيا',
            brandDesc: 'منذ عام 2000 نصمم ونصنع في أنطاليا أنظمة الري والتسميد والمناخ وخلايا GROVIA وبرمجيات AgriNexus للدفيئات.',
            online: 'متصل', daily: 'اليوم', weekly: 'هذا الأسبوع', total: 'إجمالي الزيارات',
            copy: '© 2026 OK Otomasyon. جميع الحقوق محفوظة.',
            exVat: 'شامل الضريبة', addCart: '🛒 أضف للسلة', robotLbl: 'تحقق', robotErr: 'إجابة التحقق غير صحيحة!'
        },
        fa: {
            about: 'درباره ما', products: 'محصولات', grovia: 'GROVIA', climate: 'اقلیم گلخانه',
            sensors: 'سنسور EC/pH', automation: 'اتوماسیون', growth: 'رشد گیاه',
            cta: 'درخواست پیش‌فاکتور', cartTitle: '🛒 سبد سفارش', cartEmpty: 'سبد شما خالی است',
            nameLbl: 'نام و نام خانوادگی *', mailLbl: 'ایمیل *', phoneLbl: 'تلفن *',
            noteLbl: 'یادداشت (اختیاری)', submitBtn: '📩 ارسال سفارش',
            successMsg: '✅ سفارش شما ارسال شد!',
            quickLinks: 'دسترسی سریع', home: 'صفحه اصلی', solutions: 'راهنمای محصولات',
            contact: 'تماس با ما', address: 'Akdeniz Sanayi Sitesi 5040 Sokak No:54<br>Kepez / Antalya, ترکیه',
            brandDesc: 'از سال ۲۰۰۰ در آنتالیا سازنده دستگاه‌های آبیاری و کوددهی، سیستم‌های کنترل اقلیم، GROVIA و اسکادای AgriNexus.',
            online: 'آنلاین', daily: 'امروز', weekly: 'این هفته', total: 'کل بازدیدها',
            copy: '© 2026 OK Otomasyon. تمامی حقوق محفوظ است.',
            exVat: 'با مالیات', addCart: '🛒 افزودن به سبد', robotLbl: 'تأیید امنیتی', robotErr: 'پاسخ تأیید نادرست است!'
        },
        az: {
            about: 'Haqqımızda', products: 'Məhsullar', grovia: 'GROVIA', climate: 'İqlim Nəzarəti',
            sensors: 'EC / pH Ölçmə', automation: 'İstixana Avtomatika', growth: 'Bitki İnkişafı',
            cta: 'Təklif Al', cartTitle: '🛒 Səbətiniz', cartEmpty: 'Səbətiniz boşdur',
            nameLbl: 'Adınız Soyadınız *', mailLbl: 'E-poçt *', phoneLbl: 'Telefon *',
            noteLbl: 'Qeyd (istəyə bağlı)', submitBtn: '📩 Sifarişi Göndər',
            successMsg: '✅ Sifarişiniz göndərildi!',
            quickLinks: 'Sürətli Keçidlər', home: 'Ana Səhifə', solutions: 'Həll Bələdçiləri',
            contact: 'Əlaqə', address: 'Akdeniz Sanayi Sitesi 5040 Sokak No:54<br>Kepez / Antalya, Türkiyə',
            brandDesc: '2000-ci ildən Antalyadakı öz istehsalımızda suvarma-gübrələmə aparatları, iqlim sistemləri, GROVIA və AgriNexus SCADA istehsal edirik.',
            online: 'Onlayn', daily: 'Bu gün', weekly: 'Bu həftə', total: 'Ümumi ziyarət',
            copy: '© 2026 OK Otomasyon. Bütün hüquqlar qorunur.',
            exVat: 'ƏDV daxil', addCart: '🛒 Səbətə at', robotLbl: 'Yoxlama', robotErr: 'Yoxlama cavabı yanlışdır!'
        }
    };
    const T = I18N[LANG] || I18N.tr;

    const LANG_LABELS = {
        tr: '🇹🇷 TR', en: '🇬🇧 EN', ru: '🇷🇺 RU', ar: '🇸🇦 AR', fa: '🇮🇷 FA', az: '🇦🇿 AZ'
    };

    // ─── ORTAK ÜST MENÜ VE MOBİL MENÜ ENJEKSİYONU ───
    function enhanceNav() {
        const nav = document.getElementById('mainNav');
        if (!nav) return;
        const inner = nav.querySelector('.nav-inner');
        if (!inner) return;

        const path = location.pathname.toLowerCase();
        const isIntl = ['/en', '/ru', '/ar', '/fa', '/az'].some(p => path === p || path === p + '.html');
        const navLinks = inner.querySelector('.nav-links');

        if (navLinks && !isIntl) {
            navLinks.innerHTML = `
                <li><a href="/">${T.home}</a></li>
                <li class="nav-dropdown-parent">
                    <a href="/sera-sulama-makinesi" class="nav-dropdown-trigger">${T.products} ▾</a>
                    <div class="nav-dropdown-menu">
                        <a href="/sera-sulama-makinesi">${T.products}</a>
                        <a href="/sulama-otomasyonu">${T.irrigationAuto || 'Sulama Otomasyonu'}</a>
                        <a href="/grovia-sera-otomasyon">${T.grovia}</a>
                        <a href="/agrinexus-sera-scada">AgriNexus SCADA</a>
                        <a href="/sera-iklimlendirme">${T.climate}</a>
                        <a href="/ec-ph-olcum">${T.sensors}</a>
                        <a href="/bitki-gelisim-kontrol">${T.growth}</a>
                        <a href="/sera-otomasyon">${T.automation}</a>
                    </div>
                </li>
                <li><a href="/grovia-sera-otomasyon"${path.includes('grovia') ? ' style="color:#16a34a;font-weight:700"' : ''}>${T.grovia}</a></li>
                <li><a href="/sera-iklimlendirme"${path.includes('iklim') ? ' style="color:#16a34a;font-weight:700"' : ''}>${T.climate}</a></li>
                <li><a href="/sera-otomasyon"${path.includes('sera-otomasyon') ? ' style="color:#16a34a;font-weight:700"' : ''}>${T.automation}</a></li>
                <li><a href="/#iletisim">${T.contact}</a></li>`;
        }

        const cta = inner.querySelector('.nav-cta');
        if (cta) {
            cta.textContent = T.cta;
        }

        if (!inner.querySelector('.lang-selector')) {
            const langBox = document.createElement('div');
            langBox.className = 'lang-selector';
            langBox.innerHTML = `
                <button type="button" class="lang-btn" id="seoLangBtn">${LANG_LABELS[LANG] || '🇹🇷 TR'}</button>
                <div class="lang-dropdown" id="seoLangDropdown">
                    <a href="/" onclick="localStorage.setItem('okLang','tr')">🇹🇷 Türkçe</a>
                    <a href="/en" onclick="localStorage.setItem('okLang','en')">🇬🇧 English</a>
                    <a href="/ru" onclick="localStorage.setItem('okLang','ru')">🇷🇺 Русский</a>
                    <a href="/ar" onclick="localStorage.setItem('okLang','ar')">🇸🇦 العربية</a>
                    <a href="/fa" onclick="localStorage.setItem('okLang','fa')">🇮🇷 فارسی</a>
                    <a href="/az" onclick="localStorage.setItem('okLang','az')">🇦🇿 Azərbaycanca</a>
                </div>`;
            if (cta) inner.insertBefore(langBox, cta);
            else inner.appendChild(langBox);

            const lBtn = langBox.querySelector('#seoLangBtn');
            const lDrop = langBox.querySelector('#seoLangDropdown');
            lBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                lDrop.classList.toggle('active');
            });
            document.addEventListener('click', () => lDrop.classList.remove('active'));
        }

        if (!inner.querySelector('#cartIcon')) {
            const cartBtn = document.createElement('button');
            cartBtn.type = 'button';
            cartBtn.className = 'cart-icon';
            cartBtn.id = 'cartIcon';
            cartBtn.onclick = () => toggleCart();
            cartBtn.innerHTML = `🛒 <span class="cart-count" id="cartCount">0</span>`;
            inner.appendChild(cartBtn);
        }

        if (!inner.querySelector('.hamburger')) {
            const ham = document.createElement('button');
            ham.type = 'button';
            ham.className = 'hamburger';
            ham.setAttribute('aria-label', 'Menü');
            ham.innerHTML = '<span></span><span></span><span></span>';
            inner.appendChild(ham);

            const mob = document.createElement('div');
            mob.className = 'mobile-menu';
            mob.id = 'mobileMenu';
            mob.innerHTML = isIntl ? `
                <a href="#machines">${T.products}</a>
                <a href="#grovia">${T.grovia}</a>
                <a href="#climate">${T.climate}</a>
                <a href="#agrinexus">AgriNexus</a>
                <a href="/#iletisim">${T.contact}</a>
                <hr class="nav-dd-sep">
                <a href="/">🇹🇷 Türkçe</a>
                <a href="/en">🇬🇧 English</a>
                <a href="/ru">🇷🇺 Русский</a>
                <a href="/ar">🇸🇦 العربية</a>
                <a href="/fa">🇮🇷 فارسی</a>
                <a href="/az">🇦🇿 Azərbaycanca</a>` : `
                <a href="/">${T.home}</a>
                <a href="/sera-sulama-makinesi">${T.products}</a>
                <a href="/sulama-otomasyonu">${T.irrigationAuto || 'Sulama Otomasyonu'}</a>
                <a href="/grovia-sera-otomasyon">${T.grovia}</a>
                <a href="/agrinexus-sera-scada">AgriNexus SCADA</a>
                <a href="/sera-iklimlendirme">${T.climate}</a>
                <a href="/ec-ph-olcum">${T.sensors}</a>
                <a href="/bitki-gelisim-kontrol">${T.growth}</a>
                <a href="/sera-otomasyon">${T.automation}</a>
                <a href="/#iletisim">${T.contact}</a>`;
            nav.insertAdjacentElement('afterend', mob);

            ham.addEventListener('click', () => {
                ham.classList.toggle('active');
                mob.classList.toggle('active');
            });
            mob.addEventListener('click', (e) => {
                if (e.target.tagName === 'A') {
                    ham.classList.remove('active');
                    mob.classList.remove('active');
                }
            });
        }
    }

    // ─── ORTAK KURUMSAL FOOTER + ZİYARETÇİ ÇUBUĞU ───
    function enhanceFooter() {
        const oldFooter = document.querySelector('footer');
        if (!oldFooter) return;
        oldFooter.className = '';
        oldFooter.removeAttribute('style');
        oldFooter.id = 'footerSection';
        oldFooter.innerHTML = `
            <div class="footer-inner footer-inner-5">
                <div class="footer-brand">
                    <div class="nav-logo"><img src="ok-icon.png" alt="OK Otomasyon" class="nav-logo-img" width="40" height="40" loading="lazy"><span class="logo-k">K</span><span class="logo-divider"></span><span class="logo-accent">OTOMASYON</span></div>
                    <p>${T.brandDesc}</p>
                </div>
                <div class="footer-links">
                    <h4>${T.quickLinks}</h4>
                    <a href="/">${T.home}</a>
                    <a href="/#hakkimizda">${T.about}</a>
                    <a href="/#urunler">${T.products}</a>
                    <a href="/#grovia">${T.grovia}</a>
                    <a href="/#agrinexus">AgriNexus</a>
                    <a href="/#iletisim">${T.contact}</a>
                </div>
                <div class="footer-links">
                    <h4>${T.products}</h4>
                    <a href="/sera-sulama-makinesi#minimix">MİNİMİX</a>
                    <a href="/sera-sulama-makinesi#promix">PROMİX</a>
                    <a href="/sera-sulama-makinesi#promax">PROMAX</a>
                    <a href="/sera-sulama-makinesi#alp2017">ALP 2017</a>
                    <a href="/sera-iklimlendirme">${T.climate}</a>
                </div>
                <div class="footer-links">
                    <h4>${T.solutions}</h4>
                    <a href="/grovia-sera-otomasyon">${T.grovia}</a>
                    <a href="/sera-sulama-makinesi">${T.products}</a>
                    <a href="/sulama-otomasyonu">${T.irrigationAuto || 'Sulama Otomasyonu'}</a>
                    <a href="/agrinexus-sera-scada">AgriNexus SCADA</a>
                    <a href="/sera-iklimlendirme">${T.climate}</a>
                    <a href="/ec-ph-olcum">${T.sensors}</a>
                    <a href="/bitki-gelisim-kontrol">${T.growth}</a>
                    <a href="/sera-otomasyon">${T.automation}</a>
                </div>
                <div class="footer-contact">
                    <h4>${T.contact}</h4>
                    <p>${T.address}</p>
                    <p>📧 kursatsunar@gmail.com</p><p>📞 +90 533 494 7193</p>
                    <p>📧 muharremokanakca@gmail.com</p><p>📞 +90 506 680 0525</p>
                </div>
            </div>
            <div class="intl-lang-bar">
                <a href="/" onclick="localStorage.setItem('okLang','tr')">🇹🇷 Türkçe</a>
                <a href="/en" onclick="localStorage.setItem('okLang','en')">🇬🇧 English</a>
                <a href="/ru" onclick="localStorage.setItem('okLang','ru')">🇷🇺 Русский</a>
                <a href="/ar" onclick="localStorage.setItem('okLang','ar')">🇸🇦 العربية</a>
                <a href="/fa" onclick="localStorage.setItem('okLang','fa')">🇮🇷 فارسی</a>
                <a href="/az" onclick="localStorage.setItem('okLang','az')">🇦🇿 Azərbaycanca</a>
            </div>
            <div class="visitor-bar">
                <span class="visitor-live"><span class="pulse-dot"></span> <span id="liveCount">1</span> ${T.online}</span>
                <span class="visitor-sep">|</span>
                <span id="dailyVisits" class="visitor-daily">📅 0 ${T.daily}</span>
                <span class="visitor-sep">|</span>
                <span id="weeklyVisits" class="visitor-weekly">📊 0 ${T.weekly}</span>
                <span class="visitor-sep">|</span>
                <span class="visitor-total">👁 <span id="totalVisits">0</span> ${T.total}</span>
            </div>
            <div class="footer-bottom">${T.copy}</div>`;
    }

    // ─── ORTAK SEPET ÇEKMECESİ VE SİPARİŞ SİSTEMİ ───
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem('okCart') || '[]'); } catch { cart = []; }
    let captchaA = 0, captchaB = 0;

    function injectCartDrawer() {
        if (document.getElementById('cartPanel')) return;
        const wrap = document.createElement('div');
        wrap.innerHTML = `
            <div class="cart-overlay" id="cartOverlay"></div>
            <div class="cart-panel" id="cartPanel">
                <div class="cart-header">
                    <h3>${T.cartTitle}</h3>
                    <button type="button" class="cart-close" id="seoCartClose">✕</button>
                </div>
                <div class="cart-items" id="cartItems">
                    <p class="cart-empty">${T.cartEmpty}</p>
                </div>
                <div class="cart-checkout" id="cartCheckout" style="display:none">
                    <form id="cartForm" name="siparis">
                        <input type="hidden" name="urunler" id="cartProductsInput">
                        <div class="form-group"><label>${T.nameLbl}</label><input type="text" name="isim" required></div>
                        <div class="form-group"><label>${T.mailLbl}</label><input type="email" name="email" required></div>
                        <div class="form-group"><label>${T.phoneLbl}</label><input type="tel" name="telefon" required></div>
                        <div class="form-group"><label>${T.noteLbl}</label><textarea name="not"></textarea></div>
                        <div class="form-group captcha-group"><label id="captchaLabel"></label><input type="number" id="captchaAnswer" required></div>
                        <button type="submit" class="form-submit cart-submit">${T.submitBtn}</button>
                        <div class="form-success" id="cartSuccess">${T.successMsg}</div>
                    </form>
                </div>
            </div>`;
        document.body.appendChild(wrap);

        document.getElementById('cartOverlay').addEventListener('click', () => toggleCart(false));
        document.getElementById('seoCartClose').addEventListener('click', () => toggleCart(false));

        const form = document.getElementById('cartForm');
        form.addEventListener('submit', async function (e) {
            e.preventDefault();
            if (parseInt(document.getElementById('captchaAnswer').value, 10) !== captchaA + captchaB) {
                alert(T.robotErr);
                return;
            }
            const fd = new FormData(form);
            const orderData = {
                date: new Date().toLocaleString('tr-TR'),
                products: fd.get('urunler'),
                name: fd.get('isim'),
                email: fd.get('email'),
                phone: fd.get('telefon'),
                note: fd.get('not') || '',
                lang: LANG
            };
            try {
                if (typeof firebase !== 'undefined' && firebase.apps.length && firebase.database) {
                    await firebase.database().ref('orders').push(orderData);
                }
            } catch { /* WhatsApp yedeği aşağıda açılır */ }
            const msg = `🛒 *Yeni Sipariş (okotomasyon.com)*\n📦 Ürünler: ${orderData.products}\n👤 İsim: ${orderData.name}\n📧 E-posta: ${orderData.email}\n📞 Telefon: ${orderData.phone}\n📝 Not: ${orderData.note}`;
            window.open('https://wa.me/905334947193?text=' + encodeURIComponent(msg), '_blank');
            document.getElementById('cartSuccess').classList.add('show');
            cart = [];
            localStorage.removeItem('okCart');
            renderCartUI();
            form.reset();
            setTimeout(() => {
                document.getElementById('cartSuccess').classList.remove('show');
                toggleCart(false);
            }, 3500);
        });
    }

    function renderCartUI() {
        const countEl = document.getElementById('cartCount');
        const container = document.getElementById('cartItems');
        const checkout = document.getElementById('cartCheckout');
        if (countEl) countEl.textContent = cart.length;
        if (!container || !checkout) return;

        if (!cart.length) {
            container.innerHTML = `<p class="cart-empty">${T.cartEmpty}</p>`;
            checkout.style.display = 'none';
            return;
        }
        container.innerHTML = cart.map((item, i) => `
            <div class="cart-item">
                <span class="cart-item-name">${item.name}</span>
                <span class="cart-item-price">${item.price}</span>
                <button type="button" class="cart-item-remove" onclick="removeFromCart(${i})">✕</button>
            </div>`).join('');
        checkout.style.display = 'block';
        captchaA = Math.floor(Math.random() * 9) + 1;
        captchaB = Math.floor(Math.random() * 9) + 1;
        const lbl = document.getElementById('captchaLabel');
        const inp = document.getElementById('cartProductsInput');
        if (lbl) lbl.textContent = `🤖 ${T.robotLbl}: ${captchaA} + ${captchaB} = ?`;
        if (inp) inp.value = cart.map(i => `${i.name} (${i.price})`).join(', ');
    }

    window.addToCart = function (name, price) {
        cart.push({ name, price });
        localStorage.setItem('okCart', JSON.stringify(cart));
        renderCartUI();
        const icon = document.getElementById('cartIcon');
        if (icon) {
            icon.style.transform = 'scale(1.25)';
            setTimeout(() => { icon.style.transform = 'scale(1)'; }, 200);
        }
        toggleCart(true);
    };

    window.removeFromCart = function (idx) {
        cart.splice(idx, 1);
        localStorage.setItem('okCart', JSON.stringify(cart));
        renderCartUI();
    };

    window.toggleCart = function (forceOpen) {
        const overlay = document.getElementById('cartOverlay');
        const panel = document.getElementById('cartPanel');
        if (!overlay || !panel) return;
        if (forceOpen === true) { overlay.classList.add('active'); panel.classList.add('active'); }
        else if (forceOpen === false) { overlay.classList.remove('active'); panel.classList.remove('active'); }
        else { overlay.classList.toggle('active'); panel.classList.toggle('active'); }
    };

    // ─── CANLI TCMB TL FİYAT GÜNCELLEME ───
    async function syncLivePrices() {
        const nodes = document.querySelectorAll('.live-tl-price[data-usd]');
        if (!nodes.length) return;
        let kur = null;
        try {
            const cached = JSON.parse(localStorage.getItem('tcmbKurData') || 'null');
            if (cached && Date.now() - cached.timestamp < 30 * 60 * 1000) kur = cached.kur;
        } catch { /* yoksay */ }
        if (!kur) {
            try {
                const res = await fetch('https://hasanadiguzel.com.tr/api/kurgetir');
                const json = await res.json();
                const usd = json.TCMB_AnlikKurBilgileri.find(c => c.CurrencyName === 'US DOLLAR');
                if (usd && usd.BanknoteSelling) {
                    kur = parseFloat(usd.BanknoteSelling);
                    localStorage.setItem('tcmbKurData', JSON.stringify({ kur, timestamp: Date.now() }));
                }
            } catch { /* statik fiyat korunur */ }
        }
        if (!kur) return;
        nodes.forEach(el => {
            const usd = parseFloat(el.dataset.usd || '0');
            if (usd > 0) {
                const tl = '₺' + Math.round(usd * kur * 1.20).toLocaleString('tr-TR');
                el.textContent = `${tl} (${T.exVat})`;
                const row = el.closest('.seo-buy-row');
                const btn = row && row.querySelector('.add-to-cart-btn[data-prod]');
                if (btn) btn.setAttribute('data-price', tl);
            }
        });
    }

    // ─── GÖRSEL LIGHTBOX ───
    function initLightbox() {
        if (document.querySelector('.product-lightbox')) return;
        const lb = document.createElement('div');
        lb.className = 'product-lightbox';
        lb.innerHTML = '<span class="product-lightbox-close">&times;</span><img src="" alt=""><div class="product-lightbox-title"></div>';
        document.body.appendChild(lb);
        const lbImg = lb.querySelector('img');
        const lbTitle = lb.querySelector('.product-lightbox-title');
        const close = () => { lb.classList.remove('active'); document.body.style.overflow = ''; };
        lb.querySelector('.product-lightbox-close').addEventListener('click', close);
        lb.addEventListener('click', e => { if (e.target === lb) close(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
        document.addEventListener('click', e => {
            const img = e.target;
            if (img.tagName !== 'IMG') return;
            const wrap = img.closest('.product-highlight');
            if (!wrap) return;
            const h3 = wrap.querySelector('h3, h2');
            lbImg.src = img.src;
            lbTitle.textContent = h3 ? h3.textContent : '';
            lb.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // ─── BAŞLAT ───
    function initShell() {
        if (IS_RTL) document.documentElement.dir = 'rtl';
        enhanceNav();
        enhanceFooter();
        injectCartDrawer();
        renderCartUI();
        syncLivePrices();
        initLightbox();
        window.OKVisualDemos?.hydrateEmbeds(LANG || 'tr');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initShell);
    } else {
        initShell();
    }
})();
