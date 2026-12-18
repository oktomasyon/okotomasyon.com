/* ═══════════════════════════════════════════════════════════════════════
   OK OTOMASYON — Canlı Endüstriyel Sinoptik ve Animasyon Motoru
   Kapsam: 64×64×64 Kapasite Vitrini, 10 Opsiyon Sinoptiği,
           GROVIA 10 Birimli Canlı Sera Kesit Sahnesi ve Rehber Gömme Motoru
   ═══════════════════════════════════════════════════════════════════════ */
(function (global) {
    'use strict';

    const SUPPORTED_LANGS = ['tr', 'en', 'ru', 'ar', 'fa', 'az'];
    const ANIM_KEYS = [
        'pid', 'radiation', 'vpd', 'dli', 'drainage',
        'solutionTank', 'dynamicGroup', 'dryRunAlarm', 'hwScale', 'dataLogging'
    ];
    const UNIT_KEYS = [
        'vent', 'screen', 'fog', 'circ', 'cpad',
        'co2', 'boiler', 'heating', 'irrigation', 'dli'
    ];

    /**
     * Dil kodunu desteklenen 6 dilden birine güvenli biçimde indirger.
     * @param {string} lang - Hedef dil kodu
     * @returns {string} Geçerli dil kodu
     */
    function normLang(lang) {
        const l = String(lang || (typeof document !== 'undefined' ? document.documentElement.lang : '') || 'tr')
            .toLowerCase()
            .slice(0, 2);
        return SUPPORTED_LANGS.includes(l) ? l : 'tr';
    }

    /**
     * HTML metin enjeksiyonu için güvenli kaçış uygular.
     * @param {string} str - Kaçış uygulanacak metin
     * @returns {string} Güvenli HTML metni
     */
    function esc(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    /* ─── 6 DİLLİ AKILLI SİNOPTİK SÖZLÜĞÜ ─── */
    const DICT = {
        tr: {
            capFallback: {
                eyebrow: 'DONANIM MAKSİMUM KAPASİTE & PROGRAM DERİNLİĞİ',
                title: '64 Vana · 64 Pompa · 10+1 Gübre Kanalı · 64×64×64 Program Gücü',
                subtitle: 'Standart başlangıç paketlerinden tam ölçekli dev seralara tek mimariyle ölçeklenen endüstriyel otomasyon altyapısı.',
                badge: '64×64×64 Endüstriyel Ölçek',
                metrics: [
                    { val: '64', label: 'Sulama Vanası', sub: 'Standart 8 vanadan 64 vanaya ölçeklenebilir' },
                    { val: '64', label: 'Pompa Çıkışı', sub: 'Sulama, dozaj, karıştırıcı ve transfer pompaları' },
                    { val: '10+1', label: 'Gübre + Asit Kanalı', sub: 'Standart 2+1 / 4+1\'den 10+1 kanala genişler' },
                    { val: '64×64×64', label: 'Program · Adım · Reçete', sub: '64 Program × 64 Adım × 64 Farklı Reçete' },
                    { val: '16 Tank', label: 'Solüsyon + Karıştırıcı', sub: 'Dönen mikser + tüm tanklarda susuz koruma' },
                    { val: 'USB + PC', label: 'Sınırsız Veri Kaydı', sub: 'HMI USB Flash + PC AgriNexus Excel/CSV/PDF' }
                ],
                highlights: [
                    { icon: '🌀', title: 'Gübre Karıştırıcı & 16 Solüsyon Tankı', desc: 'Dolum öncesi ve sırasında karıştırıcı mikser pompası çalışır; ham su ve EC/pH hedefiyle tam otomatik dolum yapılır.' },
                    { icon: '🧬', title: '64 Program × 64 Adım × 64 Reçete', desc: 'Her vana, adım ve reçetede bağımsız EC, pH, süre/hacim, solüsyon tankı ve tekrar döngüsü atanır.' },
                    { icon: '🎯', title: 'Otomatik Öğrenen EC / pH PID', desc: 'Set ile anlık değer eşitlendiğinde bekleme süresi sonunda ideal debi katsayısı otomatik hafızaya kaydedilir.' },
                    { icon: '💾', title: 'HMI USB Flash & PC Sınırsız Arşiv', desc: 'Tüm sulama, EC/pH, iklim ve alarm kayıtları USB Flash veya PC diskinde sınırsız tutulur; tek tıkla dışa aktarılır.' }
                ]
            },
            anims: {
                pid: { title: 'Otomatik Öğrenen EC / pH PID', status: '✓ Öğrenildi & Kaydedildi', footL: 'Klasik Aç-Kapa vs Öğrenen PID', footR: 'Set = Anlık Eşitlik → Hafızaya Alındı', classic: 'Klasik Dalgalı', learned: 'Öğrenen PID', eq: 'Set = Anlık', saved: '✓ Kaydedildi' },
                radiation: { title: 'Güneş Işınımı (Radyasyon) Sulama', status: 'Eşik Doldu → Vana Açık', footL: 'Canlı Işınım Birikimi', footR: 'Kök Bölgesine Akış Aktif', unit: 'J/cm²', valve: 'VANA AÇIK' },
                vpd: { title: 'VPD Buhar Basıncı Açığı Kontrolü', status: 'VPD 0.95 kPa · Dengede', footL: 'Stoma Açıklık Optimizasyonu', footR: 'Yüksek Basınç Sisleme Aktif', temp: '24.5°C', rh: '72% RH', vpd: 'VPD 0.95 kPa' },
                dli: { title: 'DLI Günlük Işık İntegrali Takibi', status: 'Hedef Tamamlanıyor', footL: 'Doğal Güneş + Bitki LED Desteği', footR: 'Hedef Dolunca Otomatik Keser', dli: 'DLI: 18.4 / 22 mol/m²', led: 'LED DESTEK' },
                drainage: { title: 'Drenaj Ölçüm & Geri Kazanım', status: '%30 Geri Kazanım Aktif', footL: 'Kök Altı Süzülme & EC Kilidi', footR: 'Taze Suyla Güvenli Karışım', drain: 'Drenaj %30', ecLock: 'EC Kilit: Güvenli' },
                solutionTank: { title: '16 Solüsyon Tankı + Gübre Karıştırıcı', status: 'Mikser Aktif · Reçete Hazır', footL: 'Ham Su + A/B/C → Karıştırıcı Mikser', footR: 'Tam/Boş & Susuz Koruma Aktif', raw: 'Ham Su', mixer: 'MİKSER', dryOk: 'Susuz Koruma OK' },
                dynamicGroup: { title: 'Dinamik Pompa, Vana & 64×64×64 Ağ', status: '64×64×64 Yönlendirme Aktif', footL: 'Farklı Tank → Dinamik Pompa', footR: 'Seçilen Vana + Temiz Yıkama', prog: '64 Prog × 64 Adım × 64 Reçete', wash: 'Temiz Su Yıkama' },
                dryRunAlarm: { title: 'Ham Su & Gübre Tankı Susuz Koruma', status: 'Kuru Çalışma Kilidi Aktif', statusWarn: true, footL: 'Seviye Kritik Eşik Kontrolü', footR: 'Pompa Emniyet Kilidi Devrede', alarm: 'BOŞ UYARISI', lock: 'POMPA KİLİT' },
                hwScale: { title: 'Modüler I/O & 64×64×64 Ölçeklenme', status: 'Dağınık I/O Veri Yolu', statusInfo: true, footL: '8 Vanadan 64 Vanaya Tek Mimari', footR: '64 Pompa · 10+1 Kanal', bus: 'RS485 / Ethernet Dağıtık G/Ç' },
                dataLogging: { title: 'HMI USB Flash & PC Sınırsız Kayıt', status: 'Arşiv & Dışa Aktarım', statusInfo: true, footL: 'HMI USB (Takılan USB Kadar)', footR: 'PC AgriNexus (Sınırsız Disk) → CSV/XLS/PDF', hmi: 'HMI + USB', pc: 'PC Sınırsız' }
            },
            grovia: {
                stageTitle: 'GROVIA — 10 Birimli Canlı İnteraktif Sera Sinoptiği',
                autoPlay: '▶ Otomatik Tanıtım',
                pausePlay: '⏸ Duraklat',
                reasonBadge: 'Canlı Neden Motoru',
                outsideLbl: 'DIŞ HAVA',
                units: {
                    vent: { label: 'Pencere & Rüzgâr', pill: 'Doğu/Batı Oransal', reason: 'Rüzgâr batıdan estiği için yalnızca doğu kanat %45 açıldı; yağmur ve fırtına kilidi hazır.' },
                    screen: { label: 'Termal / Gölge Perde', pill: 'Kısmi Gölgelendirme', reason: 'Yüksek güneş ışınımında gölgeleme perdesi %60 kapandı; gece ısı kaybı tam kapalı korunuyor.' },
                    fog: { label: 'Yüksek Basınç Sisleme', pill: 'VPD Kontrollü', reason: 'VPD 1.45 kPa eşiğine ulaştığı için sisleme nozulları devreye girdi; çiğ noktası kilidi güvenli.' },
                    circ: { label: 'Sirkülasyon Fanı', pill: '0–10 V Hız Rampası', reason: 'Sera içi sıcaklık ve nem katmanlaşmasını kırmak için fanlar %70 oransal hızda homojen akım veriyor.' },
                    cpad: { label: 'C-Pad & Emiş Fanı', pill: 'Entalpi Kilitli', reason: 'Dış hava entalpisi uygun: C-pad motorlu kapağı ön açıldı, ıslak ped ve emiş fanları soğutma yapıyor.' },
                    co2: { label: 'CO2 Dozajlama', pill: 'Işınım Eğrisi 850 ppm', reason: 'Güneş ışınımı fotosentezi destekliyor; pencereler düşük açıklıkta iken 850 ppm hedefe dozaj sürüyor.' },
                    boiler: { label: 'Kazan & Isı Deposu', pill: 'Dinamik Su Hedefi', reason: 'Kazan alevi tampondaki termal depoyu 68°C\'ye şarj ediyor; yük önceliğiyle yakıt tasarrufu sağlanıyor.' },
                    heating: { label: 'Ray & Kök Isıtma', pill: 'Kolektör Karışımlı', reason: 'Kolektör 3 yollu vanası ray ısıtma ve bitki kök bölgesine 52°C dengeli sıcak su besliyor.' },
                    irrigation: { label: '64 Vana Sulama', pill: '64×64×64 · 10+1 Kanal', reason: 'Karıştırıcı mikser tankı EC 2.2 / pH 5.8 hedefine kilitlendi; 64 vana ağında aktif grup sulanıyor.' },
                    dli: { label: 'DLI Bitki Aydınlatma', pill: 'Işık Bütçesi 20 mol', reason: 'Günlük DLI hedefini tamamlamak için bitki LED armatürleri devrede; bütçe dolduğunda otomatik kesilir.' }
                }
            }
        },
        en: {
            capFallback: {
                eyebrow: 'MAXIMUM HARDWARE CAPACITY & PROGRAM DEPTH',
                title: '64 Valves · 64 Pumps · 10+1 Fertigation Channels · 64×64×64 Depth',
                subtitle: 'One industrial automation architecture scaling seamlessly from compact starter units to multi-hectare commercial greenhouses.',
                badge: '64×64×64 Industrial Scale',
                metrics: [
                    { val: '64', label: 'Irrigation Valves', sub: 'Scalable from standard 8 up to 64 valves' },
                    { val: '64', label: 'Pump Outputs', sub: 'Irrigation, dosing, mixer and transfer pumps' },
                    { val: '10+1', label: 'Fertilizer + Acid', sub: 'Expands from 2+1 / 4+1 up to 10+1 channels' },
                    { val: '64×64×64', label: 'Prog · Step · Recipe', sub: '64 Programs × 64 Steps × 64 Independent Recipes' },
                    { val: '16 Tanks', label: 'Solution + Mixer', sub: 'Rotating mixer + dry-run protection on all tanks' },
                    { val: 'USB + PC', label: 'Unlimited Logging', sub: 'HMI USB Flash + PC AgriNexus CSV/Excel/PDF' }
                ],
                highlights: [
                    { icon: '🌀', title: 'Fertilizer Mixer & 16 Solution Tanks', desc: 'Mixer pump agitates before and during filling; raw water + EC/pH target filling runs automatically with full dry-run safety.' },
                    { icon: '🧬', title: '64 Programs × 64 Steps × 64 Recipes', desc: 'Independent EC, pH, duration/volume, tank assignment and repeat cycles for every valve, step and recipe.' },
                    { icon: '🎯', title: 'Self-Learning EC / pH PID', desc: 'Once Set equals Actual for the stabilization period, optimal start flow and dosing gain are saved automatically.' },
                    { icon: '💾', title: 'HMI USB Flash & Unlimited PC Archive', desc: 'All irrigation, EC/pH, climate and alarm logs are stored up to USB capacity on HMI and unlimited disk on PC with 1-click export.' }
                ]
            },
            anims: {
                pid: { title: 'Self-Learning EC / pH PID', status: '✓ Learned & Saved', footL: 'Classic On-Off vs Learning PID', footR: 'Set = Actual Equaled → Saved', classic: 'Oscillating', learned: 'Learning PID', eq: 'Set = Actual', saved: '✓ Saved' },
                radiation: { title: 'Solar Radiation Irrigation', status: 'Threshold Met → Valve Open', footL: 'Live Radiation Integral', footR: 'Root-Zone Flow Active', unit: 'J/cm²', valve: 'VALVE OPEN' },
                vpd: { title: 'VPD Vapor Pressure Deficit', status: 'VPD 0.95 kPa · Balanced', footL: 'Stomata Balance Control', footR: 'High-Pressure Fogging Active', temp: '24.5°C', rh: '72% RH', vpd: 'VPD 0.95 kPa' },
                dli: { title: 'DLI Daily Light Integral', status: 'Completing Target', footL: 'Sunlight + Grow LED Supplement', footR: 'Auto Cut-Off at Target', dli: 'DLI: 18.4 / 22 mol/m²', led: 'LED BOOST' },
                drainage: { title: 'Drainage & %30 Recirculation', status: '30% Recovery Active', footL: 'Substrate Runoff & EC Lock', footR: 'Safe Blend with Fresh Water', drain: 'Drain 30%', ecLock: 'EC Lock: Safe' },
                solutionTank: { title: '16 Solution Tanks + Mixer', status: 'Mixer Running · Recipe Ready', footL: 'Raw Water + A/B/C → Mixer', footR: 'Full/Empty & Dry-Run Guard', raw: 'Raw Water', mixer: 'MIXER', dryOk: 'Dry-Run Guard OK' },
                dynamicGroup: { title: 'Dynamic Pumps & 64×64×64 Matrix', status: '64×64×64 Routing Active', footL: 'Multi-Tank → Dynamic Pump', footR: 'Valve Group + Clean Flush', prog: '64 Prog × 64 Step × 64 Recipe', wash: 'Clean Water Flush' },
                dryRunAlarm: { title: 'Raw Water & Tank Dry-Run Lock', status: 'Dry-Run Safety Lock Active', statusWarn: true, footL: 'Critical Tank Level Monitor', footR: 'Pump Interlock Engaged', alarm: 'LOW LEVEL', lock: 'PUMP LOCKED' },
                hwScale: { title: 'Modular I/O & 64×64×64 Scale', status: 'Distributed I/O Bus', statusInfo: true, footL: 'Single Core from 8 to 64 Valves', footR: '64 Pumps · 10+1 Channels', bus: 'RS485 / Ethernet Distributed I/O' },
                dataLogging: { title: 'HMI USB Flash & Unlimited PC Logs', status: 'Archive & Export', statusInfo: true, footL: 'HMI USB (Up to USB Drive Size)', footR: 'PC AgriNexus (Unlimited) → CSV/XLS/PDF', hmi: 'HMI + USB', pc: 'PC Unlimited' }
            },
            grovia: {
                stageTitle: 'GROVIA — 10-Unit Live Interactive Greenhouse Synoptic',
                autoPlay: '▶ Auto Tour',
                pausePlay: '⏸ Pause',
                reasonBadge: 'Live Reason Engine',
                outsideLbl: 'OUTSIDE',
                units: {
                    vent: { label: 'Vents & Wind', pill: 'East/West Proportional', reason: 'West wind detected: only leeward East roof vents opened to 45%; rain and storm locks armed.' },
                    screen: { label: 'Thermal / Shade Screen', pill: 'Partial Shading', reason: 'Shade screen closed to 60% under peak solar load; thermal curtain seals heat loss at night.' },
                    fog: { label: 'High-Pressure Fogging', pill: 'VPD Controlled', reason: 'VPD reached 1.45 kPa: high-pressure mist nozzles engaged with dew-point anti-condensation lock.' },
                    circ: { label: 'Circulation Fans', pill: '0–10 V Soft Ramp', reason: 'Circulation fans running at 70% proportional speed to eliminate thermal and humidity stratification.' },
                    cpad: { label: 'C-Pad & Exhaust Fans', pill: 'Enthalpy Locked', reason: 'Outdoor enthalpy favorable: motorized C-pad damper pre-opened and wet-pad cooling engaged.' },
                    co2: { label: 'CO2 Dosing', pill: 'Solar Curve 850 ppm', reason: 'High photosynthetic light available; dosing holds 850 ppm while roof vents remain nearly closed.' },
                    boiler: { label: 'Boiler & Thermal Buffer', pill: 'Dynamic Target', reason: 'Boiler charges thermal buffer tank to 68°C with load-priority fuel optimization.' },
                    heating: { label: 'Rail & Root Heating', pill: 'Mixing Manifold', reason: '3-way mixing collector supplies steady 52°C water to rail and root-zone heating loops.' },
                    irrigation: { label: '64-Valve Fertigation', pill: '64×64×64 · 10+1 Ch', reason: 'Mixer tank stabilized at EC 2.2 / pH 5.8; dynamic pumps feed active valves in the 64-valve matrix.' },
                    dli: { label: 'DLI Grow Lighting', pill: 'Budget 20 mol/m²', reason: 'LED fixtures supplement daily DLI budget and cut off automatically once target moles are reached.' }
                }
            }
        },
        ru: {
            capFallback: {
                eyebrow: 'МАКСИМАЛЬНАЯ МОЩНОСТЬ И ГЛУБИНА ПРОГРАММ',
                title: '64 Клапана · 64 Насоса · 10+1 Каналов · 64×64×64 Программ',
                subtitle: 'Единая промышленная архитектура: от базового пакета до крупных тепличных комплексов.',
                badge: 'Масштаб 64×64×64',
                metrics: [
                    { val: '64', label: 'Клапаны полива', sub: 'Масштабируется с 8 до 64 клапанов' },
                    { val: '64', label: 'Выходы насосов', sub: 'Полив, дозация, миксер и перекачка' },
                    { val: '10+1', label: 'Каналы удобрений', sub: 'От 2+1 / 4+1 до 10+1 каналов с кислотой' },
                    { val: '64×64×64', label: 'Прог · Шаг · Рецепт', sub: '64 Программы × 64 Шага × 64 Рецепта' },
                    { val: '16 Баков', label: 'Раствор + Миксер', sub: 'Смеситель и защита от сухого хода во всех баках' },
                    { val: 'USB + ПК', label: 'Безлимитный архив', sub: 'USB на HMI + безлимитный диск ПК CSV/Excel/PDF' }
                ],
                highlights: [
                    { icon: '🌀', title: 'Миксер удобрений и 16 растворных баков', desc: 'Миксер перемешивает раствор до и во время наполнения с полной защитой от сухого хода.' },
                    { icon: '🧬', title: '64 Программы × 64 Шага × 64 Рецепта', desc: 'Независимые EC, pH, время/объем, выбор бака и циклы для каждого клапана и шага.' },
                    { icon: '🎯', title: 'Самообучающийся PID EC / pH', desc: 'После выравнивания Set = Факт оптимальный расход автоматически сохраняется в память.' },
                    { icon: '💾', title: 'HMI USB Flash и безлимитный ПК-архив', desc: 'Все события полива, климата и тревог пишутся на USB и ПК с экспортом в Excel/CSV/PDF.' }
                ]
            },
            anims: {
                pid: { title: 'Самообучающийся PID EC / pH', status: '✓ Обучено и сохранено', footL: 'Вкл/Выкл vs Обучаемый PID', footR: 'Set = Факт → Сохранено', classic: 'Колебания', learned: 'Обучаемый PID', eq: 'Set = Факт', saved: '✓ Сохранено' },
                radiation: { title: 'Полив по солнечной радиации', status: 'Порог достигнут → Открыт', footL: 'Накопление радиации', footR: 'Подача в зону корней', unit: 'Дж/см²', valve: 'КЛАПАН ОТКРЫТ' },
                vpd: { title: 'Контроль дефицита пара VPD', status: 'VPD 0.95 кПа · Норма', footL: 'Баланс устьиц листа', footR: 'Туманообразование активно', temp: '24.5°C', rh: '72% RH', vpd: 'VPD 0.95 kPa' },
                dli: { title: 'Дневной интеграл света DLI', status: 'Добор до цели', footL: 'Солнце + LED-досветка', footR: 'Автоотключение по цели', dli: 'DLI: 18.4 / 22 mol/m²', led: 'LED ПОДДЕРЖКА' },
                drainage: { title: 'Дренаж и возврат 30%', status: 'Рециркуляция 30%', footL: 'Сбор дренажа и блок EC', footR: 'Смешение со свежей водой', drain: 'Дренаж 30%', ecLock: 'EC Блок: Норма' },
                solutionTank: { title: '16 Растворных баков + Миксер', status: 'Миксер активен · Готово', footL: 'Вода + A/B/C → Миксер', footR: 'Защита от сухого хода ОК', raw: 'Сырая вода', mixer: 'МИКСЕР', dryOk: 'Защита ОК' },
                dynamicGroup: { title: 'Динамика насосов и 64×64×64', status: 'Маршрутизация 64×64×64', footL: 'Выбор бака → Насос', footR: 'Группа клапанов + Промывка', prog: '64 Прог × 64 Шаг × 64 Рец', wash: 'Промывка чистой водой' },
                dryRunAlarm: { title: 'Защита баков от сухого хода', status: 'Блокировка сухого хода', statusWarn: true, footL: 'Контроль уровня баков', footR: 'Защитный стоп насосов', alarm: 'НИЗКИЙ УРОВЕНЬ', lock: 'БЛОК НАСОСА' },
                hwScale: { title: 'Модульный I/O и масштаб 64×64×64', status: 'Шина распределенного I/O', statusInfo: true, footL: 'От 8 до 64 клапанов', footR: '64 Насоса · 10+1 Каналов', bus: 'RS485 / Ethernet Шина' },
                dataLogging: { title: 'HMI USB Flash и безлимит ПК', status: 'Архив и экспорт', statusInfo: true, footL: 'HMI USB (По объему флешки)', footR: 'ПК AgriNexus (Безлимит) → CSV/XLS/PDF', hmi: 'HMI + USB', pc: 'ПК Безлимит' }
            },
            grovia: {
                stageTitle: 'GROVIA — Интерактивная мнемосхема 10 узлов теплицы',
                autoPlay: '▶ Автообзор',
                pausePlay: '⏸ Пауза',
                reasonBadge: 'Движок причин',
                outsideLbl: 'УЛИЦА',
                units: {
                    vent: { label: 'Фрамуги и ветер', pill: 'Восток/Запад 0–100%', reason: 'Западный ветер: открыты только подветренные восточные фрамуги на 45%; защита от дождя активна.' },
                    screen: { label: 'Тепло/теневой экран', pill: 'Частичное затенение', reason: 'Экран затенения закрыт на 60% при пике солнца; ночью теплоэкран удерживает тепло.' },
                    fog: { label: 'Туманообразование', pill: 'Контроль VPD', reason: 'VPD достиг 1.45 кПа: включены форсунки высокого давления с блокировкой по точке росы.' },
                    circ: { label: 'Циркуляция воздуха', pill: '0–10 В Плавный пуск', reason: 'Вентиляторы работают на 70% для выравнивания температуры и влажности по объему теплицы.' },
                    cpad: { label: 'C-Pad и вытяжка', pill: 'Блок энтальпии', reason: 'Внешняя энтальпия благоприятна: открыта заслонка C-pad, работает испарительное охлаждение.' },
                    co2: { label: 'Дозация CO2', pill: 'Кривая света 850 ppm', reason: 'Высокая освещенность стимулирует фотосинтез; при прикрытых окнах поддерживается 850 ppm.' },
                    boiler: { label: 'Котел и теплоаккумулятор', pill: 'Динамическая уставка', reason: 'Котел заряжает буферный бак до 68°C с приоритетным распределением тепла.' },
                    heating: { label: 'Трубный и корневой обогрев', pill: 'Смесительный коллектор', reason: 'Трехходовой клапан коллектора подает стабильные 52°C в контуры обогрева.' },
                    irrigation: { label: 'Полив 64 клапана', pill: '64×64×64 · 10+1 Кан.', reason: 'Миксер стабилизировал раствор EC 2.2 / pH 5.8; полив идет по активной группе 64 клапанов.' },
                    dli: { label: 'DLI Досветка', pill: 'Бюджет 20 моль/м²', reason: 'Светодиодные светильники добирают дневной баланс DLI и выключаются при достижении цели.' }
                }
            }
        },
        ar: {
            capFallback: {
                eyebrow: 'أقصى سعة للعتاد وعمق البرمجة',
                title: '64 صماماً · 64 مضخة · 10+1 قنوات تسميد · عمق 64×64×64',
                subtitle: 'بنية أتمتة صناعية واحدة تتوسع من الوحدات القياسية إلى البيوت المحمية التجارية الكبرى.',
                badge: 'مقياس صناعي 64×64×64',
                metrics: [
                    { val: '64', label: 'صمام ري', sub: 'يتوسع من 8 صمامات قياسية إلى 64' },
                    { val: '64', label: 'مخرج مضخة', sub: 'مضخات الري والجرعات والخلط والنقل' },
                    { val: '10+1', label: 'قنوات تسميد + حمض', sub: 'يتوسع من 2+1 / 4+1 إلى 10+1 قنوات' },
                    { val: '64×64×64', label: 'برنامج · خطوة · وصفة', sub: '64 برنامجاً × 64 خطوة × 64 وصفة مستقلة' },
                    { val: '16 خزاناً', label: 'محلول + خلاط', sub: 'خلاط دوار وحماية من التشغيل الجاف لكل الخزانات' },
                    { val: 'USB + PC', label: 'سجل بيانات غير محدود', sub: 'ذاكرة USB للشاشة + أرشيف PC غير محدود CSV/PDF' }
                ],
                highlights: [
                    { icon: '🌀', title: 'خلاط الأسمدة و16 خزان محلول', desc: 'يعمل الخلاط قبل وأثناء التعبئة التلقائية بالماء الخام وضبط EC/pH مع حماية التشغيل الجاف.' },
                    { icon: '🧬', title: '64 برنامجاً × 64 خطوة × 64 وصفة', desc: 'تعيين مستقل لـ EC وpH والوقت/الحجم والخزان لكل صمام وخطوة ووصفة.' },
                    { icon: '🎯', title: 'PID ذاتي التعلم لـ EC / pH', desc: 'عند تساوي القيمة المستهدفة والفعلية يتم حفظ معامل البدء الأمثل تلقائياً في الذاكرة.' },
                    { icon: '💾', title: 'ذاكرة USB للشاشة وأرشيف PC غير محدود', desc: 'حفظ كافة بيانات الري والمناخ والإنذارات على USB أو قرص الكمبيوتر مع تصدير فوري.' }
                ]
            },
            anims: {
                pid: { title: 'PID ذاتي التعلم لـ EC / pH', status: '✓ تم التعلم والحفظ', footL: 'التشغيل التقليدي مقابل PID الذكي', footR: 'تساوي الهدف والفعل ← تم الحفظ', classic: 'تذبذب', learned: 'PID متعلم', eq: 'الهدف = الفعلي', saved: '✓ محفوظ' },
                radiation: { title: 'الري بالإشعاع الشمسي', status: 'اكتمال العتبة ← الصمام مفتوح', footL: 'تراكم الإشعاع المباشر', footR: 'التدفق لمنطقة الجذور نشط', unit: 'J/cm²', valve: 'صمام مفتوح' },
                vpd: { title: 'التحكم بـ VPD عجز ضغط البخار', status: 'VPD 0.95 kPa · متوازن', footL: 'توازن ثغور الأوراق', footR: 'نظام التضبيب عالي الضغط نشط', temp: '24.5°C', rh: '72% RH', vpd: 'VPD 0.95 kPa' },
                dli: { title: 'التكامل اليومي للضوء DLI', status: 'استكمال الهدف اليومي', footL: 'الشمس + إضاءة LED النباتية', footR: 'فصل تلقائي عند الاكتمال', dli: 'DLI: 18.4 / 22 mol/m²', led: 'دعم LED' },
                drainage: { title: 'قياس الصرف وإعادة التدوير 30%', status: 'استرداد 30% نشط', footL: 'صرف الجذور وقفل EC الآمن', footR: 'مزج آمن مع الماء العذب', drain: 'صرف 30%', ecLock: 'قفل EC: آمن' },
                solutionTank: { title: '16 خزان محلول + خلاط أسمدة', status: 'الخلاط يعمل · الوصفة جاهزة', footL: 'ماء خام + A/B/C ← الخلاط', footR: 'حساس الامتلاء والحماية الجافة', raw: 'ماء خام', mixer: 'خلاط', dryOk: 'حماية جافة OK' },
                dynamicGroup: { title: 'مضخات ديناميكية وشبكة 64×64×64', status: 'توجيه 64×64×64 نشط', footL: 'خزانات متعددة ← مضخة ديناميكية', footR: 'مجموعة الصمامات + غسيل نقي', prog: '64 برنامج × 64 خطوة × 64 وصفة', wash: 'غسيل بماء نقي' },
                dryRunAlarm: { title: 'حماية الخزانات من التشغيل الجاف', status: 'قفل التشغيل الجاف مفعل', statusWarn: true, footL: 'مراقبة المستوى الحرج', footR: 'إيقاف أمان للمضخات', alarm: 'تنبيه فراغ', lock: 'قفل المضخة' },
                hwScale: { title: 'وحدات I/O وتوسع 64×64×64', status: 'ناقل I/O الموزع', statusInfo: true, footL: 'نواة واحدة من 8 إلى 64 صماماً', footR: '64 مضخة · 10+1 قناة', bus: 'RS485 / Ethernet موزّع' },
                dataLogging: { title: 'ذاكرة USB للشاشة وأرشيف PC غير محدود', status: 'أرشفة وتصدير', statusInfo: true, footL: 'شاشة HMI + USB', footR: 'PC AgriNexus (غير محدود) → CSV/XLS/PDF', hmi: 'HMI + USB', pc: 'PC غير محدود' }
            },
            grovia: {
                stageTitle: 'GROVIA — المخطط التفاعلي الحي لـ 10 وحدات في البيت المحمي',
                autoPlay: '▶ جولة تلقائية',
                pausePlay: '⏸ إيقاف مؤقت',
                reasonBadge: 'محرك الأسباب الحي',
                outsideLbl: 'الخارج',
                units: {
                    vent: { label: 'النوافذ والرياح', pill: 'شرق/غرب تناسبي', reason: 'الرياح غربية: فُتحت النوافذ الشرقية المعاكسة بنسبة 45% فقط مع تفعيل قفل المطر والعواصف.' },
                    screen: { label: 'الستائر الحرارية والظل', pill: 'تظليل جزئي', reason: 'أُغلقت ستارة التظليل بنسبة 60% عند ذروة الشمس وتحفظ الستارة الحرارية الدفء ليلاً.' },
                    fog: { label: 'التضبيب عالي الضغط', pill: 'تحكم VPD', reason: 'وصل VPD إلى 1.45 kPa: تعمل فوهات الضباب مع قفل نقطة الندى لمنع التكثف.' },
                    circ: { label: 'مراوح التدوير', pill: 'سرعة 0–10 V', reason: 'تعمل مراوح التدوير بسرعة تناسبية 70% لتوحيد الحرارة والرطوبة داخل البيت المحمي.' },
                    cpad: { label: 'التبريد التبخيري C-Pad', pill: 'قفل المحتوى الحراري', reason: 'الظروف الخارجية مناسبة: فُتحت بوابة C-Pad مسبقاً وبدأ التبريد التبخيري مع مراوح السحب.' },
                    co2: { label: 'حقن CO2', pill: 'منحنى الضوء 850 ppm', reason: 'الإشعاع الشمسي يدعم التمثيل الضوئي؛ يستمر الحقن عند 850 ppm مع إغلاق شبه كامل للنوافذ.' },
                    boiler: { label: 'الغلاية وخزان الحرارة', pill: 'هدف ديناميكي', reason: 'تقوم الغلاية بشحن خزان الحرارة إلى 68°C مع توزيع أولويات الأحمال لتوفير الوقود.' },
                    heating: { label: 'التدفئة والمجمع', pill: 'مجمع خلط ثلاثي', reason: 'يزود المجمع الثلاثي خطوط السكك ومنطقة الجذور بماء دافئ مستقر عند 52°C.' },
                    irrigation: { label: 'ري 64 صماماً', pill: '64×64×64 · 10+1 قناة', reason: 'استقر الخلاط عند EC 2.2 / pH 5.8؛ تغذي المضخات الصمامات النشطة في شبكة 64 صماماً.' },
                    dli: { label: 'إضاءة النمو DLI', pill: 'ميزانية 20 mol/m²', reason: 'تعمل مصابيح LED لاستكمال حصيلة DLI اليومية وتفصل تلقائياً عند بلوغ الهدف.' }
                }
            }
        },
        fa: {
            capFallback: {
                eyebrow: 'حداکثر ظرفیت سخت‌افزار و عمق برنامه‌ریزی',
                title: '۶۴ شیر · ۶۴ پمپ · ۱۰+۱ کانال کود · عمق ۶۴×۶۴×۶۴',
                subtitle: 'یک معماری اتوماسیون صنعتی واحد که از واحدهای پایه تا گلخانه‌های بزرگ مقیاس‌پذیر است.',
                badge: 'مقیاس صنعتی ۶۴×۶۴×۶۴',
                metrics: [
                    { val: '64', label: 'شیر آبیاری', sub: 'قابل ارتقا از ۸ شیر استاندارد تا ۶۴ شیر' },
                    { val: '64', label: 'خروجی پمپ', sub: 'پمپ آبیاری، دوزینگ، میکسر و انتقال' },
                    { val: '10+1', label: 'کانال کود + اسید', sub: 'ارتقا از ۲+۱ / ۴+۱ تا ۱۰+۱ کانال' },
                    { val: '64×64×64', label: 'برنامه · گام · فرمول', sub: '۶۴ برنامه × ۶۴ گام × ۶۴ فرمول مستقل' },
                    { val: '16 مخزن', label: 'محلول + میکسر', sub: 'میکسر گردان + حفاظت کارکرد خشک در همه مخازن' },
                    { val: 'USB + PC', label: 'ثبت نامحدود داده', sub: 'فلش USB در HMI + آرشیو نامحدود PC و خروجی Excel/PDF' }
                ],
                highlights: [
                    { icon: '🌀', title: 'میکسر کود و ۱۶ مخزن محلول', desc: 'پمپ میکسر پیش و حین پر شدن با آب خام و تنظیم EC/pH کار می‌کند؛ با حفاظت کامل کارکرد خشک.' },
                    { icon: '🧬', title: '۶۴ برنامه × ۶۴ گام × ۶۴ فرمول', desc: 'تنظیم مستقل EC، pH، زمان/حجم، مخزن محلول و تکرار چرخه برای هر شیر و گام.' },
                    { icon: '🎯', title: 'PID خودآموز EC / pH', desc: 'پس از برابری مقدار هدف و لحظه‌ای در پایان زمان تثبیت، ضریب دبی بهینه خودکار ذخیره می‌شود.' },
                    { icon: '💾', title: 'فلش USB در HMI و آرشیو نامحدود PC', desc: 'تمامی سوابق آبیاری، اقلیم و هشدارها روی USB یا دیسک کامپیوتر ذخیره و با یک کلیک خروجی گرفته می‌شود.' }
                ]
            },
            anims: {
                pid: { title: 'PID خودآموز EC / pH', status: '✓ آموزش و ذخیره شد', footL: 'قطع و وصل کلاسیک در برابر PID', footR: 'برابری هدف و لحظه‌ای ← ذخیره شد', classic: 'نوسانی', learned: 'PID خودآموز', eq: 'هدف = لحظه‌ای', saved: '✓ ذخیره شد' },
                radiation: { title: 'آبیاری بر اساس تشعشع خورشید', status: 'آستانه تکمیل ← شیر باز', footL: 'تجمع زنده تشعشع', footR: 'جریان به منطقه ریشه فعال', unit: 'J/cm²', valve: 'شیر باز' },
                vpd: { title: 'کنترل کمبود فشار بخار VPD', status: 'VPD 0.95 kPa · متعادل', footL: 'تعادل روزنه‌های برگ', footR: 'مه‌پاش فشار قوی فعال', temp: '24.5°C', rh: '72% RH', vpd: 'VPD 0.95 kPa' },
                dli: { title: 'انتگرال نور روزانه DLI', status: 'تکمیل بودجه نور', footL: 'نور خورشید + LED رشد', footR: 'قطع خودکار در سقف هدف', dli: 'DLI: 18.4 / 22 mol/m²', led: 'نور LED' },
                drainage: { title: 'سنجش زهکش و بازیافت ۳۰٪', status: 'بازیابی ۳۰٪ فعال', footL: 'زهکش ریشه و قفل ایمنی EC', footR: 'اختلاط ایمن با آب تازه', drain: 'زهکش ۳۰٪', ecLock: 'قفل EC: ایمن' },
                solutionTank: { title: '۱۶ مخزن محلول + میکسر کود', status: 'میکسر فعال · آماده', footL: 'آب خام + A/B/C ← میکسر', footR: 'سنسور پر/خالی و قفل خشک', raw: 'آب خام', mixer: 'میکسر', dryOk: 'حفاظت خشک OK' },
                dynamicGroup: { title: 'پمپ پویا و شبکه ۶۴×۶۴×۶۴', status: 'مسیریابی ۶۴×۶۴×۶۴ فعال', footL: 'مخازن متعدد ← پمپ پویا', footR: 'گروه شیر + شستشوی آب تمیز', prog: '۶۴ برنامه × ۶۴ گام × ۶۴ فرمول', wash: 'شستشو با آب تمیز' },
                dryRunAlarm: { title: 'حفاظت کارکرد خشک مخازن', status: 'قفل ایمنی کارکرد خشک', statusWarn: true, footL: 'پایش سطح بحرانی مخزن', footR: 'توقف ایمنی پمپ فعال شد', alarm: 'هشدار خالی', lock: 'قفل پمپ' },
                hwScale: { title: 'I/O ماژولار و مقیاس ۶۴×۶۴×۶۴', status: 'گذرگاه توزیع‌شده I/O', statusInfo: true, footL: 'از ۸ تا ۶۴ شیر در یک هسته', footR: '۶۴ پمپ · ۱۰+۱ کانال', bus: 'شبکه توزیع‌شده RS485 / Ethernet' },
                dataLogging: { title: 'فلش USB در HMI و آرشیو PC', status: 'آرشیو و خروجی', statusInfo: true, footL: 'HMI + USB (تا ظرفیت فلش)', footR: 'PC AgriNexus (نامحدود) → CSV/XLS/PDF', hmi: 'HMI + USB', pc: 'PC نامحدود' }
            },
            grovia: {
                stageTitle: 'GROVIA — نمای زنده و تعاملی ۱۰ بخش گلخانه',
                autoPlay: '▶ تور خودکار',
                pausePlay: '⏸ توقف',
                reasonBadge: 'موتور دلیل زنده',
                outsideLbl: 'بیرون',
                units: {
                    vent: { label: 'دریچه و باد', pill: 'تناسبی شرق/غرب', reason: 'باد از غرب می‌وزد؛ تنها دریچه شرقی پشت‌به‌باد تا ۴۵٪ باز شد و قفل باران آماده است.' },
                    screen: { label: 'پرده حرارتی و سایبان', pill: 'سایه‌اندازی جزئی', reason: 'در اوج تابش، پرده سایه ۶۰٪ بسته شد و شب‌هنگام پرده حرارتی از اتلاف گرما جلوگیری می‌کند.' },
                    fog: { label: 'مه‌پاش فشار قوی', pill: 'کنترل VPD', reason: 'شاخص VPD به 1.45 kPa رسید؛ نازل‌های مه با قفل نقطه شبنم فعال شدند.' },
                    circ: { label: 'فن‌های سیرکولاسیون', pill: 'دور ۰–۱۰ ولت', reason: 'فن‌های چرخش هوا با سرعت ۷۰٪ لایه‌بندی دما و رطوبت سالن را یکنواخت می‌کنند.' },
                    cpad: { label: 'پد سلولزی و اگزوز', pill: 'قفل آنتالپی', reason: 'آنتالپی هوای بیرون مناسب است؛ دمپر پد پیش‌گشوده شد و خنک‌سازی تبخیری فعال است.' },
                    co2: { label: 'تزریق CO2', pill: 'منحنی نور 850 ppm', reason: 'تابش خورشید فتوسنتز را بالا برده و با بسته بودن نسبی دریچه‌ها، غلظت در 850 ppm تثبیت است.' },
                    boiler: { label: 'بویلر و مخزن حرارتی', pill: 'دمای هدف پویا', reason: 'بویلر مخزن ذخیره حرارتی را تا 68°C شارژ کرده و با اولویت بار در سوخت صرفه‌جویی می‌کند.' },
                    heating: { label: 'گرمایش ریلی و ریشه', pill: 'کلکتور سه‌راهه', reason: 'کلکتور اختلاط آب ۵۲ درجه یکنواخت را به لوله‌های ریلی و منطقه ریشه ارسال می‌کند.' },
                    irrigation: { label: 'آبیاری ۶۴ شیر', pill: '۶۴×۶۴×۶۴ · ۱۰+۱ کانال', reason: 'میکسر محلول را روی EC 2.2 / pH 5.8 تثبیت کرد و پمپ‌ها گروه فعال ۶۴ شیر را آبیاری می‌کنند.' },
                    dli: { label: 'نور رشد DLI', pill: 'بودجه ۲۰ mol/m²', reason: 'چراغ‌های LED کسری نور روزانه DLI را جبران کرده و در رسیدن به هدف خودکار قطع می‌شوند.' }
                }
            }
        },
        az: {
            capFallback: {
                eyebrow: 'MAKSİMUM AVADANLIQ TUTUMU VƏ PROQRAM DƏRİNLİYİ',
                title: '64 Klapan · 64 Nasos · 10+1 Gübrə Kanalı · 64×64×64 Güc',
                subtitle: 'Standart paketlərdən böyük sənaye istixanalarına tək arxitektura ilə böyüyən avtomatika sistemi.',
                badge: '64×64×64 Sənaye Miqyası',
                metrics: [
                    { val: '64', label: 'Suvarma Klapanı', sub: 'Standart 8-dən 64 klapana qədər genişlənir' },
                    { val: '64', label: 'Nasos Çıxışı', sub: 'Suvarma, dozaj, qarışdırıcı və transfer nasosları' },
                    { val: '10+1', label: 'Gübrə + Turşu Kanalı', sub: '2+1 / 4+1-dən 10+1 kanala qədər artır' },
                    { val: '64×64×64', label: 'Proqram · Addım · Resept', sub: '64 Proqram × 64 Addım × 64 Müstəqil Resept' },
                    { val: '16 Çən', label: 'Məhlul + Qarışdırıcı', sub: 'Fırlanan mikser + bütün çənlərdə susuz qoruma' },
                    { val: 'USB + PC', label: 'Limitsiz Qeyd', sub: 'HMI USB Flash + PC AgriNexus Excel/CSV/PDF' }
                ],
                highlights: [
                    { icon: '🌀', title: 'Gübrə Qarışdırıcı & 16 Məhlul Çəni', desc: 'Dolumdan əvvəl və dolum zamanı mikser nasosu işləyir; EC/pH hədəfi və susuz qoruma tam aktivdir.' },
                    { icon: '🧬', title: '64 Proqram × 64 Addım × 64 Resept', desc: 'Hər klapan, addım və resept üçün müstəqil EC, pH, vaxt/həcm və çən seçimi.' },
                    { icon: '🎯', title: 'Avtomatik Öyrənən EC / pH PID', desc: 'Hədəf və cari dəyər bərabərləşdikdə ideal başlanğıc sərfiyyatı avtomatik yaddaşa yazılır.' },
                    { icon: '💾', title: 'HMI USB Flash & PC Limitsiz Arxiv', desc: 'Bütün suvarma, iqlim və xəbərdarlıqlar USB və PC diskində limitsiz saxlanır, bir kliklə ixrac olunur.' }
                ]
            },
            anims: {
                pid: { title: 'Avtomatik Öyrənən EC / pH PID', status: '✓ Öyrənildi & Saxlanıldı', footL: 'Klassik Aç-Qapa vs Öyrənən PID', footR: 'Hədəf = Cari → Yaddaşa Yazıldı', classic: 'Dalğalı', learned: 'Öyrənən PID', eq: 'Hədəf = Cari', saved: '✓ Saxlanıldı' },
                radiation: { title: 'Günəş Radiasiyası ilə Suvarma', status: 'Hədd Doldu → Klapan Açıq', footL: 'Canlı Radiasiya Toplamı', footR: 'Kök Zonasına Axın Aktivdir', unit: 'C/sm²', valve: 'KLAPAN AÇIQ' },
                vpd: { title: 'VPD Buxar Təzyiqi Fərqi Nəzarəti', status: 'VPD 0.95 kPa · Tarazlıqda', footL: 'Stoma Tarazlıq Nəzarəti', footR: 'Yüksək Təzyiqli Dumanlama Aktiv', temp: '24.5°C', rh: '72% RH', vpd: 'VPD 0.95 kPa' },
                dli: { title: 'DLI Gündəlik İşıq İnteqralı', status: 'Hədəf Tamamlanır', footL: 'Günəş + Bitki LED Dəstəyi', footR: 'Hədəfdə Avtomatik Dayanır', dli: 'DLI: 18.4 / 22 mol/m²', led: 'LED DƏSTƏK' },
                drainage: { title: 'Drenaj Ölçümü & 30% Geri Qazanım', status: '30% Geri Qazanım Aktiv', footL: 'Kökaltı Süzülmə & EC Kilidi', footR: 'Təzə Su ilə Təhlükəsiz Qarışım', drain: 'Drenaj 30%', ecLock: 'EC Kilid: Təhlükəsiz' },
                solutionTank: { title: '16 Məhlul Çəni + Qarışdırıcı', status: 'Mikser Aktiv · Resept Hazır', footL: 'Xam Su + A/B/C → Mikser', footR: 'Tam/Boş & Susuz Qoruma Aktiv', raw: 'Xam Su', mixer: 'MİKSER', dryOk: 'Susuz Qoruma OK' },
                dynamicGroup: { title: 'Dinamik Nasos & 64×64×64 Şəbəkə', status: '64×64×64 Yönləndirmə Aktiv', footL: 'Müxtəlif Çən → Dinamik Nasos', footR: 'Seçilən Klapan + Təmiz Yuma', prog: '64 Proq × 64 Addım × 64 Resept', wash: 'Təmiz Su Yuma' },
                dryRunAlarm: { title: 'Xam Su & Çən Susuz Qoruma', status: 'Quru İşləmə Kilidi Aktiv', statusWarn: true, footL: 'Kritik Səviyyə Nəzarəti', footR: 'Nasos Təhlükəsizlik Kilidi', alarm: 'BOŞ XƏBƏRDARLIĞI', lock: 'NASOS KİLİD' },
                hwScale: { title: 'Modulyar I/O & 64×64×64 Miqyas', status: 'Paylanmış I/O Xətti', statusInfo: true, footL: '8-dən 64 Klapana Tək Nüvə', footR: '64 Nasos · 10+1 Kanal', bus: 'RS485 / Ethernet Paylanmış I/O' },
                dataLogging: { title: 'HMI USB Flash & PC Limitsiz Qeyd', status: 'Arxiv & İxrac', statusInfo: true, footL: 'HMI + USB (USB Tutumu Qədər)', footR: 'PC AgriNexus (Limitsiz) → CSV/XLS/PDF', hmi: 'HMI + USB', pc: 'PC Limitsiz' }
            },
            grovia: {
                stageTitle: 'GROVIA — 10 Bölməli Canlı İnteraktiv İstixana Sinoptikası',
                autoPlay: '▶ Avto Təqdimat',
                pausePlay: '⏸ Dayandır',
                reasonBadge: 'Canlı Səbəb Mühərriki',
                outsideLbl: 'ÇÖL HAVA',
                units: {
                    vent: { label: 'Nəfəslik & Külək', pill: 'Şərq/Qərb Mütənasib', reason: 'Külək qərbdən əsdiyi üçün yalnız şərq nəfəslikləri 45% açıldı; yağış və fırtına kilidi hazırdır.' },
                    screen: { label: 'Termal / Kölgə Pərdəsi', pill: 'Qismən Kölgələmə', reason: 'Güclü günəşdə kölgə pərdəsi 60% bağlandı; gecə istilik itkisini tam qapalı pərdə qoruyur.' },
                    fog: { label: 'Yüksək Təzyiqli Duman', pill: 'VPD Nəzarətli', reason: 'VPD 1.45 kPa həddinə çatdığı üçün duman ucluqları şeh nöqtəsi kilidi ilə işə düşdü.' },
                    circ: { label: 'Sirkulyasiya Fanları', pill: '0–10 V Sürət Rampası', reason: 'Fanlar 70% sürətlə işləyərək istixana daxilində temperatur və rütubəti bərabərləşdirir.' },
                    cpad: { label: 'C-Pad & Sorma Fanı', pill: 'Entalpiya Kilidli', reason: 'Çöl havası əlverişlidir: C-pad qapağı ön açıldı, yaş ped və sorma fanları soyutma aparır.' },
                    co2: { label: 'CO2 Dozajı', pill: 'İşıq Əyrisi 850 ppm', reason: 'Günəş işığı fotosintezi dəstəkləyir; nəfəsliklər az açıqkən 850 ppm hədəfi saxlanılır.' },
                    boiler: { label: 'Qazan & İstilik Çəni', pill: 'Dinamik Hədəf', reason: 'Qazan alovu bufer çənini 68°C-yə qədər qızdırır və yük prioriteti ilə yanacağa qənaət edir.' },
                    heating: { label: 'Rels & Kök İsitmə', pill: 'Kollektor Qarışımı', reason: '3-yollu kollektor rels və kök zonası xətlərinə sabit 52°C isti su ötürür.' },
                    irrigation: { label: '64 Klapan Suvarma', pill: '64×64×64 · 10+1 Kanal', reason: 'Mikser çəni EC 2.2 / pH 5.8 hədəfinə sabitləndi; 64 klapan şəbəkəsində aktiv qrup suvarılır.' },
                    dli: { label: 'DLI Bitki İşıqlanması', pill: '20 mol/m² Büdcə', reason: 'LED lampalar gündəlik DLI işıq büdcəsini tamamlayır və hədəfə çatdıqda avtomatik sönür.' }
                }
            }
        }
    };

    /* ─── 1. KAPASİTE VİTRİNİ (64 Vana / 64 Pompa / 10+1 Kanal / 64×64×64) ─── */
    /**
     * 64 Vana · 64 Pompa · 10+1 Kanal · 64×64×64 kapasite vitrinini ve 4 mühendislik kartını HTML olarak döndürür.
     * @param {string} lang - Dil kodu ('tr'|'en'|'ru'|'ar'|'fa'|'az')
     * @param {Object} [plcData] - Harici `SITE.plcCapacity[L]` verisi (opsiyonel)
     * @returns {string} Oluşturulan HTML dizesi
     */
    function renderCapacityMatrix(lang, plcData) {
        const L = normLang(lang);
        const fb = DICT[L].capFallback;
        const d = plcData && typeof plcData === 'object' ? plcData : fb;
        const metrics = Array.isArray(d.metrics) && d.metrics.length ? d.metrics : fb.metrics;
        const highlights = Array.isArray(d.highlights) && d.highlights.length ? d.highlights : fb.highlights;

        return `
        <section class="okvd-cap-wrap" aria-label="${esc(d.title || fb.title)}">
            <div class="okvd-cap-head">
                <div>
                    <div class="okvd-cap-eyebrow"><span class="okvd-live-dot"></span>${esc(d.eyebrow || fb.eyebrow)}</div>
                    <h3 class="okvd-cap-title">${esc(d.title || fb.title)}</h3>
                    <p class="okvd-cap-sub">${esc(d.subtitle || fb.subtitle)}</p>
                </div>
                <span class="okvd-cap-badge">⚡ ${esc(d.badge || fb.badge)}</span>
            </div>
            <div class="okvd-cap-metrics">
                ${metrics.map(m => `
                    <div class="okvd-metric-card">
                        <div class="okvd-metric-val">${esc(m.val)}</div>
                        <div class="okvd-metric-lbl">${esc(m.label)}</div>
                        <div class="okvd-metric-sub">${esc(m.sub)}</div>
                    </div>`).join('')}
            </div>
            <div class="okvd-cap-highlights">
                ${highlights.map(h => `
                    <div class="okvd-hl-card">
                        <div class="okvd-hl-icon">${esc(h.icon || '⚙️')}</div>
                        <div>
                            <h5>${esc(h.title)}</h5>
                            <p>${esc(h.desc)}</p>
                        </div>
                    </div>`).join('')}
            </div>
        </section>`;
    }

    /* ─── 2. 10 OPSİYON & REHBER CANLI SİNOPTİK SAHNELERİ ─── */
    let _uidCounter = 0;
    function nextId(prefix) {
        _uidCounter += 1;
        return prefix + '_' + _uidCounter;
    }

    function buildOptionSvg(key, t) {
        const gid = nextId('okg');
        switch (key) {
            case 'pid':
                return `<svg viewBox="0 0 360 128" role="img" aria-label="${esc(t.title)}">
                    <defs>
                        <linearGradient id="${gid}_g" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stop-color="#ef4444" stop-opacity="0.7"/>
                            <stop offset="100%" stop-color="#4ade80" stop-opacity="1"/>
                        </linearGradient>
                    </defs>
                    <rect x="8" y="8" width="344" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
                    <line x1="20" y1="64" x2="340" y2="64" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.7"/>
                    <text x="24" y="24" fill="#94a3b8" font-size="9.5" font-weight="600">${esc(t.classic)}</text>
                    <text x="195" y="24" fill="#4ade80" font-size="9.5" font-weight="700">${esc(t.learned)}</text>
                    <text x="24" y="59" fill="#38bdf8" font-size="8.5" font-weight="700">${esc(t.eq)} (EC 2.20 / pH 5.80)</text>
                    <!-- Klasik dalgalanan kırmızı eğri -->
                    <path d="M 20 88 Q 38 30 56 88 T 92 88 T 128 88 T 156 54" fill="none" stroke="#ef4444" stroke-width="2.2" opacity="0.85"/>
                    <!-- Öğrenen yeşil PID eğrisi hedefe kilitleniyor -->
                    <path d="M 156 54 Q 178 46 198 63 T 242 64 L 336 64" fill="none" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
                    <circle cx="242" cy="64" r="4" fill="#4ade80"/>
                    <circle cx="336" cy="64" r="4.5" fill="#4ade80" class="okvd-led-pulse"/>
                    <!-- Eşitlik zamanlayıcı barı -->
                    <rect x="20" y="100" width="170" height="8" rx="4" fill="#1e293b"/>
                    <rect x="20" y="100" width="170" height="8" rx="4" fill="#4ade80" class="okvd-bar-anim"/>
                    <!-- Öğrenildi rozeti -->
                    <g class="okvd-badge-anim">
                        <rect x="204" y="92" width="134" height="22" rx="11" fill="rgba(22,163,74,0.22)" stroke="#4ade80" stroke-width="1"/>
                        <text x="271" y="106.5" text-anchor="middle" fill="#86efac" font-size="9.5" font-weight="800">${esc(t.saved)}</text>
                    </g>
                </svg>`;

            case 'radiation':
                return `<svg viewBox="0 0 360 128" role="img" aria-label="${esc(t.title)}">
                    <rect x="8" y="8" width="344" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
                    <!-- Güneş & Radyasyon dalgaları -->
                    <circle cx="48" cy="40" r="15" fill="#f59e0b" opacity="0.9"/>
                    <circle cx="48" cy="40" r="22" fill="none" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4" class="okvd-spin"/>
                    <!-- Birikim J/cm2 barı -->
                    <text x="86" y="34" fill="#fbbf24" font-size="9.5" font-weight="700">650 ${esc(t.unit)}</text>
                    <rect x="86" y="40" width="128" height="10" rx="5" fill="#1e293b"/>
                    <rect x="86" y="40" width="128" height="10" rx="5" fill="#f59e0b" class="okvd-bar-anim"/>
                    <!-- Boru hattı + vana -->
                    <path d="M 44 86 L 238 86 L 238 72 L 320 72" fill="none" stroke="#1e3a5f" stroke-width="9" stroke-linecap="round"/>
                    <path d="M 44 86 L 238 86 L 238 72 L 320 72" fill="none" stroke="#38bdf8" stroke-width="4" class="okvd-flow"/>
                    <!-- Vana -->
                    <polygon points="150,76 170,86 150,96" fill="#16a34a"/>
                    <polygon points="190,76 170,86 190,96" fill="#16a34a"/>
                    <rect x="148" y="59" width="44" height="14" rx="4" fill="rgba(22,163,74,0.25)" stroke="#4ade80"/>
                    <text x="170" y="69" text-anchor="middle" fill="#86efac" font-size="7.5" font-weight="800">${esc(t.valve)}</text>
                    <!-- Kök bölgesi & saksı -->
                    <rect x="266" y="88" width="66" height="22" rx="4" fill="#1f2937" stroke="#475569"/>
                    <circle cx="284" cy="80" r="2.5" fill="#38bdf8" class="okvd-drop"/>
                    <circle cx="308" cy="80" r="2.5" fill="#38bdf8" class="okvd-drop-2"/>
                    <path d="M 299 88 L 299 54 M 299 68 Q 286 58 282 66 M 299 62 Q 312 52 316 60" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round"/>
                </svg>`;

            case 'vpd':
                return `<svg viewBox="0 0 360 128" role="img" aria-label="${esc(t.title)}">
                    <rect x="8" y="8" width="344" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
                    <!-- Sıcaklık / Nem kutuları -->
                    <rect x="20" y="20" width="84" height="36" rx="7" fill="#111b2e" stroke="#2563eb"/>
                    <text x="62" y="35" text-anchor="middle" fill="#93c5fd" font-size="8.5" font-weight="700">TEMP / RH</text>
                    <text x="62" y="49" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800">${esc(t.temp)} · ${esc(t.rh)}</text>
                    <!-- VPD Stoma barı -->
                    <rect x="20" y="68" width="136" height="38" rx="8" fill="#111b2e" stroke="#16a34a"/>
                    <text x="88" y="84" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="800">${esc(t.vpd)}</text>
                    <rect x="32" y="92" width="112" height="6" rx="3" fill="#1e293b"/>
                    <rect x="64" y="92" width="46" height="6" rx="3" fill="#4ade80"/>
                    <circle cx="88" cy="95" r="4" fill="#ffffff" class="okvd-led-pulse"/>
                    <!-- Yüksek basınç sisleme hattı -->
                    <line x1="176" y1="30" x2="338" y2="30" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                    <rect x="206" y="30" width="6" height="8" rx="1" fill="#94a3b8"/>
                    <rect x="256" y="30" width="6" height="8" rx="1" fill="#94a3b8"/>
                    <rect x="306" y="30" width="6" height="8" rx="1" fill="#94a3b8"/>
                    <!-- Sis zerrecikleri -->
                    <g fill="#7dd3fc">
                        <circle cx="209" cy="48" r="2.2" class="okvd-mist"/>
                        <circle cx="203" cy="54" r="1.8" class="okvd-mist-2"/>
                        <circle cx="215" cy="54" r="1.8" class="okvd-mist-2"/>
                        <circle cx="259" cy="48" r="2.2" class="okvd-mist"/>
                        <circle cx="253" cy="54" r="1.8" class="okvd-mist-2"/>
                        <circle cx="265" cy="54" r="1.8" class="okvd-mist-2"/>
                        <circle cx="309" cy="48" r="2.2" class="okvd-mist"/>
                        <circle cx="303" cy="54" r="1.8" class="okvd-mist-2"/>
                        <circle cx="315" cy="54" r="1.8" class="okvd-mist-2"/>
                    </g>
                    <path d="M 209 108 L 209 86 M 259 108 L 259 84 M 309 108 L 309 86" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"/>
                </svg>`;

            case 'dli':
                return `<svg viewBox="0 0 360 128" role="img" aria-label="${esc(t.title)}">
                    <rect x="8" y="8" width="344" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
                    <!-- DLI LED armatürleri -->
                    <rect x="190" y="20" width="142" height="12" rx="4" fill="#334155" stroke="#64748b"/>
                    <rect x="200" y="30" width="122" height="4" rx="2" fill="#f472b6" class="okvd-led-pulse"/>
                    <polygon points="200,34 322,34 338,94 184,94" fill="#e879f9" opacity="0.12" class="okvd-led-pulse"/>
                    <!-- Bitki sırası -->
                    <path d="M 215 104 L 215 74 M 260 104 L 260 70 M 305 104 L 305 74" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="215" cy="70" r="8" fill="#16a34a" opacity="0.6"/>
                    <circle cx="260" cy="66" r="9" fill="#22c55e" opacity="0.7"/>
                    <circle cx="305" cy="70" r="8" fill="#16a34a" opacity="0.6"/>
                    <!-- DLI Bütçe barı -->
                    <text x="22" y="34" fill="#e2e8f0" font-size="9.5" font-weight="700">${esc(t.dli)}</text>
                    <rect x="22" y="44" width="144" height="14" rx="7" fill="#1e293b"/>
                    <rect x="22" y="44" width="144" height="14" rx="7" fill="#a855f7" class="okvd-bar-anim"/>
                    <rect x="22" y="72" width="110" height="24" rx="6" fill="rgba(168,85,247,0.18)" stroke="#c084fc"/>
                    <text x="77" y="87" text-anchor="middle" fill="#e9d5ff" font-size="9" font-weight="800">💡 ${esc(t.led)}</text>
                </svg>`;

            case 'drainage':
                return `<svg viewBox="0 0 360 128" role="img" aria-label="${esc(t.title)}">
                    <rect x="8" y="8" width="344" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
                    <!-- Kokopit saksı -->
                    <rect x="28" y="24" width="96" height="24" rx="4" fill="#334155" stroke="#64748b"/>
                    <path d="M 55 24 L 55 12 M 97 24 L 97 12" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round"/>
                    <!-- Süzülen drenaj damlaları -->
                    <circle cx="54" cy="54" r="2.6" fill="#38bdf8" class="okvd-drop"/>
                    <circle cx="76" cy="54" r="2.6" fill="#38bdf8" class="okvd-drop-2"/>
                    <circle cx="98" cy="54" r="2.6" fill="#38bdf8" class="okvd-drop"/>
                    <!-- Drenaj ölçüm tankı -->
                    <rect x="40" y="76" width="72" height="34" rx="6" fill="#0f172a" stroke="#38bdf8"/>
                    <rect x="43" y="92" width="66" height="15" rx="3" fill="#0284c7" opacity="0.6" class="okvd-level"/>
                    <text x="76" y="88" text-anchor="middle" fill="#bae6fd" font-size="8.5" font-weight="700">${esc(t.drain)}</text>
                    <!-- Geri kazanım hattı & EC kilidi -->
                    <path d="M 112 94 L 220 94 L 220 52 L 320 52" fill="none" stroke="#1e3a5f" stroke-width="7"/>
                    <path d="M 112 94 L 220 94 L 220 52 L 320 52" fill="none" stroke="#4ade80" stroke-width="3.5" class="okvd-flow"/>
                    <rect x="136" y="24" width="108" height="24" rx="6" fill="rgba(22,163,74,0.18)" stroke="#4ade80"/>
                    <text x="190" y="39" text-anchor="middle" fill="#86efac" font-size="8.5" font-weight="800">🔒 ${esc(t.ecLock)}</text>
                    <circle cx="290" cy="52" r="14" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
                    <text x="290" y="55" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="800">30%</text>
                </svg>`;

            case 'solutionTank':
                return `<svg viewBox="0 0 360 128" role="img" aria-label="${esc(t.title)}">
                    <rect x="8" y="8" width="344" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
                    <!-- Ham su & A/B/C gübre girişleri -->
                    <path d="M 24 32 L 130 32" fill="none" stroke="#38bdf8" stroke-width="4" class="okvd-flow"/>
                    <text x="24" y="24" fill="#93c5fd" font-size="8" font-weight="700">${esc(t.raw)}</text>
                    <path d="M 24 60 L 130 60" fill="none" stroke="#4ade80" stroke-width="3.5" class="okvd-flow-slow"/>
                    <text x="24" y="52" fill="#86efac" font-size="8" font-weight="700">A / B / C + Acid</text>
                    <!-- Merkez Solüsyon Tankı + Dönen Karıştırıcı Mikser -->
                    <rect x="132" y="20" width="92" height="88" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
                    <rect x="136" y="46" width="84" height="58" rx="6" fill="rgba(14,165,233,0.28)" class="okvd-level"/>
                    <!-- Karıştırıcı mili ve dönen pervanesi -->
                    <line x1="178" y1="20" x2="178" y2="76" stroke="#cbd5e1" stroke-width="2.5"/>
                    <g class="okvd-spin">
                        <ellipse cx="178" cy="76" rx="18" ry="4.5" fill="#4ade80"/>
                        <ellipse cx="178" cy="76" rx="4.5" ry="18" fill="#38bdf8" opacity="0.8"/>
                    </g>
                    <text x="178" y="37" text-anchor="middle" fill="#f8fafc" font-size="8.5" font-weight="800">${esc(t.mixer)}</text>
                    <!-- Tam / Boş sensörleri + çıkış + Susuz Koruma -->
                    <circle cx="218" cy="40" r="3.5" fill="#4ade80" class="okvd-led-pulse"/>
                    <circle cx="218" cy="94" r="3.5" fill="#38bdf8"/>
                    <path d="M 224 88 L 336 88" fill="none" stroke="#4ade80" stroke-width="4" class="okvd-flow"/>
                    <rect x="236" y="24" width="106" height="24" rx="6" fill="rgba(22,163,74,0.2)" stroke="#4ade80"/>
                    <text x="289" y="39" text-anchor="middle" fill="#86efac" font-size="8" font-weight="800">🛡️ ${esc(t.dryOk)}</text>
                    <rect x="246" y="56" width="88" height="20" rx="5" fill="#111b2e" stroke="#334155"/>
                    <text x="290" y="69" text-anchor="middle" fill="#93c5fd" font-size="8" font-weight="700">16 TANK · EC/pH</text>
                </svg>`;

            case 'dynamicGroup':
                return `<svg viewBox="0 0 360 128" role="img" aria-label="${esc(t.title)}">
                    <rect x="8" y="8" width="344" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
                    <!-- Sol tanklar -->
                    <rect x="20" y="20" width="44" height="26" rx="5" fill="#111b2e" stroke="#38bdf8"/>
                    <text x="42" y="36" text-anchor="middle" fill="#93c5fd" font-size="8" font-weight="700">T1–T8</text>
                    <rect x="20" y="54" width="44" height="26" rx="5" fill="#111b2e" stroke="#4ade80"/>
                    <text x="42" y="70" text-anchor="middle" fill="#86efac" font-size="8" font-weight="700">T9–T16</text>
                    <rect x="20" y="88" width="44" height="22" rx="5" fill="#111b2e" stroke="#94a3b8"/>
                    <text x="42" y="102" text-anchor="middle" fill="#cbd5e1" font-size="7.5" font-weight="700">H2O</text>
                    <!-- Yönlendirme matrisi -->
                    <path d="M 64 33 L 136 56 M 64 67 L 136 56 M 64 99 L 136 96" fill="none" stroke="#38bdf8" stroke-width="2.5" class="okvd-flow"/>
                    <rect x="136" y="34" width="96" height="44" rx="8" fill="#111b2e" stroke="#4ade80" stroke-width="1.5"/>
                    <text x="184" y="52" text-anchor="middle" fill="#4ade80" font-size="8.5" font-weight="800">64 POMPA</text>
                    <text x="184" y="66" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-weight="600">${esc(t.prog)}</text>
                    <!-- Vana grupları + temiz yıkama -->
                    <path d="M 232 48 L 284 32 M 232 58 L 284 62 M 232 96 L 284 96" fill="none" stroke="#4ade80" stroke-width="2.5" class="okvd-flow"/>
                    <rect x="284" y="20" width="56" height="22" rx="5" fill="rgba(22,163,74,0.2)" stroke="#4ade80"/>
                    <text x="312" y="34" text-anchor="middle" fill="#86efac" font-size="8" font-weight="700">V1–V32</text>
                    <rect x="284" y="50" width="56" height="22" rx="5" fill="rgba(37,99,235,0.2)" stroke="#38bdf8"/>
                    <text x="312" y="64" text-anchor="middle" fill="#93c5fd" font-size="8" font-weight="700">V33–V64</text>
                    <rect x="256" y="84" width="84" height="22" rx="5" fill="#1e293b" stroke="#64748b"/>
                    <text x="298" y="98" text-anchor="middle" fill="#cbd5e1" font-size="7.2" font-weight="700">${esc(t.wash)}</text>
                </svg>`;

            case 'dryRunAlarm':
                return `<svg viewBox="0 0 360 128" role="img" aria-label="${esc(t.title)}">
                    <rect x="8" y="8" width="344" height="112" rx="8" fill="#0b1220" stroke="#7f1d1d"/>
                    <!-- Düşük seviyeli tank -->
                    <rect x="26" y="22" width="76" height="84" rx="8" fill="#0f172a" stroke="#ef4444" stroke-width="1.6"/>
                    <rect x="30" y="88" width="68" height="14" rx="4" fill="#ef4444" opacity="0.45"/>
                    <line x1="30" y1="74" x2="98" y2="74" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>
                    <circle cx="92" cy="74" r="4" fill="#ef4444" class="okvd-blink"/>
                    <text x="64" y="52" text-anchor="middle" fill="#fca5a5" font-size="8.5" font-weight="800" class="okvd-blink">⚠ ${esc(t.alarm)}</text>
                    <!-- Kesilen hat & kilitlenen pompa -->
                    <line x1="102" y1="88" x2="188" y2="88" stroke="#ef4444" stroke-width="3" stroke-dasharray="5 5"/>
                    <circle cx="212" cy="82" r="20" fill="#111b2e" stroke="#ef4444" stroke-width="2"/>
                    <line x1="198" y1="68" x2="226" y2="96" stroke="#ef4444" stroke-width="2.6"/>
                    <rect x="248" y="42" width="90" height="44" rx="8" fill="rgba(239,68,68,0.16)" stroke="#ef4444"/>
                    <text x="293" y="61" text-anchor="middle" fill="#fca5a5" font-size="9" font-weight="800">🔒 ${esc(t.lock)}</text>
                    <text x="293" y="75" text-anchor="middle" fill="#fde68a" font-size="7.5" font-weight="600">0 RPM · SAFE</text>
                </svg>`;

            case 'hwScale':
                return `<svg viewBox="0 0 360 128" role="img" aria-label="${esc(t.title)}">
                    <rect x="8" y="8" width="344" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
                    <!-- 4 ölçek bloğu -->
                    <rect x="20" y="22" width="74" height="42" rx="8" fill="#111b2e" stroke="#4ade80"/>
                    <text x="57" y="40" text-anchor="middle" fill="#4ade80" font-size="13" font-weight="900">64</text>
                    <text x="57" y="54" text-anchor="middle" fill="#cbd5e1" font-size="8" font-weight="700">VANA</text>

                    <rect x="102" y="22" width="74" height="42" rx="8" fill="#111b2e" stroke="#38bdf8"/>
                    <text x="139" y="40" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="900">64</text>
                    <text x="139" y="54" text-anchor="middle" fill="#cbd5e1" font-size="8" font-weight="700">POMPA</text>

                    <rect x="184" y="22" width="74" height="42" rx="8" fill="#111b2e" stroke="#4ade80"/>
                    <text x="221" y="40" text-anchor="middle" fill="#4ade80" font-size="13" font-weight="900">10+1</text>
                    <text x="221" y="54" text-anchor="middle" fill="#cbd5e1" font-size="8" font-weight="700">KANAL</text>

                    <rect x="266" y="22" width="74" height="42" rx="8" fill="#111b2e" stroke="#38bdf8"/>
                    <text x="303" y="40" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="900">64×64×64</text>
                    <text x="303" y="54" text-anchor="middle" fill="#cbd5e1" font-size="7.5" font-weight="700">PROG·ADIM</text>

                    <!-- Dağıtık I/O veri yolu -->
                    <line x1="28" y1="86" x2="332" y2="86" stroke="#38bdf8" stroke-width="3" class="okvd-flow"/>
                    <circle cx="57" cy="86" r="4" fill="#4ade80" class="okvd-led-pulse"/>
                    <circle cx="139" cy="86" r="4" fill="#38bdf8" class="okvd-led-pulse"/>
                    <circle cx="221" cy="86" r="4" fill="#4ade80" class="okvd-led-pulse"/>
                    <circle cx="303" cy="86" r="4" fill="#38bdf8" class="okvd-led-pulse"/>
                    <text x="180" y="106" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-weight="700">${esc(t.bus)}</text>
                </svg>`;

            case 'dataLogging':
            default:
                return `<svg viewBox="0 0 360 128" role="img" aria-label="${esc(t.title)}">
                    <rect x="8" y="8" width="344" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
                    <!-- Sol: HMI + USB Flash -->
                    <rect x="20" y="26" width="84" height="50" rx="8" fill="#111b2e" stroke="#4ade80"/>
                    <text x="62" y="47" text-anchor="middle" fill="#4ade80" font-size="9.5" font-weight="800">${esc(t.hmi)}</text>
                    <text x="62" y="61" text-anchor="middle" fill="#94a3b8" font-size="7.5" font-weight="600">USB Flash</text>
                    <!-- Merkez Canlı Veri Motoru -->
                    <rect x="136" y="22" width="88" height="56" rx="10" fill="rgba(37,99,235,0.18)" stroke="#38bdf8"/>
                    <text x="180" y="43" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="800">LOG ENGINE</text>
                    <text x="180" y="57" text-anchor="middle" fill="#93c5fd" font-size="7.2">EC·pH·İklim·Alarm</text>
                    <!-- Sağ: PC AgriNexus Sınırsız Disk -->
                    <rect x="256" y="26" width="84" height="50" rx="8" fill="#111b2e" stroke="#38bdf8"/>
                    <text x="298" y="47" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="800">${esc(t.pc)}</text>
                    <text x="298" y="61" text-anchor="middle" fill="#94a3b8" font-size="7.5" font-weight="600">AgriNexus DB</text>
                    <!-- Akış okları -->
                    <line x1="136" y1="50" x2="104" y2="50" stroke="#4ade80" stroke-width="2.5" class="okvd-flow"/>
                    <line x1="224" y1="50" x2="256" y2="50" stroke="#38bdf8" stroke-width="2.5" class="okvd-flow"/>
                    <!-- Alt Dışa Aktarım Rozetleri -->
                    <rect x="82" y="90" width="56" height="20" rx="5" fill="rgba(22,163,74,0.2)" stroke="#4ade80"/>
                    <text x="110" y="103" text-anchor="middle" fill="#86efac" font-size="8" font-weight="800">CSV</text>
                    <rect x="152" y="90" width="56" height="20" rx="5" fill="rgba(22,163,74,0.2)" stroke="#4ade80"/>
                    <text x="180" y="103" text-anchor="middle" fill="#86efac" font-size="8" font-weight="800">EXCEL</text>
                    <rect x="222" y="90" width="56" height="20" rx="5" fill="rgba(37,99,235,0.2)" stroke="#38bdf8"/>
                    <text x="250" y="103" text-anchor="middle" fill="#93c5fd" font-size="8" font-weight="800">PDF</text>
                </svg>`;
        }
    }

    /**
     * Verilen `animKey` için canlı hareketli SCADA sinoptik kartını HTML string olarak döndürür.
     * @param {string} animKey - 10 animasyon anahtarından biri
     * @param {string} lang - Dil kodu
     * @returns {string} Oluşturulan HTML dizesi
     */
    function renderOptionAnim(animKey, lang) {
        const L = normLang(lang);
        const safeKey = ANIM_KEYS.includes(animKey) ? animKey : 'pid';
        const t = DICT[L].anims[safeKey] || DICT.tr.anims.pid;
        const statusCls = t.statusWarn ? 'is-warn' : t.statusInfo ? 'is-info' : '';

        return `
        <div class="okvd-anim-card" data-okvd-anim="${esc(safeKey)}">
            <div class="okvd-anim-top">
                <span class="okvd-anim-tag"><span class="okvd-live-dot"></span>${esc(t.title)}</span>
                <span class="okvd-anim-status ${statusCls}">${esc(t.status)}</span>
            </div>
            <div class="okvd-svg-stage">${buildOptionSvg(safeKey, t)}</div>
            <div class="okvd-anim-foot">
                <span>${esc(t.footL)}</span>
                <strong>${esc(t.footR)}</strong>
            </div>
        </div>`;
    }

    /* ─── 3. GROVIA 10 BİRİMLİ CANLI İNTERAKTİF SERA KESİT SAHNESİ ─── */
    const _stageTimers = new Map();

    /**
     * GROVIA 10 birimli interaktif sera sinoptik sahnesinin HTML çıktısını üretir.
     * @param {string} stageId - Sahneyi taşıyan benzersiz kimlik
     * @param {string} lang - Dil kodu
     * @returns {string} Etkileşimli sahne HTML dizesi
     */
    function renderGroviaStageHtml(stageId, lang) {
        const L = normLang(lang);
        const g = DICT[L].grovia;
        const sid = String(stageId || 'groviaInteractiveStage');
        const firstKey = 'vent';
        const firstUnit = g.units[firstKey];

        return `
        <div class="okvd-grovia-stage" id="${esc(sid)}_root" data-stage-id="${esc(sid)}" data-lang="${esc(L)}">
            <div class="okvd-gs-bar">
                <div class="okvd-gs-title"><span class="okvd-live-dot"></span><span>${esc(g.stageTitle)}</span></div>
                <button type="button" class="okvd-gs-auto-btn is-playing" data-okvd-auto="${esc(sid)}" aria-pressed="true">${esc(g.pausePlay)}</button>
            </div>

            <div class="okvd-gs-tabs" role="tablist">
                ${UNIT_KEYS.map((uKey, idx) => `
                    <button type="button" role="tab" aria-selected="${idx === 0}" class="okvd-gs-tab ${idx === 0 ? 'is-active' : ''}" data-unit-tab="${esc(uKey)}">
                        ${esc(g.units[uKey].label)}
                    </button>`).join('')}
            </div>

            <div class="okvd-gs-reason">
                <div class="okvd-gs-reason-main">
                    <strong>${esc(g.reasonBadge)}:</strong>
                    <span data-okvd-reason-text>${esc(firstUnit.reason)}</span>
                </div>
                <span class="okvd-gs-reason-pill" data-okvd-reason-pill>${esc(firstUnit.pill)}</span>
            </div>

            <div class="okvd-gs-canvas">
                <svg viewBox="0 0 960 420" class="okvd-gs-svg" role="img" aria-label="${esc(g.stageTitle)}">
                    <defs>
                        <linearGradient id="${esc(sid)}_sky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#0b162a"/>
                            <stop offset="100%" stop-color="#070b14"/>
                        </linearGradient>
                        <linearGradient id="${esc(sid)}_boiler" x1="0" y1="1" x2="0" y2="0">
                            <stop offset="0%" stop-color="#1d4ed8"/>
                            <stop offset="50%" stop-color="#f59e0b"/>
                            <stop offset="100%" stop-color="#ef4444"/>
                        </linearGradient>
                    </defs>

                    <!-- Arka plan & Zemin -->
                    <rect x="0" y="0" width="960" height="420" fill="url(#${esc(sid)}_sky)"/>
                    <rect x="0" y="348" width="960" height="72" fill="#0d1726"/>
                    <line x1="0" y1="348" x2="960" y2="348" stroke="#1e293b" stroke-width="2"/>

                    <!-- Dış Meteoroloji Direği -->
                    <g opacity="0.82">
                        <line x1="86" y1="140" x2="86" y2="348" stroke="#475569" stroke-width="3"/>
                        <circle cx="86" cy="134" r="10" fill="#f59e0b"/>
                        <line x1="68" y1="154" x2="104" y2="154" stroke="#64748b" stroke-width="2"/>
                        <text x="86" y="336" text-anchor="middle" fill="#64748b" font-size="9" font-weight="700">${esc(g.outsideLbl)}</text>
                    </g>

                    <!-- Ana Sera İskeleti (2 Venlo Çatılı Yapı) -->
                    <path d="M 160 348 L 160 175 L 320 96 L 480 175 L 640 96 L 800 175 L 800 348" fill="rgba(15, 23, 42, 0.42)" stroke="#334155" stroke-width="3"/>
                    <line x1="480" y1="175" x2="480" y2="348" stroke="#1e293b" stroke-width="2"/>
                    <line x1="160" y1="175" x2="800" y2="175" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="4 4"/>

                    <!-- Bitki Sıraları (Ortak Dekor) -->
                    <g opacity="0.8">
                        <rect x="220" y="324" width="170" height="16" rx="4" fill="#1e293b" stroke="#334155"/>
                        <rect x="530" y="324" width="170" height="16" rx="4" fill="#1e293b" stroke="#334155"/>
                        <path d="M 245 324 L 245 268 M 285 324 L 285 260 M 325 324 L 325 265 M 365 324 L 365 270" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
                        <path d="M 555 324 L 555 268 M 595 324 L 595 260 M 635 324 L 635 265 M 675 324 L 675 270" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
                        <circle cx="245" cy="264" r="10" fill="#22c55e" opacity="0.75"/>
                        <circle cx="285" cy="256" r="12" fill="#16a34a" opacity="0.85"/>
                        <circle cx="325" cy="262" r="10" fill="#22c55e" opacity="0.75"/>
                        <circle cx="365" cy="266" r="9" fill="#16a34a" opacity="0.75"/>
                        <circle cx="555" cy="264" r="10" fill="#22c55e" opacity="0.75"/>
                        <circle cx="595" cy="256" r="12" fill="#16a34a" opacity="0.85"/>
                        <circle cx="635" cy="262" r="10" fill="#22c55e" opacity="0.75"/>
                        <circle cx="675" cy="266" r="9" fill="#16a34a" opacity="0.75"/>
                    </g>

                    <!-- 1) PENCERE & RÜZGAR (vent) -->
                    <g class="okvd-unit-layer is-active" data-unit="vent">
                        <line x1="286" y1="112" x2="320" y2="96" stroke="#4ade80" stroke-width="5" stroke-linecap="round" class="okvd-vent-l"/>
                        <line x1="640" y1="96" x2="676" y2="112" stroke="#4ade80" stroke-width="5" stroke-linecap="round" class="okvd-vent-r"/>
                        <path d="M 102 108 L 154 108" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6 4" class="okvd-flow"/>
                        <path d="M 658 84 Q 684 62 708 80" fill="none" stroke="#4ade80" stroke-width="2.2" class="okvd-flow"/>
                        <rect x="266" y="64" width="108" height="22" rx="6" fill="rgba(22,163,74,0.22)" stroke="#4ade80"/>
                        <text x="320" y="79" text-anchor="middle" fill="#86efac" font-size="10" font-weight="800">VENT 45%</text>
                    </g>

                    <!-- 2) TERMAL / GÖLGE PERDE (screen) -->
                    <g class="okvd-unit-layer" data-unit="screen">
                        <line x1="168" y1="178" x2="792" y2="178" stroke="#64748b" stroke-width="2"/>
                        <g class="okvd-screen-move">
                            <rect x="172" y="172" width="240" height="10" rx="3" fill="#38bdf8" opacity="0.8"/>
                            <rect x="488" y="172" width="240" height="10" rx="3" fill="#38bdf8" opacity="0.8"/>
                        </g>
                        <rect x="415" y="146" width="130" height="22" rx="6" fill="rgba(37,99,235,0.25)" stroke="#38bdf8"/>
                        <text x="480" y="161" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="800">SCREEN 60%</text>
                    </g>

                    <!-- 3) YÜKSEK BASINÇ SİSLEME (fog) -->
                    <g class="okvd-unit-layer" data-unit="fog">
                        <line x1="210" y1="204" x2="740" y2="204" stroke="#38bdf8" stroke-width="3"/>
                        <g fill="#7dd3fc">
                            <circle cx="260" cy="218" r="3" class="okvd-mist"/><circle cx="272" cy="224" r="2.2" class="okvd-mist-2"/>
                            <circle cx="340" cy="218" r="3" class="okvd-mist"/><circle cx="352" cy="224" r="2.2" class="okvd-mist-2"/>
                            <circle cx="570" cy="218" r="3" class="okvd-mist"/><circle cx="582" cy="224" r="2.2" class="okvd-mist-2"/>
                            <circle cx="650" cy="218" r="3" class="okvd-mist"/><circle cx="662" cy="224" r="2.2" class="okvd-mist-2"/>
                        </g>
                        <rect x="424" y="192" width="112" height="22" rx="6" fill="rgba(14,165,233,0.22)" stroke="#38bdf8"/>
                        <text x="480" y="207" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="800">FOG · VPD</text>
                    </g>

                    <!-- 4) SİRKÜLASYON FANI (circ) -->
                    <g class="okvd-unit-layer" data-unit="circ">
                        <g transform="translate(300,198)">
                            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>
                            <g class="okvd-spin-fast">
                                <rect x="-13" y="-3" width="26" height="6" rx="3" fill="#4ade80"/>
                                <rect x="-3" y="-13" width="6" height="26" rx="3" fill="#38bdf8"/>
                            </g>
                        </g>
                        <g transform="translate(620,198)">
                            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>
                            <g class="okvd-spin-fast">
                                <rect x="-13" y="-3" width="26" height="6" rx="3" fill="#4ade80"/>
                                <rect x="-3" y="-13" width="6" height="26" rx="3" fill="#38bdf8"/>
                            </g>
                        </g>
                        <path d="M 326 198 L 580 198" stroke="#4ade80" stroke-width="2.5" class="okvd-flow"/>
                    </g>

                    <!-- 5) C-PAD & EMİŞ FANI (cpad) -->
                    <g class="okvd-unit-layer" data-unit="cpad">
                        <!-- Sağ duvar C-Pad ıslak ped -->
                        <rect x="790" y="210" width="18" height="122" rx="4" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
                        <line x1="799" y1="214" x2="799" y2="328" stroke="#bae6fd" stroke-width="2.5" class="okvd-flow"/>
                        <!-- Sol duvar Emiş Fanı -->
                        <circle cx="160" cy="264" r="24" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
                        <g transform="translate(160,264)">
                            <g class="okvd-spin-fast">
                                <rect x="-17" y="-4" width="34" height="8" rx="4" fill="#38bdf8"/>
                                <rect x="-4" y="-17" width="8" height="34" rx="4" fill="#4ade80"/>
                            </g>
                        </g>
                        <!-- Serin hava akışı -->
                        <path d="M 780 270 L 200 270" stroke="#38bdf8" stroke-width="3" class="okvd-flow"/>
                    </g>

                    <!-- 6) CO2 DOZAJLAMA (co2) -->
                    <g class="okvd-unit-layer" data-unit="co2">
                        <rect x="454" y="268" width="52" height="72" rx="8" fill="#111b2e" stroke="#4ade80" stroke-width="1.8"/>
                        <text x="480" y="294" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="900">CO2</text>
                        <text x="480" y="310" text-anchor="middle" fill="#cbd5e1" font-size="9" font-weight="700">850 ppm</text>
                        <path d="M 454 318 L 240 318 M 506 318 L 700 318" stroke="#4ade80" stroke-width="2.5" class="okvd-flow"/>
                    </g>

                    <!-- 7) KAZAN & TERMAL DEPO (boiler) -->
                    <g class="okvd-unit-layer" data-unit="boiler">
                        <rect x="20" y="252" width="58" height="96" rx="8" fill="#111b2e" stroke="#f59e0b" stroke-width="2"/>
                        <!-- Alev -->
                        <path d="M 49 332 C 36 332 37 312 49 298 C 61 312 62 332 49 332 Z" fill="#f59e0b" class="okvd-flicker"/>
                        <path d="M 49 332 C 42 332 43 319 49 310 C 55 319 56 332 49 332 Z" fill="#fde047" class="okvd-flicker"/>
                        <!-- Termal Depo -->
                        <rect x="90" y="244" width="46" height="104" rx="10" fill="url(#${esc(sid)}_boiler)" stroke="#fbbf24" stroke-width="2"/>
                        <text x="113" y="296" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="900">68°C</text>
                        <path d="M 78 272 L 90 272 M 136 314 L 220 314" stroke="#f97316" stroke-width="3.5" class="okvd-flow"/>
                    </g>

                    <!-- 8) RAY & KÖK ISITMA (heating) -->
                    <g class="okvd-unit-layer" data-unit="heating">
                        <line x1="210" y1="340" x2="404" y2="340" stroke="#ef4444" stroke-width="5" class="okvd-flow"/>
                        <line x1="516" y1="340" x2="712" y2="340" stroke="#ef4444" stroke-width="5" class="okvd-flow"/>
                        <path d="M 260 332 Q 265 316 260 302 M 340 332 Q 345 316 340 302 M 580 332 Q 585 316 580 302 M 660 332 Q 665 316 660 302" fill="none" stroke="#fb923c" stroke-width="2.2" class="okvd-rise"/>
                        <rect x="424" y="318" width="112" height="22" rx="6" fill="rgba(239,68,68,0.22)" stroke="#f87171"/>
                        <text x="480" y="333" text-anchor="middle" fill="#fecaca" font-size="10" font-weight="800">52°C LOOP</text>
                    </g>

                    <!-- 9) 64 VANA SULAMA & GÜBRELEME (irrigation) -->
                    <g class="okvd-unit-layer" data-unit="irrigation">
                        <rect x="826" y="254" width="114" height="94" rx="10" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>
                        <text x="883" y="274" text-anchor="middle" fill="#4ade80" font-size="9.5" font-weight="800">64V · 64P · 10+1</text>
                        <circle cx="883" cy="306" r="14" fill="rgba(56,189,248,0.2)" stroke="#38bdf8"/>
                        <g transform="translate(883,306)">
                            <g class="okvd-spin">
                                <ellipse cx="0" cy="0" rx="10" ry="3" fill="#4ade80"/>
                                <ellipse cx="0" cy="0" rx="3" ry="10" fill="#38bdf8"/>
                            </g>
                        </g>
                        <text x="883" y="336" text-anchor="middle" fill="#93c5fd" font-size="8.5" font-weight="700">EC 2.2 · pH 5.8</text>
                        <path d="M 826 330 L 220 330" stroke="#38bdf8" stroke-width="3.5" class="okvd-flow"/>
                    </g>

                    <!-- 10) DLI BİTKİ AYDINLATMA (dli) -->
                    <g class="okvd-unit-layer" data-unit="dli">
                        <rect x="230" y="220" width="150" height="8" rx="3" fill="#c084fc"/>
                        <polygon points="232,228 378,228 396,322 214,322" fill="#e879f9" opacity="0.18" class="okvd-led-pulse"/>
                        <rect x="540" y="220" width="150" height="8" rx="3" fill="#c084fc"/>
                        <polygon points="542,228 688,228 706,322 524,322" fill="#e879f9" opacity="0.18" class="okvd-led-pulse"/>
                        <rect x="424" y="224" width="112" height="22" rx="6" fill="rgba(168,85,247,0.25)" stroke="#c084fc"/>
                        <text x="480" y="239" text-anchor="middle" fill="#f3e8ff" font-size="10" font-weight="800">DLI 20 mol</text>
                    </g>
                </svg>
            </div>
        </div>`;
    }

    /**
     * Belirtilen GROVIA sahnesinde seçili birimi aktifleştirir ve Neden Motoru metnini günceller.
     * @param {string} stageId - Sahne kimliği
     * @param {string} unitKey - Birim anahtarı ('vent'..'dli')
     */
    function selectGroviaUnit(stageId, unitKey) {
        if (typeof document === 'undefined') return;
        const sid = String(stageId || 'groviaInteractiveStage');
        const root = document.getElementById(sid + '_root') || document.querySelector(`[data-stage-id="${sid}"]`);
        if (!root) return;

        const L = normLang(root.getAttribute('data-lang'));
        const safeKey = UNIT_KEYS.includes(unitKey) ? unitKey : 'vent';
        const unitInfo = DICT[L].grovia.units[safeKey];

        root.querySelectorAll('[data-unit-tab]').forEach(btn => {
            const active = btn.getAttribute('data-unit-tab') === safeKey;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        root.querySelectorAll('[data-unit]').forEach(layer => {
            layer.classList.toggle('is-active', layer.getAttribute('data-unit') === safeKey);
        });

        const reasonEl = root.querySelector('[data-okvd-reason-text]');
        const pillEl = root.querySelector('[data-okvd-reason-pill]');
        if (reasonEl) reasonEl.textContent = unitInfo.reason;
        if (pillEl) pillEl.textContent = unitInfo.pill;
        root.setAttribute('data-active-unit', safeKey);
    }

    /**
     * GROVIA sahnesinin sekme etkileşimlerini ve otomatik tanıtım döngüsünü başlatır.
     * @param {string} stageId - Sahne kimliği
     * @param {string} lang - Dil kodu
     */
    function initGroviaStage(stageId, lang) {
        if (typeof document === 'undefined') return;
        const sid = String(stageId || 'groviaInteractiveStage');
        const root = document.getElementById(sid + '_root') || document.querySelector(`[data-stage-id="${sid}"]`);
        if (!root) return;

        const L = normLang(lang || root.getAttribute('data-lang'));
        const g = DICT[L].grovia;

        if (_stageTimers.has(sid)) {
            clearInterval(_stageTimers.get(sid));
            _stageTimers.delete(sid);
        }

        const autoBtn = root.querySelector(`[data-okvd-auto="${sid}"]`);
        let playing = true;

        function stopAuto() {
            playing = false;
            if (_stageTimers.has(sid)) {
                clearInterval(_stageTimers.get(sid));
                _stageTimers.delete(sid);
            }
            if (autoBtn) {
                autoBtn.classList.remove('is-playing');
                autoBtn.setAttribute('aria-pressed', 'false');
                autoBtn.textContent = g.autoPlay;
            }
        }

        function startAuto() {
            stopAuto();
            playing = true;
            if (autoBtn) {
                autoBtn.classList.add('is-playing');
                autoBtn.setAttribute('aria-pressed', 'true');
                autoBtn.textContent = g.pausePlay;
            }
            const timer = setInterval(() => {
                if (!document.body.contains(root)) {
                    clearInterval(timer);
                    _stageTimers.delete(sid);
                    return;
                }
                const cur = root.getAttribute('data-active-unit') || 'vent';
                const nextIdx = (UNIT_KEYS.indexOf(cur) + 1) % UNIT_KEYS.length;
                selectGroviaUnit(sid, UNIT_KEYS[nextIdx]);
            }, 3800);
            _stageTimers.set(sid, timer);
        }

        root.querySelectorAll('[data-unit-tab]').forEach(btn => {
            btn.addEventListener('click', () => {
                stopAuto();
                selectGroviaUnit(sid, btn.getAttribute('data-unit-tab'));
            });
        });

        if (autoBtn) {
            autoBtn.addEventListener('click', () => {
                if (playing) stopAuto();
                else startAuto();
            });
        }

        selectGroviaUnit(sid, root.getAttribute('data-active-unit') || 'vent');
        startAuto();
    }

    /**
     * Doğrudan bir container ID'sine GROVIA sahnesini yerleştirip başlatır; HTML string olarak da döndürür.
     * @param {string} containerId - Hedef kap ID'si
     * @param {string} lang - Dil kodu
     * @returns {string} Üretilen HTML
     */
    function renderGroviaInteractiveStage(containerId, lang) {
        const sid = String(containerId || 'groviaInteractiveStage');
        const html = renderGroviaStageHtml(sid, lang);
        if (typeof document !== 'undefined') {
            const el = document.getElementById(sid);
            if (el) {
                el.innerHTML = html;
                initGroviaStage(sid, lang);
            }
        }
        return html;
    }

    /* ─── 4. GROVIA ALT KARTLAR İÇİN HAFİF CANLI MİNİ İKONLAR ─── */
    /**
     * GROVIA 10 birim kartı için küçük, hafif, canlı hareketli mini SVG sinoptik döndürür.
     * @param {string} unitKey - Birim anahtarı
     * @returns {string} Mini SVG sarmalayıcı HTML dizesi
     */
    function renderGroviaUnitMini(unitKey) {
        const u = UNIT_KEYS.includes(unitKey) ? unitKey : 'vent';
        let inner = '';
        switch (u) {
            case 'vent':
                inner = `<path d="M4 22 L14 14 L24 22" fill="none" stroke="#64748b" stroke-width="2"/><line x1="14" y1="14" x2="22" y2="9" stroke="#4ade80" stroke-width="2.5" class="okvd-vent-r"/>`;
                break;
            case 'screen':
                inner = `<line x1="3" y1="14" x2="25" y2="14" stroke="#475569" stroke-width="1.5"/><rect x="4" y="11" width="12" height="6" rx="2" fill="#38bdf8" class="okvd-screen-move"/>`;
                break;
            case 'fog':
                inner = `<line x1="4" y1="7" x2="24" y2="7" stroke="#38bdf8" stroke-width="2.5"/><circle cx="10" cy="14" r="1.8" fill="#7dd3fc" class="okvd-mist"/><circle cx="18" cy="14" r="1.8" fill="#7dd3fc" class="okvd-mist-2"/>`;
                break;
            case 'circ':
                inner = `<circle cx="14" cy="14" r="10" fill="none" stroke="#38bdf8" stroke-width="1.8"/><g class="okvd-spin-fast"><rect x="6" y="12.5" width="16" height="3" rx="1.5" fill="#4ade80"/><rect x="12.5" y="6" width="3" height="16" rx="1.5" fill="#38bdf8"/></g>`;
                break;
            case 'cpad':
                inner = `<rect x="19" y="5" width="5" height="18" rx="1.5" fill="#0284c7"/><path d="M18 14 L5 14" stroke="#38bdf8" stroke-width="2.2" class="okvd-flow"/>`;
                break;
            case 'co2':
                inner = `<rect x="7" y="6" width="14" height="16" rx="4" fill="#111b2e" stroke="#4ade80" stroke-width="1.6"/><text x="14" y="17" text-anchor="middle" fill="#4ade80" font-size="7" font-weight="800">CO2</text>`;
                break;
            case 'boiler':
                inner = `<path d="M14 23 C8 23 8 13 14 6 C20 13 20 23 14 23 Z" fill="#f59e0b" class="okvd-flicker"/><path d="M14 23 C11 23 11 17 14 12 C17 17 17 23 14 23 Z" fill="#fde047"/>`;
                break;
            case 'heating':
                inner = `<line x1="3" y1="21" x2="25" y2="21" stroke="#ef4444" stroke-width="3" class="okvd-flow"/><path d="M9 17 Q11 11 9 6 M19 17 Q21 11 19 6" fill="none" stroke="#fb923c" stroke-width="2" class="okvd-rise"/>`;
                break;
            case 'irrigation':
                inner = `<rect x="5" y="6" width="18" height="16" rx="3" fill="none" stroke="#4ade80" stroke-width="1.6"/><g class="okvd-spin"><ellipse cx="14" cy="14" rx="6" ry="2" fill="#38bdf8"/><ellipse cx="14" cy="14" rx="2" ry="6" fill="#4ade80"/></g>`;
                break;
            case 'dli':
                inner = `<rect x="5" y="5" width="18" height="4" rx="1.5" fill="#c084fc"/><polygon points="7,9 21,9 25,24 3,24" fill="#e879f9" opacity="0.35" class="okvd-led-pulse"/>`;
                break;
        }
        return `<span class="okvd-unit-mini" aria-hidden="true"><svg viewBox="0 0 28 28">${inner}</svg></span>`;
    }

    /* ─── 5. REHBER SAYFALARI OTOMATİK GÖMME MOTORU ─── */
    /**
     * Sayfadaki `[data-capacity-matrix]`, `[data-demo-anim]`, `[data-grovia-stage]`
     * ve `[data-grovia-unit-mini]` kaplarını otomatik olarak canlı sinoptiklerle doldurur.
     * @param {string} [lang] - Hedef dil kodu (boşsa HTML lang özniteliğinden okunur)
     */
    function hydrateEmbeds(lang) {
        if (typeof document === 'undefined') return;
        const L = normLang(lang);
        const plcData = global.SITE && global.SITE.plcCapacity ? global.SITE.plcCapacity[L] : null;

        document.querySelectorAll('[data-capacity-matrix]').forEach(el => {
            el.innerHTML = renderCapacityMatrix(L, plcData);
        });

        document.querySelectorAll('[data-demo-anim]').forEach(el => {
            const key = el.getAttribute('data-demo-anim');
            el.innerHTML = renderOptionAnim(key, L);
        });

        document.querySelectorAll('[data-grovia-stage]').forEach((el, idx) => {
            const sid = el.id || el.getAttribute('data-grovia-stage') || ('okvdGroviaStage_' + idx);
            el.innerHTML = renderGroviaStageHtml(sid, L);
            initGroviaStage(sid, L);
        });

        document.querySelectorAll('[data-grovia-unit-mini]').forEach(el => {
            el.innerHTML = renderGroviaUnitMini(el.getAttribute('data-grovia-unit-mini'));
        });
    }

    global.OKVisualDemos = {
        ANIM_KEYS,
        UNIT_KEYS,
        renderCapacityMatrix,
        renderOptionAnim,
        renderGroviaStageHtml,
        initGroviaStage,
        selectGroviaUnit,
        renderGroviaInteractiveStage,
        renderGroviaUnitMini,
        hydrateEmbeds
    };
})(typeof window !== 'undefined' ? window : globalThis);
