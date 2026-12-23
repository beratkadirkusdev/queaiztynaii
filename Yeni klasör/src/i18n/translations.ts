import type { ArchetypeId } from '../config/archetypes';

export type Language = 'tr' | 'en';

export interface ArchetypeCopy {
  name: string;
  role: string;
  fullLabel: string;
  shortTag: string;
  styleNote: string;
  philosophy: string;
  heroStatus: string;
  overlayQuote: string;
  toneSummary: string;
  bestFor: string;
  simulatorResponses: {
    code: string;
    design3d: string;
    distraction: string;
  };
  scenarios: {
    deepCode: { label: string; context: string; reply: string };
    tabDrift: { label: string; context: string; reply: string };
    lateBreak: { label: string; context: string; reply: string };
  };
}

export interface TranslationDictionary {
  nav: {
    menu: string;
    close: string;
    earlyAccess: string;
    earlyAccessShort: string;
    home: string;
    features: string;
    characters: string;
    roadmap: string;
    privacy: string;
    terms: string;
    quickModeTitle: string;
    tryOverlay: string;
    drawerNote: string;
  };
  overlay: {
    pillTrigger: string;
    title: string;
    clickThrough: string;
    clickThroughOn: string;
    clickThroughOff: string;
    clickThroughHint: string;
    opacityLabel: string;
    start: string;
    pause: string;
    reset: string;
    dock: string;
    close: string;
    preset25: string;
    preset50: string;
    modeSwitchLabel: string;
  };
  archetypes: Record<ArchetypeId, ArchetypeCopy>;
  home: {
    badge: string;
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaTryOverlay: string;
    podiumHint: string;
    clickToSelect: string;
    activeLabel: string;
    cardOverlayTitle: string;
    cardOverlayBadge: string;
    cardTimerTitle: string;
    cardTimerSub: string;
    cardMonitorTitle: string;
    cardMonitorStatus: string;
    simEyebrow: string;
    simTitle: string;
    simSubtitle: string;
    simControls: {
      appLabel: string;
      windowLabel: string;
      characterLabel: string;
      displayLabel: string;
      apps: { code: string; design3d: string; distraction: string };
      windows: { overlay: string; corner: string; fullscreen: string };
      displays: { single: string; dual: string };
    };
    simDisplay1: string;
    simDisplay2: string;
    simPeripheralNote: string;
    simFullscreenNote: string;
    simClickThroughBadge: string;
    capEyebrow: string;
    capTitle: string;
    capCards: {
      overlayTitle: string;
      overlayDesc: string;
      overlayTag: string;
      monitorTitle: string;
      monitorDesc: string;
      monitorTag: string;
      privacyTitle: string;
      privacyDesc: string;
      privacyTag: string;
      privacyStats: { label: string; value: string }[];
    };
    stepsEyebrow: string;
    stepsTitle: string;
    steps: { num: string; title: string; desc: string }[];
    closingEyebrow: string;
    closingTitle: string;
    closingDesc: string;
    closingBtn: string;
    closingSecondary: string;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sec1: {
      tag: string;
      title: string;
      desc: string;
      bullets: string[];
      sandboxTitle: string;
      toggleLabel: string;
      opacityLabel: string;
      underTargetBtn: string;
      clicksLabel: string;
      blockedHint: string;
      passHint: string;
    };
    sec2: {
      tag: string;
      title: string;
      desc: string;
      timelineTitle: string;
      minutesLabel: string;
      reactionLabel: string;
    };
    sec3: {
      tag: string;
      title: string;
      desc: string;
      activeMonitorLabel: string;
      display1: string;
      display2: string;
      handoffNote: string;
      queeHere: string;
      workspaceActive: string;
    };
    sec4: {
      tag: string;
      title: string;
      desc: string;
      localZone: string;
      cloudZone: string;
      localItems: string[];
      blockedItems: string[];
      footprintNote: string;
    };
  };
  characters: {
    eyebrow: string;
    title: string;
    subtitle: string;
    styleLabel: string;
    toneLabel: string;
    cadenceLabel: string;
    bestForLabel: string;
    scenariosTitle: string;
    stageLiveHud: string;
    stageSwitchHint: string;
    tryInOverlay: string;
    joinWaitlist: string;
  };
  roadmap: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phases: {
      code: string;
      status: string;
      title: string;
      desc: string;
      items: string[];
      active?: boolean;
    }[];
    faqEyebrow: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  earlyAccess: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    profileLabel: string;
    profiles: {
      engineering: string;
      design3d: string;
      research: string;
      writing: string;
    };
    osLabel: string;
    characterLabel: string;
    submitBtn: string;
    submitting: string;
    privacyNote: string;
    invalidEmail: string;
    duplicateTitle: string;
    duplicateDesc: string;
    successTitle: string;
    successDesc: string;
    errorTitle: string;
    sideTitle: string;
    sidePoints: string[];
    studioNote: string;
  };
  legal: {
    tocTitle: string;
    updatedLabel: string;
    updatedDate: string;
    controllerLabel: string;
    privacyTitle: string;
    privacySubtitle: string;
    privacySections: { id: string; title: string; body: string[] }[];
    termsTitle: string;
    termsSubtitle: string;
    termsSections: { id: string; title: string; body: string[] }[];
  };
  notFound: {
    code: string;
    title: string;
    desc: string;
    backHome: string;
    tryOverlay: string;
  };
  footer: {
    tagline: string;
    pagesTitle: string;
    legalTitle: string;
    statusTitle: string;
    statusBody: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  tr: {
    nav: {
      menu: 'MENU',
      close: 'KAPAT',
      earlyAccess: 'ERKEN ERİŞİM',
      earlyAccessShort: 'ERİŞİM',
      home: 'Ana Sayfa',
      features: 'Özellikler',
      characters: 'Karakterler & Modlar',
      roadmap: 'Yol Haritası & SSS',
      privacy: 'Gizlilik Politikası',
      terms: 'Kullanım Koşulları',
      quickModeTitle: 'Aktif Quee Karakteri',
      tryOverlay: 'Alt + Q Canlı Pencereyi Aç',
      drawerNote: 'Quee, Quezityn tarafından yerel öncelikli ve gizlilik odaklı masaüstü odak asistanı olarak geliştirilmektedir.',
    },
    overlay: {
      pillTrigger: 'Alt + Q • Quee',
      title: 'Quee • Canlı Odak Katmanı',
      clickThrough: 'Click-Through',
      clickThroughOn: 'Geçirgenlik AÇIK',
      clickThroughOff: 'Geçirgenlik KAPALI',
      clickThroughHint: 'Arkadaki sayfa öğelerine doğrudan tıklayabilirsin. Kontrol için bu üst çubuğu kullan.',
      opacityLabel: 'Cam Opaklığı',
      start: 'Başlat',
      pause: 'Duraklat',
      reset: 'Sıfırla',
      dock: 'Konum',
      close: 'Kapat',
      preset25: '25 dk',
      preset50: '50 dk',
      modeSwitchLabel: 'Karakter & Ton',
    },
    archetypes: {
      mio: {
        name: 'Mio',
        role: 'Sakin & Cozy',
        fullLabel: 'Mio — Sakin & Cozy',
        shortTag: 'Lo-Fi Cozy Eşlikçi • Uzun Siyah Saç & Kedi Kazak',
        styleNote: 'Omuz düşen kedi baskılı koyu kazak, iki ince beyaz saç tokası ve acele ettirmeyen yumuşak bakış.',
        philosophy: 'Seni sıkıştırmadan, kendi temponu koruyarak çalışma masanda sıcak ve sakin bir odak alanı kuran lo-fi çalışma arkadaşın.',
        heroStatus: 'Akış ritmi dengeli • 24 dk kesintisiz odak',
        overlayQuote: 'Harika gidiyorsun. Bu blok bitince kısa bir nefes ve kahve molası verelim.',
        toneSummary: 'Yumuşak, yargılamayan ve samimi hatırlatmalarla çalışma ritmini bozmadan seni akışta tutar.',
        bestFor: 'Uzun derin çalışma blokları, kodlama geceleri, tasarım, yazı ve sakin üretim seansları.',
        simulatorResponses: {
          code: 'Derin kodlama akışındasın. Bildirimleri sessize aldım, ben sakin bir köşede sayacını tutuyorum.',
          design3d: 'Detaylara odaklandın; cam opaklığını yumuşattım, çalışma alanın tamamen sana açık.',
          distraction: 'Küçük bir sekme molası oldu sanırım. Hazırsan ana görevine yumuşakça dönelim mi?',
        },
        scenarios: {
          deepCode: {
            label: 'Derin Kodlama',
            context: 'VS Code • 42 dakikadır kesintisiz aktif',
            reply: 'Ritim çok temiz ilerliyor. Gözlerini yormadan 8 dakika sonra kısa bir esneme molası hatırlatacağım.',
          },
          tabDrift: {
            label: 'Sekme Dağınıklığı',
            context: 'Tarayıcı • Sosyal akış 4 dk 15 sn açık',
            reply: 'Kısa bir mola verdiysen sorun değil; ama bekleyen bloğuna dönmek için tam tatlı bir an.',
          },
          lateBreak: {
            label: 'Mola Hatırlatması',
            context: 'İkinci Monitör • 90 dk doldu',
            reply: 'Bir buçuk saattir harika odaklandın. 5 dakika su içip uzak bir noktaya bakman zihnini tazeler.',
          },
        },
      },
      sera: {
        name: 'Sera',
        role: 'Net & Disiplinli',
        fullLabel: 'Sera — Net & Disiplinli',
        shortTag: 'Stüdyo Koçu • Modern Ceket & Odaklı Duruş',
        styleNote: 'Modern stüdyo ceketi, keskin hatlı düzenli saç kesimi ve hedefe kilitli özgüvenli bakış.',
        philosophy: 'Teslim tarihlerini ve yüksek disiplin günlerini koruyan; dikkat dağıldığında dolambaçsız ve net biçimde masaya döndüren çalışma koçu.',
        heroStatus: 'Hedef kilitli • Yüksek disiplin bloğu',
        overlayQuote: 'Görev dışı sekme açıldı. Kapat ve aktif çalışma bloğuna hemen dön.',
        toneSummary: 'Kısa, özgüvenli, doğrudan ve ertelemeye izin vermeyen net bir koçluk üslubu kullanır.',
        bestFor: 'Teslim tarihi yakın geliştirme sprintleri, sınav hazırlığı ve yüksek verim gerektiren günler.',
        simulatorResponses: {
          code: 'Derleme ve düzenleme temposu çok sağlam. Sprint bloğu kilitli — ritmi bozma.',
          design3d: 'Çizim ve sahne akışı aktif. Dikkat dağıtıcı sekmeleri geride tuttum, devam et.',
          distraction: '90 saniyedir görev dışı sekmedesin. Hedefin yarım kalmasın — şimdi ana pencereye dön.',
        },
        scenarios: {
          deepCode: {
            label: 'Derin Kodlama',
            context: 'IDE • 42 dk aktif sprint',
            reply: 'Tempo tam istediğimiz seviyede. Kalan 18 dakikada yalnızca mevcut modülü bitirmeye odaklan.',
          },
          tabDrift: {
            label: 'Sekme Dağınıklığı',
            context: 'Tarayıcı • Video akışı 1 dk 40 sn açık',
            reply: 'Sapma yakalandı. Bu sekme şu anki hedefinle ilgili değil — kapatıp ana görevine dön.',
          },
          lateBreak: {
            label: 'Mola Hatırlatması',
            context: 'Ana Ekran • Blok tamamlandı',
            reply: '50 dakikalık sprint başarıyla bitti. 5 dakika kalkıp dinlen, sonra ikinci bloğa geçiyoruz.',
          },
        },
      },
      ren: {
        name: 'Ren',
        role: 'Minimal Sessiz',
        fullLabel: 'Ren — Minimal Sessiz',
        shortTag: 'Sessiz Eşlikçi • Kulaklık & Minimal Stil',
        styleNote: 'Koyu minimalist ceket, boynunda mat kulaklık ve sakin, karizmatik dingin bakış.',
        philosophy: 'Kelime kalabalığı ve gereksiz bildirimler olmadan, kütüphanede yanında sessizce çalışan bir arkadaş hissiyle odağını koruyan eşlikçi.',
        heroStatus: 'Sessiz eşlik açık • Sıfır gürültü',
        overlayQuote: 'Sessiz modda yanındayım. Yalnızca önündeki işe odaklan.',
        toneSummary: 'Az söz, sıfır görsel gürültü ve dingin bir mevcudiyetle zihni yormadan eşlik eder.',
        bestFor: 'Derin okuma, akademik araştırma, minimal çalışma masaları ve bildirim yorgunluğu yaşayanlar.',
        simulatorResponses: {
          code: 'Akış sürüyor. Sessizce kenarda eşlik ediyorum.',
          design3d: 'Opaklık %35’e indirildi. Tüm ekran ve sessizlik senin.',
          distraction: 'Hazır olduğunda ana çalışma pencerene dönebilirsin.',
        },
        scenarios: {
          deepCode: {
            label: 'Derin Kodlama',
            context: 'Editör • Sessiz eşlik aktif',
            reply: 'Sessizlik korunuyor. Sayaç arka planda seni bölmeden ilerliyor.',
          },
          tabDrift: {
            label: 'Sekme Dağınıklığı',
            context: 'Tarayıcı • 6 dk görev dışı',
            reply: 'Küçük bir hatırlatma: ana çalışma penceren hala açık bekliyor.',
          },
          lateBreak: {
            label: 'Mola Hatırlatması',
            context: '2. Monitör • Akşam seansı',
            reply: 'Kısa bir nefes al. Omuzlarını gevşet ve sakin tempoyla devam et.',
          },
        },
      },
    },
    home: {
      badge: 'by Quezityn • Kapalı Erken Erişim',
      headlineLine1: 'Masaüstünde yaşayan',
      headlineLine2: 'sakin odak arkadaşın.',
      subtitle:
        'Quee; şeffaf cam overlay penceresi, kişiselleştirilebilir anime odak karakterleri, çoklu monitör farkındalığı ve yerel öncelikli gizliliğiyle dikkatini zorlamadan koruyan yeni nesil masaüstü odak asistanıdır.',
      ctaPrimary: 'Erken Erişime Katıl',
      ctaTryOverlay: 'Alt + Q ile Canlı Dene',
      podiumHint: 'Kavis üzerindeki diğer Quee karakterlerine tıklayarak modu anında değiştir',
      clickToSelect: 'Sahneye getir',
      activeLabel: 'Aktif Mod',
      cardOverlayTitle: 'Şeffaf Odak Overlay',
      cardOverlayBadge: 'Click-Through',
      cardTimerTitle: 'Akış Bloğu',
      cardTimerSub: 'Opaklık %42 • Yerel İşlem',
      cardMonitorTitle: 'Display 2 • Eşlikçi',
      cardMonitorStatus: 'Çevre görüşünde sessiz eşlik',
      simEyebrow: 'CANLI MASAÜSTÜ SİMÜLATÖRÜ',
      simTitle: 'Çalışma düzenini seç, Quee’nin anlık tepkisini test et.',
      simSubtitle:
        'Aktif uygulamanı, pencere şeffaflık biçimini, karakter tonunu ve monitör sayısını değiştirerek Quee’nin masaüstünde nasıl konumlandığını doğrudan gör.',
      simControls: {
        appLabel: 'Aktif Uygulama',
        windowLabel: 'Pencere Modu',
        characterLabel: 'Karakter & Ton',
        displayLabel: 'Ekran Düzeni',
        apps: {
          code: 'Kod Editörü',
          design3d: 'Tasarım & Sahne',
          distraction: 'Tarayıcı / Dikkat Dağınıklığı',
        },
        windows: {
          overlay: 'Şeffaf Overlay',
          corner: 'Köşe Sabit',
          fullscreen: 'Tam Ekran Odak',
        },
        displays: {
          single: 'Tek Ekran',
          dual: 'Çift Ekran',
        },
      },
      simDisplay1: 'Ana Ekran (Display 1)',
      simDisplay2: 'İkincil Ekran (Display 2)',
      simPeripheralNote: 'Ana ekran çalışma alanın tamamen açık; Quee ikincil monitörde sessizce eşlik ediyor.',
      simFullscreenNote: 'Tam Ekran Odak aktif — tüm görsel gürültü perdeleniyor.',
      simClickThroughBadge: 'Tıklama Geçirgen',
      capEyebrow: 'ÜRÜN MİMARİSİ',
      capTitle: 'Gösterişli karanlık kutular değil; çalışma akışına saygılı bir masaüstü enstrümanı.',
      capCards: {
        overlayTitle: 'Tıklamayı geçiren şeffaf cam katman',
        overlayDesc:
          'Quee aktif pencereni kapatmaz. Click-Through motoru sayesinde şeffaf overlay üstündeyken bile arkadaki kod satırına, tuvale veya düğmeye kesintisiz tıklamaya devam edersin.',
        overlayTag: 'ALT + Q • ANLIK ÇAĞIRMA',
        monitorTitle: 'Çoklu monitörde doğru ekrana çekilen eşlikçi',
        monitorDesc:
          'Çift veya üçlü monitör kurulumlarında aktif çalışma alanını algılar; istersen şeffaf katmanda yanında kalır, istersen otomatik olarak ikincil ekranın sakin köşesine geçer.',
        monitorTag: 'ÇOKLU MONİTÖR FARKINDALIĞI',
        privacyTitle: 'Düşük kaynak tüketimi ve yerel öncelikli gizlilik',
        privacyDesc:
          'Quezityn tasarım felsefesi gereği ekran görüntülerin kaydedilmez ve ham çalışma verilerin buluta akıtılmaz. Hafif yerel çalışma motoru arka planda sistemini yormaz.',
        privacyTag: 'YEREL ÖNCELİKLİ MİMARİ',
        privacyStats: [
          { label: 'Ekran Kaydı', value: 'Sıfır (Yok)' },
          { label: 'Hedef Boşta CPU', value: '< %1.5' },
          { label: 'Veri İşleme', value: 'Yerel Öncelikli' },
        ],
      },
      stepsEyebrow: 'ÜÇ ADIMDA BAŞLANGIÇ',
      stepsTitle: 'Kur, karakterini seç, Alt + Q ile akışta kal.',
      steps: [
        {
          num: '01',
          title: 'Tek kısayolla çağır veya gizle',
          desc: 'Hangi uygulamada olursan ol Alt + Q kısayoluyla Quee şeffaf odak penceresini anında ekrana getir ya da görünmez yap.',
        },
        {
          num: '02',
          title: 'Karakterini ve konuşma tonunu seç',
          desc: 'Mio’nun sakin cozy eşliği, Sera’nın net disiplini veya Ren’in minimal sessizliği arasında günün enerjisine göre geçiş yap.',
        },
        {
          num: '03',
          title: 'Kendi kurallarınla akışı koru',
          desc: 'Opaklığı ayarla, Click-Through’u aç, ikincil ekran davranışını belirle ve dikkat dağınıklığı yerine üretim ritmine odaklan.',
        },
      ],
      closingEyebrow: 'QUEE — BY QUEZITYN',
      closingTitle: 'İlk erken erişim grubunda yerini ayır.',
      closingDesc:
        'Quee şu anda Quezityn tarafından kapalı erken erişim aşamasında titizlikle geliştiriliyor. İlk masaüstü sürümlerini deneyenler arasına katıl.',
      closingBtn: 'Erken Erişim Listesine Katıl',
      closingSecondary: 'Özellikleri İncele',
    },
    features: {
      eyebrow: 'ÖZELLİKLER VE MİMARİ',
      title: 'Her katmanı çalışma akışını bölmemek için tasarlandı.',
      subtitle:
        'Aşağıdaki dört çekirdek mimari bloğunu sadece okumakla kalma; her birinin yanındaki canlı cam katman diyagramıyla doğrudan test et.',
      sec1: {
        tag: '01 • ŞEFFAF OVERLAY MOTORU',
        title: 'Uyarlanabilir Şeffaf Cam & Click-Through Katmanı',
        desc: 'Quee’nin en belirgin farkı ekran alanını işgal etmemesi. Yeniden boyutlandırılabilir şeffaf pencere modunda opaklığı anlık düşürebilir ve Click-Through anahtarıyla imleç tıklamalarını doğrudan altındaki uygulamaya geçirebilirsin.',
        bullets: [
          'Alt + Q ile milisaniyeler içinde görünür/gizli geçişi',
          'Yüzde 25 ile 95 arasında sarsıntısız canlı opaklık kontrolü',
          'Tıklama geçirgenliği açıkken bile üst kontrol şeridinden anlık erişim',
        ],
        sandboxTitle: 'Etkileşimli Click-Through Katman Testi',
        toggleLabel: 'Click-Through Modu',
        opacityLabel: 'Katman Opaklığı',
        underTargetBtn: 'Arkadaki Düğmeye Tıkla',
        clicksLabel: 'Başarılı Arka Tıklama',
        blockedHint: 'Geçirgenlik kapalı: Üstteki cam katman tıklamayı yakalıyor.',
        passHint: 'Geçirgenlik açık: Tıklamaların şeffaf camı aşıp arkadaki düğmeye ulaşıyor!',
      },
      sec2: {
        tag: '02 • KARAKTER & TON SİSTEMİ',
        title: 'Günün temposuna göre değişen kişilik ve müdahale eşiği',
        desc: 'Her çalışma günü aynı değildir. Bazen Mio’nun yumuşak koçluğuna, bazen Sera’nın net disiplinine, bazen de Ren’in tamamen sessiz eşliğine ihtiyaç duyarsın.',
        timelineTitle: 'Dikkat Dağınıklığı Zaman Çizelgesi Tepkisi',
        minutesLabel: 'Görev Dışı Süre',
        reactionLabel: 'Quee’nin Anlık Müdahalesi',
      },
      sec3: {
        tag: '03 • ÇOKLU MONİTÖR EŞLİKÇİ MİMARİSİ',
        title: 'Çift ve çoklu ekranlarda akıllı çevre görüşü devri',
        desc: 'Aktif imleç odağın hangi monitördeyse Quee orayı ferah bırakır; dilersen şeffaf modda yanında kalır, dilersen ikincil monitörde sessiz bir akış göstergesine dönüşür.',
        activeMonitorLabel: 'Aktif Çalışma Monitörünü Değiştir',
        display1: 'Display 1 • Ana Çalışma Alanı',
        display2: 'Display 2 • Yardımcı Monitör',
        handoffNote: 'Ana odağını değiştirdiğinde Quee diğer ekrana pürüzsüzce geçer.',
        queeHere: 'Quee Eşlikçi Aktif',
        workspaceActive: 'Tam Çalışma Alanı Açık',
      },
      sec4: {
        tag: '04 • DÜŞÜK KAYNAK & YEREL GİZLİLİK',
        title: 'Sistemini yormayan, ekranını izlemeyen yerel mimari',
        desc: 'Quezityn yaklaşımında gizlilik sonradan eklenen bir ayar değil, çekirdek tasarım kuralıdır. Quee yalnızca aktif pencere odağı sinyallerini cihazında yerel olarak değerlendirir.',
        localZone: 'Cihazında Yerel Olarak Kalır',
        cloudZone: 'Kesinlikle Kaydedilmez / Gönderilmez',
        localItems: [
          'Aktif pencere bağlamı yalnızca bellekte yerel işlenir',
          'Zamanlayıcı ve çalışma ritmi tercihleri yerel cihazında saklanır',
          'Hafif GPU birleştirme ile düşük CPU/RAM ayak izi',
        ],
        blockedItems: [
          'Ekran görüntüsü veya video kaydı alınmaz',
          'Tuş vuruşu (keylogger) veya pano içeriği okunmaz',
          'Ham çalışma içeriği üçüncü parti sunuculara aktarılmaz',
        ],
        footprintNote: 'Not: Erken erişim masaüstü derlemelerinde hedef boşta işlemci yükü %1.5’in altında tutulmaktadır.',
      },
    },
    characters: {
      eyebrow: 'KARAKTERLER VE MODLAR',
      title: 'Aynı dingin stüdyo dünyası. Üç farklı odak ruhu.',
      subtitle:
        'Modern lo-fi anime çizgisiyle hazırlanan Mio, Sera ve Ren kadrosunu incele; her karakterin tarzını, müdahale yoğunluğunu ve masaüstü tepkilerini canlı karşılaştır.',
      styleLabel: 'Tarz & Görünüm',
      toneLabel: 'Konuşma Üslubu',
      cadenceLabel: 'Müdahale Sıklığı',
      bestForLabel: 'En İyi Kullanım',
      scenariosTitle: 'Örnek Masaüstü Tepkileri',
      stageLiveHud: 'Canlı Karakter Tepkisi',
      stageSwitchHint: 'Seçili karakter tüm stüdyo atmosferini ve Alt + Q penceresini senkronize eder.',
      tryInOverlay: 'Bu Karakteri Alt + Q ile Dene',
      joinWaitlist: 'Erken Erişime Katıl',
    },
    roadmap: {
      eyebrow: 'GELİŞTİRME YOL HARİTASI',
      title: 'Şeffaf ilerleyiş. Gerçekçi fazlar.',
      subtitle:
        'Quee erken erişim yolculuğunda abartılı vaatler yerine net mühendislik fazlarıyla ilerliyor. Quezityn ekibinin aktif geliştirme planı:',
      phases: [
        {
          code: 'FAZ 01',
          status: 'Aktif • Kapalı Erken Erişim',
          title: 'Çekirdek Şeffaf Overlay & 3 Karakter Kadrosu',
          desc: 'Alt + Q kısayolu, Click-Through cam motoru, canlı opaklık ayarı ve Mio / Sera / Ren anime odak eşlikçileri.',
          items: [
            'Windows yerel masaüstü overlay çekirdeği',
            'Click-Through & yeniden boyutlandırılabilir cam pencere',
            'Mio, Sera ve Ren karakterleri + Türkçe ve İngilizce ton motoru',
          ],
          active: true,
        },
        {
          code: 'FAZ 02',
          status: 'Sırada',
          title: 'Çoklu Monitör Eşlikçi Devri & Bağlamsal Akış',
          desc: 'Çoklu ekranlarda otomatik konum geçişi, uygulama kategorisine göre esnek müdahale profilleri ve derin çalışma oturum özetleri.',
          items: [
            'Aktif monitör takibi ve ikincil ekran eşliği',
            'Kod, tasarım ve tarayıcı için kural bazlı yerel kurallar',
            'Tam ekran odak perdesi ve sessiz takvim bloğu senkronu',
          ],
        },
        {
          code: 'FAZ 03',
          status: 'Planlandı',
          title: 'macOS & Linux Sürümleri + Kişisel Ritim Kalibrasyonu',
          desc: 'Çapraz platform yerel destek ve tamamen cihaz içinde öğrenen kişisel mola/akış zamanlaması.',
          items: [
            'macOS Apple Silicon ve Linux Wayland/X11 destekli derlemeler',
            'Yumuşak mikro ses efektleri ve lo-fi ifade geçiş paketleri',
            'Cihaz içi yerel çalışma ritmi kalibrasyonu',
          ],
        },
        {
          code: 'FAZ 04',
          status: 'Vizyon',
          title: 'Yerel Eklenti Köprüsü & Yeni Karakter Kıyafet Paketleri',
          desc: 'Geliştirici araçlarıyla yerel entegrasyonlar ve mevsimsel karakter stil paketleri.',
          items: [
            'IDE ve tasarım araçları için hafif yerel durum köprüsü',
            'Yeni lo-fi anime kıyafet ve ifade varyasyonları',
            'Açık kısayol ve otomasyon kancaları',
          ],
        },
      ],
      faqEyebrow: 'SIKÇA SORULAN SORULAR',
      faqTitle: 'Performans, gizlilik ve erken erişim hakkında net yanıtlar.',
      faqs: [
        {
          q: 'Quee ekran görüntümü alıyor veya ekranımı buluta mı gönderiyor?',
          a: 'Hayır. Quee yerel öncelikli gizlilik ilkesiyle Quezityn tarafından tasarlanmıştır. Ekran görüntüsü kaydetmez, video akışı tutmaz ve ham pencere içeriğini üçüncü parti sunuculara aktarmaz.',
        },
        {
          q: 'Click-Through (tıklama geçirgenliği) gerçekte nasıl çalışıyor?',
          a: 'Click-Through etkinleştirildiğinde Quee penceresinin şeffaf gövdesi fare tıklamalarını engellemeden doğrudan altındaki kod editörüne, tasarım programına veya tarayıcıya geçirir. Üstteki ince kontrol şeridi üzerinden dilediğin an pencereyi tekrar yakalayabilir veya Alt + Q ile kapatabilirsin.',
        },
        {
          q: 'Bilgisayarımı yavaşlatır mı? Oyun, tasarım veya derleme sırasında kaynak tüketimi nedir?',
          a: 'Quee ağır web-wrapper yapılar yerine düşük bellek ve düşük işlemci ayak iziyle çalışacak şekilde kurgulanıyor. Boşta ve sakin eşlik modunda hedef CPU kullanımı %1.5’in altında olacak şekilde optimize edilmektedir.',
        },
        {
          q: 'Hangi işletim sistemleri desteklenecek?',
          a: 'Kapalı erken erişim ilk olarak Windows masaüstü sürümüyle başlıyor; ardından Faz 3 takvimi doğrultusunda macOS ve Linux sürümleri kademeli olarak açılacak. Erken erişim formundan kullandığın işletim sistemini seçebilirsin.',
        },
        {
          q: 'Çift veya üç monitör kullanıyorum; Quee diğer ekranlarda çalışıyor mu?',
          a: 'Evet. Çoklu monitör desteği çekirdek mimarinin bir parçasıdır. Quee’yi istersen aktif ekranında düşük opaklıklı şeffaf overlay olarak, istersen ikincil monitöründe sabit eşlikçi olarak kullanabilirsin.',
        },
        {
          q: 'Karakterleri ve konuşma tonunu istediğim zaman değiştirebilir miyim?',
          a: 'Evet. Mio (Sakin & Cozy), Sera (Net & Disiplinli) ve Ren (Minimal Sessiz) arasında tek tıkla geçiş yapabilir; müdahale sıklığını çalışma ritmine göre ayarlayabilirsin.',
        },
        {
          q: 'Quee’yi kim geliştiriyor ve erken erişime nasıl katılabilirim?',
          a: 'Quee, bağımsız ürün ve yazılım stüdyosu Quezityn tarafından geliştirilmektedir. Erken Erişim sayfasından e-posta adresini ve kullanım profilini bırakarak ilk test gruplarına davet sırasına girebilirsin.',
        },
      ],
    },
    earlyAccess: {
      eyebrow: 'ERKEN ERİŞİM • BY QUEZITYN',
      title: 'Quee ilk masaüstü grubunda yerini al.',
      subtitle:
        'Kapalı erken erişim davetlerini kullanım profiline ve işletim sistemine göre kademeli olarak paylaşıyoruz. Spam yok — yalnızca sürüm davetin hazır olduğunda haber veriyoruz.',
      emailLabel: 'E-posta Adresin',
      emailPlaceholder: 'ad.soyad@alanadi.com',
      profileLabel: 'Ağırlıklı Çalışma Profilin',
      profiles: {
        engineering: 'Yazılım & Mühendislik',
        design3d: 'Tasarım, İllüstrasyon & Video',
        research: 'Araştırma & Akademi',
        writing: 'Derin Yazı & Ürün Yönetimi',
      },
      osLabel: 'İşletim Sistemi Tercihin',
      characterLabel: 'İlk Denemek İstediğin Quee Karakteri',
      submitBtn: 'Erken Erişim Sırasına Katıl',
      submitting: 'Kaydediliyor...',
      privacyNote: 'E-posta adresin yalnızca Quezityn tarafından Quee erken erişim daveti amacıyla saklanır ve üçüncü taraflarla paylaşılmaz.',
      invalidEmail: 'Lütfen geçerli bir e-posta adresi gir.',
      duplicateTitle: 'Bu e-posta zaten kayıtlı',
      duplicateDesc: 'Erken erişim listesinde yerin zaten ayrılmış durumda. Sıran geldiğinde Quezityn’den davet e-postanı alacaksın.',
      successTitle: 'Erken erişim sırasına alındın!',
      successDesc: 'Teşekkürler. Seçtiğin işletim sistemi ve profil grubuna göre ilk davetler açıldığında Quezityn üzerinden sana ulaşacağız.',
      errorTitle: 'Kayıt gönderilemedi',
      sideTitle: 'Erken erişimde seni ne bekliyor?',
      sidePoints: [
        'Alt + Q şeffaf cam overlay ve Click-Through motoruna ilk erişim',
        'Mio, Sera ve Ren anime odak karakterlerinin tamamı',
        'Quezityn ürün ekibiyle doğrudan geri bildirim kanalı',
        'Çift monitör ve yerel gizlilik ayarlarını birlikte şekillendirme imkanı',
      ],
      studioNote: 'Geliştirici & Veri Sorumlusu: Quezityn',
    },
    legal: {
      tocTitle: 'İçindekiler',
      updatedLabel: 'Son Güncelleme',
      updatedDate: 'Aralık 2026',
      controllerLabel: 'Veri Sorumlusu / Geliştirici: Quezityn',
      privacyTitle: 'Gizlilik Politikası',
      privacySubtitle:
        'Quee — by Quezityn web sitesi ve erken erişim süreci kapsamında kişisel verilerinin KVKK ve GDPR ilkeleri doğrultusunda nasıl korunduğunu şeffaf biçimde açıklar.',
      privacySections: [
        {
          id: 'controller',
          title: '1. Veri Sorumlusu ve Kapsam',
          body: [
            'Bu Gizlilik Politikası, Quezityn tarafından geliştirilen Quee (“Quee — by Quezityn”) web sitesi ve erken erişim bekleme listesi hizmetleri kapsamında toplanan verilerin işlenmesine ilişkin esasları düzenler.',
            '6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) ve Avrupa Birliği Genel Veri Koruma Tüzüğü (“GDPR”) kapsamında veri sorumlusu Quezityn’dir. Tüm gizlilik talepleriniz için privacy@quezityn.com adresinden doğrudan iletişime geçebilirsiniz.',
          ],
        },
        {
          id: 'collected',
          title: '2. Toplanan Veriler ve İşleme Amaçları',
          body: [
            'Web sitemizi gezerken kimliğinizi doğrudan belirleyen veriler otomatik olarak toplanmaz. Yalnızca Erken Erişim formunu gönüllü olarak doldurduğunuzda paylaştığınız e-posta adresi, çalışma profili seçimi, işletim sistemi tercihi ve ilk karakter tercihi işlenir.',
            'Bu veriler yalnızca kapalı erken erişim davetlerinin planlanması, işletim sistemine uygun test gruplarının oluşturulması ve ürün erişim duyurusunun tarafınıza iletilmesi amaçlarıyla sınırlı olarak kullanılır; reklam ağlarına veya veri aracılarına satılmaz.',
          ],
        },
        {
          id: 'local-first',
          title: '3. Masaüstü Uygulaması Yerel Öncelikli Gizlilik İlkesi',
          body: [
            'Quee masaüstü yazılımı yerel öncelikli (local-first) gizlilik mimarisi üzerine kurgulanmaktadır. Uygulama, çalışma ekranınızın görüntüsünü veya video kaydını almaz, tuş vuruşlarını (keystroke) kaydetmez ve ham çalışma içeriğinizi harici sunuculara aktarmaz.',
            'Odak zamanlayıcısı ayarları, şeffaf overlay opaklığı ve karakter tercihleri cihazınızda yerel olarak saklanır.',
          ],
        },
        {
          id: 'storage',
          title: '4. Yerel Depolama (localStorage) ve Çerezler',
          body: [
            'Bu web sitesinde reklam, davranışsal izleme veya üçüncü parti pazarlama çerezleri kullanılmaz. Yalnızca seçtiğiniz dil tercihi (TR/EN) ve erken erişim formunda mükerrer kayıt oluşmasını önleyen temel teknik kayıt bilgisi tarayıcınızın localStorage alanında tutulur.',
          ],
        },
        {
          id: 'rights',
          title: '5. KVKK ve GDPR Kapsamındaki Haklarınız',
          body: [
            'KVKK’nın 11. maddesi ve GDPR’ın 15–22. maddeleri uyarınca; verilerinizin işlenip işlenmediğini öğrenme, düzeltme talep etme, silinmesini/yok edilmesini isteme, işlemeye itiraz etme ve açık rızanızı dilediğiniz an geri çekme hakkına sahipsiniz.',
            'Taleplerinizi privacy@quezityn.com adresine ilettiğinizde Quezityn tarafından yasal süreler içinde yanıtlanır ve verileriniz talebiniz üzerine kalıcı olarak silinir.',
          ],
        },
      ],
      termsTitle: 'Kullanım Koşulları',
      termsSubtitle:
        'Quee — by Quezityn web sitesi, etkileşimli önizleme bileşenleri ve erken erişim bekleme listesi kullanımına ilişkin temel şartlar.',
      termsSections: [
        {
          id: 'acceptance',
          title: '1. Kapsam ve Kabul',
          body: [
            'Bu web sitesine erişerek veya Quee erken erişim bekleme listesine kaydolarak, geliştirici Quezityn tarafından sunulan bu Kullanım Koşullarını kabul etmiş sayılırsınız.',
            'Site üzerinde yer alan canlı simülatör ve Alt + Q tarayıcı önizlemesi, geliştirilmekte olan Quee masaüstü deneyimini tanıtmak amacıyla hazırlanmış etkileşimli gösterimlerdir.',
          ],
        },
        {
          id: 'early-access',
          title: '2. Erken Erişim Niteliği',
          body: [
            'Quee kapalı erken erişim geliştirme aşamasındadır. Bekleme listesine kayıt olmak erken erişim sırasına girmenizi sağlar; ancak belirli bir tarihte kesin erişim veya ticari hizmet garantisi taahhüdü oluşturmaz.',
            'Quezityn, erken erişim sürecinde teknik özelliklerde, desteklenen işletim sistemi takviminde ve karakter modlarında geliştirme amaçlı güncellemeler yapma hakkını saklı tutar.',
          ],
        },
        {
          id: 'ip',
          title: '3. Fikri Mülkiyet Hakları',
          body: [
            'Quee adı, “by Quezityn” markası, Mio / Sera / Ren karakter tasarımları, arayüz bileşenleri, metinler ve yazılım mimarisine ilişkin tüm fikri mülkiyet hakları Quezityn’e aittir.',
            'Quezityn’in yazılı izni olmaksızın marka unsurları ve görsel varlıklar ticari amaçla kopyalanamaz veya yeniden dağıtılamaz.',
          ],
        },
        {
          id: 'liability',
          title: '4. Sorumluluk Sınırı ve Değişiklikler',
          body: [
            'Web sitesi “olduğu gibi” sunulmaktadır. Quezityn, site içeriğinin doğruluğu ve kesintisiz erişimi için özen göstermekle birlikte, teknik kesintilerden doğabilecek dolaylı zararlardan sorumlu tutulamaz.',
            'Bu koşullarda yapılacak güncellemeler bu sayfada yayınlandığı tarihte yürürlüğe girer. Sorularınız için hello@quezityn.com adresinden Quezityn ile iletişime geçebilirsiniz.',
          ],
        },
      ],
    },
    notFound: {
      code: '404',
      title: 'Bu pencere ekran dışına taşmış görünüyor.',
      desc: 'Aradığın sayfa mevcut değil veya taşınmış olabilir. Ana stüdyo sahnesine dönebilir ya da Alt + Q ile Quee’yi buradan test edebilirsin.',
      backHome: 'Ana Sayfaya Dön',
      tryOverlay: 'Alt + Q Önizlemeyi Aç',
    },
    footer: {
      tagline: 'Şeffaf cam overlay, lo-fi anime odak karakterleri ve yerel gizlilikle yeni nesil masaüstü odak asistanı.',
      pagesTitle: 'Keşfet',
      legalTitle: 'Yasal & Gizlilik',
      statusTitle: 'Geliştirme Durumu',
      statusBody: 'Quee şu an Quezityn tarafından kapalı erken erişimde geliştirilmektedir. Doğrudan bağlantıyla önizleme.',
      copyright: 'Quee — by Quezityn. Tüm hakları saklıdır.',
    },
  },
  en: {
    nav: {
      menu: 'MENU',
      close: 'CLOSE',
      earlyAccess: 'EARLY ACCESS',
      earlyAccessShort: 'ACCESS',
      home: 'Home',
      features: 'Features',
      characters: 'Characters & Modes',
      roadmap: 'Roadmap & FAQ',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      quickModeTitle: 'Active Quee Companion',
      tryOverlay: 'Launch Alt + Q Live Window',
      drawerNote: 'Quee is built by Quezityn as a local-first, privacy-focused desktop focus assistant.',
    },
    overlay: {
      pillTrigger: 'Alt + Q • Quee',
      title: 'Quee • Live Focus Layer',
      clickThrough: 'Click-Through',
      clickThroughOn: 'Pass-Through ON',
      clickThroughOff: 'Pass-Through OFF',
      clickThroughHint: 'You can click directly on the page behind this glass. Use this top bar anytime to regain control.',
      opacityLabel: 'Glass Opacity',
      start: 'Start',
      pause: 'Pause',
      reset: 'Reset',
      dock: 'Position',
      close: 'Close',
      preset25: '25m',
      preset50: '50m',
      modeSwitchLabel: 'Character & Tone',
    },
    archetypes: {
      mio: {
        name: 'Mio',
        role: 'Calm & Cozy',
        fullLabel: 'Mio — Calm & Cozy',
        shortTag: 'Lo-Fi Cozy Companion • Black Hair & Cat Sweater',
        styleNote: 'Off-shoulder dark knit cat sweater, twin white hairpins, and an unhurried relaxed gaze.',
        philosophy: 'A warm, gentle lo-fi study companion who protects your momentum without ever nagging or rushing you.',
        heroStatus: 'Steady flow state • 24m unbroken focus',
        overlayQuote: 'You are in a great rhythm. Let us take a brief coffee breath when this block wraps.',
        toneSummary: 'Supportive, warm, and unhurried reminders that keep creative flow intact.',
        bestFor: 'Deep coding blocks, late-night study sessions, design work, and calm creative flow.',
        simulatorResponses: {
          code: 'Deep coding rhythm detected. Keeping notifications quiet while I hold your timer gently.',
          design3d: 'In viewport flow — softened glass opacity so your entire canvas stays wide open.',
          distraction: 'Looks like a quick tab breather. Ready to ease back into your main workspace?',
        },
        scenarios: {
          deepCode: {
            label: 'Deep Coding',
            context: 'VS Code • 42m continuous flow',
            reply: 'Clean momentum. I will remind you to take a quick stretch in 8 minutes once this block wraps.',
          },
          tabDrift: {
            label: 'Tab Drift',
            context: 'Browser • Social feed open 4m 15s',
            reply: 'A short breather is totally fine — whenever you are ready, your main task is waiting here.',
          },
          lateBreak: {
            label: 'Break Cue',
            context: 'Secondary Display • 90m reached',
            reply: 'Ninety minutes of steady focus. Grab water and rest your eyes away from the screen for 5 minutes.',
          },
        },
      },
      sera: {
        name: 'Sera',
        role: 'Sharp & Disciplined',
        fullLabel: 'Sera — Sharp & Disciplined',
        shortTag: 'Studio Coach • Tailored Jacket & Focused Poise',
        styleNote: 'Structured modern studio jacket, clean layered hairstyle, and sharp confident posture.',
        philosophy: 'A zero-excuse focus coach who spots drift immediately and keeps deadlines tightly locked.',
        heroStatus: 'Target locked • High-discipline sprint',
        overlayQuote: 'Off-task tab opened. Close it and return straight to your active block.',
        toneSummary: 'Short, confident, direct coaching built to guard high-stakes execution.',
        bestFor: 'Deadline sprints, intense engineering sessions, exam prep, and strict output days.',
        simulatorResponses: {
          code: 'Build and edit cadence optimal. Sprint block locked — keep pushing.',
          design3d: 'Canvas active. Distractions kept out of sight — stay sharp and keep moving.',
          distraction: 'Ninety seconds off-task. Do not let your sprint slip — switch back to your primary window.',
        },
        scenarios: {
          deepCode: {
            label: 'Deep Coding',
            context: 'IDE • 42m active sprint',
            reply: 'Output velocity is right on track. Eighteen minutes left — ship the current module only.',
          },
          tabDrift: {
            label: 'Tab Drift',
            context: 'Browser • Video feed open 1m 40s',
            reply: 'Drift caught. This tab does not serve your active goal — close it and get back on task.',
          },
          lateBreak: {
            label: 'Break Cue',
            context: 'Primary Display • Block complete',
            reply: '50-minute sprint complete. Step away for 5 minutes to reset, then we hit block two.',
          },
        },
      },
      ren: {
        name: 'Ren',
        role: 'Minimal Silent',
        fullLabel: 'Ren — Minimal Silent',
        shortTag: 'Quiet Companion • Headphones & Minimal Style',
        styleNote: 'Clean minimalist dark jacket, matte headphones around his neck, and calm composed presence.',
        philosophy: 'A quiet library-partner presence who keeps you company without wordy notifications or clutter.',
        heroStatus: 'Quiet presence active • Zero visual clutter',
        overlayQuote: 'Quietly here beside you. Stay with what is in front of you.',
        toneSummary: 'Minimal words, zero noise, and subtle calm cues for peaceful concentration.',
        bestFor: 'Deep reading, research, minimalist desks, and anyone fatigued by noisy alerts.',
        simulatorResponses: {
          code: 'Flow uninterrupted. Resting quietly at the edge.',
          design3d: 'Opacity softened to 35%. The entire screen is yours.',
          distraction: 'Your main workspace is ready whenever you want to return.',
        },
        scenarios: {
          deepCode: {
            label: 'Deep Coding',
            context: 'Editor • Quiet mode enabled',
            reply: 'Silence held. Your timer moves softly in the background without interrupting.',
          },
          tabDrift: {
            label: 'Tab Drift',
            context: 'Browser • 6m off primary window',
            reply: 'Soft nudge: your main workspace is still open right beside you.',
          },
          lateBreak: {
            label: 'Break Cue',
            context: 'Display 2 • Evening session',
            reply: 'Take one slow breath. Relax your shoulders and continue at a calm pace.',
          },
        },
      },
    },
    home: {
      badge: 'by Quezityn • Closed Early Access',
      headlineLine1: 'Your calm desktop',
      headlineLine2: 'focus companion.',
      subtitle:
        'Quee combines a resizable translucent glass overlay, customizable anime focus companions, multi-monitor awareness, and local-first privacy to protect your flow without getting in the way.',
      ctaPrimary: 'Join Early Access',
      ctaTryOverlay: 'Try Live with Alt + Q',
      podiumHint: 'Click either flanking Quee companion on the arc to shift modes instantly',
      clickToSelect: 'Bring to center',
      activeLabel: 'Active Mode',
      cardOverlayTitle: 'Translucent Overlay',
      cardOverlayBadge: 'Click-Through',
      cardTimerTitle: 'Flow Session',
      cardTimerSub: '42% Opacity • Local Engine',
      cardMonitorTitle: 'Display 2 • Companion',
      cardMonitorStatus: 'Quiet peripheral presence',
      simEyebrow: 'LIVE DESKTOP SIMULATOR',
      simTitle: 'Configure your desk, test Quee’s response in real time.',
      simSubtitle:
        'Switch active apps, window transparency mode, character tone, and monitor layout to see exactly how Quee adapts around your real workflow.',
      simControls: {
        appLabel: 'Active App',
        windowLabel: 'Window Mode',
        characterLabel: 'Character & Tone',
        displayLabel: 'Display Layout',
        apps: {
          code: 'Code Editor',
          design3d: 'Design & Canvas',
          distraction: 'Browser / Distraction',
        },
        windows: {
          overlay: 'Glass Overlay',
          corner: 'Corner Docked',
          fullscreen: 'Fullscreen Focus',
        },
        displays: {
          single: 'Single Screen',
          dual: 'Dual Screen',
        },
      },
      simDisplay1: 'Primary Display (Display 1)',
      simDisplay2: 'Secondary Display (Display 2)',
      simPeripheralNote: 'Primary canvas stays 100% unobstructed while Quee accompanies you quietly on Display 2.',
      simFullscreenNote: 'Fullscreen Focus engaged — visual clutter gently veiled.',
      simClickThroughBadge: 'Click-Through Ready',
      capEyebrow: 'PRODUCT ARCHITECTURE',
      capTitle: 'Not another dark noisy AI dashboard — a calm desktop instrument built for flow.',
      capCards: {
        overlayTitle: 'Translucent glass that lets every click pass through',
        overlayDesc:
          'Quee never steals your workspace. With its Click-Through engine enabled, you can edit code, paint on your canvas, or click controls directly behind the translucent glass window.',
        overlayTag: 'ALT + Q • INSTANT SUMMON',
        monitorTitle: 'Multi-monitor awareness that steps aside naturally',
        monitorDesc:
          'Across dual or triple-display desks, Quee recognizes your active work monitor — staying lightly translucent beside your task or shifting automatically to your secondary screen.',
        monitorTag: 'MULTI-MONITOR COMPANION',
        privacyTitle: 'Featherweight footprint with local-first privacy',
        privacyDesc:
          'Built on Quezityn’s strict privacy discipline: zero screenshots recorded, zero raw screen streams sent to remote clouds, and minimal background system load.',
        privacyTag: 'LOCAL-FIRST ARCHITECTURE',
        privacyStats: [
          { label: 'Screen Recording', value: 'Zero (None)' },
          { label: 'Target Idle CPU', value: '< 1.5%' },
          { label: 'Processing Model', value: 'Local-First' },
        ],
      },
      stepsEyebrow: 'THREE-STEP FLOW',
      stepsTitle: 'Summon, personalize, and stay effortlessly in flow.',
      steps: [
        {
          num: '01',
          title: 'Summon or dismiss with Alt + Q',
          desc: 'From any desktop app, press Alt + Q to reveal Quee’s translucent overlay or fade it out in milliseconds.',
        },
        {
          num: '02',
          title: 'Pick your companion and voice',
          desc: 'Switch seamlessly between Mio’s cozy calm, Sera’s sharp discipline, or Ren’s minimal silent presence.',
        },
        {
          num: '03',
          title: 'Tune glass opacity and stay locked in',
          desc: 'Adjust transparency, flip Click-Through on, assign your secondary screen, and guard deep work on your own terms.',
        },
      ],
      closingEyebrow: 'QUEE — BY QUEZITYN',
      closingTitle: 'Reserve your spot in early access.',
      closingDesc:
        'Quee is currently being crafted in closed early access by Quezityn. Join the first cohort testing the desktop builds.',
      closingBtn: 'Join the Early Access List',
      closingSecondary: 'Explore Features',
    },
    features: {
      eyebrow: 'FEATURES & ARCHITECTURE',
      title: 'Every layer engineered to protect attention without friction.',
      subtitle:
        'Don’t just read specs — interact directly with the four glass and planar layer diagrams below to feel how Quee works.',
      sec1: {
        tag: '01 • TRANSLUCENT OVERLAY ENGINE',
        title: 'Adaptive Glass Overlay & Click-Through Layer',
        desc: 'Quee stays visible without hijacking screen territory. Resize the glass frame, dial opacity down smoothly, and flip Click-Through so every mouse click lands directly on the app underneath.',
        bullets: [
          'Instant Alt + Q summon and dismiss across workspaces',
          'Live opacity range from 25% whisper-glass to 95% crisp focus',
          'Persistent top control bar remains accessible even while Click-Through is active',
        ],
        sandboxTitle: 'Interactive Click-Through Sandbox',
        toggleLabel: 'Click-Through Mode',
        opacityLabel: 'Glass Opacity',
        underTargetBtn: 'Click Underlying Button',
        clicksLabel: 'Successful Pass-Through Clicks',
        blockedHint: 'Click-Through is OFF: the acrylic overlay intercepts clicks.',
        passHint: 'Click-Through is ON: your clicks pass straight through the glass to the target below!',
      },
      sec2: {
        tag: '02 • CHARACTER & TONE SYSTEM',
        title: 'Adaptive personality and intervention thresholds',
        desc: 'Different workdays call for different energy — Mio’s gentle encouragement, Sera’s sharp discipline, or Ren’s quiet companionship without chatter.',
        timelineTitle: 'Distraction Timeline Response',
        minutesLabel: 'Time Off-Task',
        reactionLabel: 'Quee’s Live Response',
      },
      sec3: {
        tag: '03 • MULTI-MONITOR COMPANION ARCHITECTURE',
        title: 'Effortless peripheral handoff across displays',
        desc: 'Whenever your focus moves between monitors, Quee keeps your primary canvas clean by gracefully docking to your secondary display.',
        activeMonitorLabel: 'Switch Your Active Work Display',
        display1: 'Display 1 • Primary Workspace',
        display2: 'Display 2 • Secondary Monitor',
        handoffNote: 'Toggle active focus to watch Quee step aside to the opposite display.',
        queeHere: 'Quee Companion Docked',
        workspaceActive: 'Full Workspace Unobstructed',
      },
      sec4: {
        tag: '04 • LOW RESOURCE & LOCAL-FIRST PRIVACY',
        title: 'Lightweight performance with zero screen surveillance',
        desc: 'Under Quezityn’s architecture, privacy is structural rather than a marketing checkbox. Activity signals stay local in memory on your device.',
        localZone: 'Stays Locally on Your Machine',
        cloudZone: 'Never Captured or Uploaded',
        localItems: [
          'Window focus context evaluated strictly in local memory',
          'Timer presets, opacity, and character preferences stored locally',
          'GPU-composited rendering built for minimal CPU/RAM overhead',
        ],
        blockedItems: [
          'Zero screenshots or screen video recording',
          'Zero keystroke logging or clipboard scraping',
          'Zero raw workspace pixels transmitted to remote servers',
        ],
        footprintNote: 'Note: Early access desktop builds target < 1.5% idle CPU usage during calm accompaniment.',
      },
    },
    characters: {
      eyebrow: 'CHARACTERS & MODES',
      title: 'One calm studio cast. Three distinct focus philosophies.',
      subtitle:
        'Meet Mio, Sera, and Ren — crafted in a cohesive modern lo-fi anime art style. Compare their presence, intervention cadence, and live desktop cues side by side.',
      styleLabel: 'Style & Presence',
      toneLabel: 'Voice & Tone',
      cadenceLabel: 'Intervention Cadence',
      bestForLabel: 'Best Suited For',
      scenariosTitle: 'Sample Desktop Responses',
      stageLiveHud: 'Live Companion Cue',
      stageSwitchHint: 'Switching characters here syncs the entire studio palette and Alt + Q live window.',
      tryInOverlay: 'Test This Character in Alt + Q',
      joinWaitlist: 'Join Early Access',
    },
    roadmap: {
      eyebrow: 'DEVELOPMENT ROADMAP',
      title: 'Transparent milestones. Honest progress.',
      subtitle:
        'Rather than inflated promises, Quee moves through clear engineering phases led by Quezityn:',
      phases: [
        {
          code: 'PHASE 01',
          status: 'Active • Closed Early Access',
          title: 'Core Glass Overlay & 3-Character Cast',
          desc: 'Global Alt + Q shortcut, Click-Through acrylic engine, live opacity slider, and Mio / Sera / Ren anime companions.',
          items: [
            'Native Windows desktop overlay engine',
            'Click-Through & resizable translucent focus window',
            'Mio, Sera, and Ren companions with full Turkish & English tone packs',
          ],
          active: true,
        },
        {
          code: 'PHASE 02',
          status: 'Up Next',
          title: 'Multi-Monitor Handoff & Contextual Flow',
          desc: 'Automatic secondary-display docking, app-category local focus rules, and concise session reflection logs.',
          items: [
            'Active monitor tracking with peripheral screen handoff',
            'Local context rules for IDE, design tools, and browser drift',
            'Fullscreen focus veil and quiet calendar block awareness',
          ],
        },
        {
          code: 'PHASE 03',
          status: 'Planned',
          title: 'macOS & Linux Builds + Personal Rhythm Calibration',
          desc: 'Cross-platform native builds alongside on-device rhythm calibration tailored to your natural break cycles.',
          items: [
            'macOS Apple Silicon and Linux Wayland/X11 native builds',
            'Subtle lo-fi sound cues and expressive ambient animations',
            'On-device break and flow cadence learning',
          ],
        },
        {
          code: 'PHASE 04',
          status: 'Vision',
          title: 'Local Tool Bridges & Seasonal Outfit Packs',
          desc: 'Lightweight local integrations for developer tools plus curated lo-fi anime outfit variations.',
          items: [
            'Optional local status bridge for code editors and creative suites',
            'Additional studio outfit and expression packs',
            'User-configurable shortcut and automation hooks',
          ],
        },
      ],
      faqEyebrow: 'FREQUENTLY ASKED QUESTIONS',
      faqTitle: 'Straight answers on performance, privacy, and early access.',
      faqs: [
        {
          q: 'Does Quee capture screenshots or upload my screen to the cloud?',
          a: 'No. Quee is designed by Quezityn with a strict local-first architecture. It does not record screenshots, stream video, or upload raw workspace content to remote servers.',
        },
        {
          q: 'How does Click-Through actually work during daily work?',
          a: 'When Click-Through is switched on, the translucent glass body lets mouse clicks pass directly through to your code editor, canvas, or browser beneath. The crisp top control bar remains interactive so you can adjust or toggle it off anytime — or press Alt + Q.',
        },
        {
          q: 'Will Quee slow down heavy builds, creative suites, or gaming?',
          a: 'Quee avoids bloated browser-shell overhead and targets under 1.5% idle CPU usage so heavy creative and engineering workloads remain completely unaffected.',
        },
        {
          q: 'Which operating systems are supported?',
          a: 'Closed early access launches first on Windows desktop, followed by native macOS and Linux builds in Phase 3. Let us know your OS on the Early Access page so we invite you into the right wave.',
        },
        {
          q: 'Does it work cleanly with dual or triple monitors?',
          a: 'Yes. Multi-monitor companionship is built into the core layout — keep Quee lightly translucent over your main screen or let it sit calmly on a secondary display.',
        },
        {
          q: 'Can I switch characters and tone anytime?',
          a: 'Yes. You can switch between Mio (Calm & Cozy), Sera (Sharp & Disciplined), and Ren (Minimal Silent) in a single click whenever your workday changes gear.',
        },
        {
          q: 'Who builds Quee and how do I join early access?',
          a: 'Quee is created and maintained by Quezityn. Leave your email, workflow profile, and preferred OS on the Early Access page to join the upcoming test waves.',
        },
      ],
    },
    earlyAccess: {
      eyebrow: 'EARLY ACCESS • BY QUEZITYN',
      title: 'Join the first desktop cohort for Quee.',
      subtitle:
        'We roll out closed early access invitations in waves based on workflow profile and operating system. Zero spam — we only write when your build invite is ready.',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@domain.com',
      profileLabel: 'Primary Workflow Profile',
      profiles: {
        engineering: 'Software & Engineering',
        design3d: 'Design, Illustration & Video',
        research: 'Research & Academia',
        writing: 'Deep Writing & Product',
      },
      osLabel: 'Preferred Operating System',
      characterLabel: 'First Quee Character You Want to Try',
      submitBtn: 'Reserve Early Access Spot',
      submitting: 'Submitting...',
      privacyNote: 'Your email is stored strictly by Quezityn for Quee early access invitations and never shared with third parties.',
      invalidEmail: 'Please enter a valid email address.',
      duplicateTitle: 'This email is already on the list',
      duplicateDesc: 'Your spot is already reserved. Quezityn will send your invite as soon as your wave opens.',
      successTitle: 'You are on the early access list!',
      successDesc: 'Thank you. We will reach out from Quezityn as soon as invitations open for your selected OS and workflow cohort.',
      errorTitle: 'Could not complete registration',
      sideTitle: 'What early access members receive',
      sidePoints: [
        'First access to the Alt + Q translucent glass overlay and Click-Through engine',
        'Full cast of focus companions: Mio, Sera, and Ren',
        'Direct feedback line with the Quezityn product & design team',
        'Early input on dual-monitor behavior and local privacy controls',
      ],
      studioNote: 'Developer & Data Controller: Quezityn',
    },
    legal: {
      tocTitle: 'Contents',
      updatedLabel: 'Last Updated',
      updatedDate: 'December 2026',
      controllerLabel: 'Data Controller / Developer: Quezityn',
      privacyTitle: 'Privacy Policy',
      privacySubtitle:
        'Clear disclosure of how Quezityn handles and protects personal data across the Quee — by Quezityn website and early access waitlist in accordance with GDPR and KVKK.',
      privacySections: [
        {
          id: 'controller',
          title: '1. Data Controller & Scope',
          body: [
            'This Privacy Policy explains how personal data is processed on the Quee (“Quee — by Quezityn”) website and early access waitlist operated by Quezityn.',
            'Under GDPR and Turkish Data Protection Law (KVKK No. 6698), the data controller is Quezityn. You may direct any privacy inquiry to privacy@quezityn.com.',
          ],
        },
        {
          id: 'collected',
          title: '2. Data Collected & Purpose',
          body: [
            'We do not collect personally identifiable data simply from browsing this preview site. Data is collected only when you voluntarily submit the Early Access form: your email address, workflow profile, operating system preference, and initial character choice.',
            'This information is used exclusively to organize closed early access test waves and send your Quee invitation. We never sell or broker personal data to ad networks or third parties.',
          ],
        },
        {
          id: 'local-first',
          title: '3. Local-First Desktop Privacy Principle',
          body: [
            'The Quee desktop application is engineered around a strict local-first privacy architecture. It does not capture screenshots, record video, log keystrokes, or transmit raw workspace content to external servers.',
            'Focus timers, transparency settings, and character preferences remain stored locally on your machine.',
          ],
        },
        {
          id: 'storage',
          title: '4. Local Storage & Cookies',
          body: [
            'This site deploys zero advertising, cross-site tracking, or behavioral analytics cookies. Only your selected display language (TR/EN) and basic duplicate-submission guard data for the waitlist are stored in your browser’s localStorage.',
          ],
        },
        {
          id: 'rights',
          title: '5. Your Rights Under GDPR & KVKK',
          body: [
            'You retain the full right to request access to your data, rectify inaccuracies, request permanent deletion, object to processing, or withdraw consent at any time.',
            'Email privacy@quezityn.com and Quezityn will process and confirm your request within statutory timeframes.',
          ],
        },
      ],
      termsTitle: 'Terms of Use',
      termsSubtitle:
        'Terms governing access to the Quee — by Quezityn website, interactive browser previews, and early access waitlist.',
      termsSections: [
        {
          id: 'acceptance',
          title: '1. Scope & Acceptance',
          body: [
            'By accessing this website or joining the Quee early access waitlist, you agree to these Terms of Use published by Quezityn.',
            'The interactive desktop simulator and in-browser Alt + Q overlay preview demonstrate upcoming Quee desktop functionality for informational purposes.',
          ],
        },
        {
          id: 'early-access',
          title: '2. Early Access Status',
          body: [
            'Quee is currently under active closed early access development. Joining the waitlist registers your interest for upcoming waves without guaranteeing a specific release date or uninterrupted commercial availability.',
            'Quezityn reserves the right to refine features, platform schedules, and character editions during development.',
          ],
        },
        {
          id: 'ip',
          title: '3. Intellectual Property',
          body: [
            'All rights in the Quee name, “by Quezityn” signature, Mio / Sera / Ren character artwork, interface concepts, copy, and software architecture belong exclusively to Quezityn.',
            'No brand asset or visual work may be reproduced or redistributed commercially without prior written consent from Quezityn.',
          ],
        },
        {
          id: 'liability',
          title: '4. Limitation of Liability & Updates',
          body: [
            'This website is provided “as is”. While Quezityn strives for accuracy and reliability, Quezityn is not liable for indirect damages resulting from temporary downtime or preview changes.',
            'Updates to these terms take effect upon posting to this page. For questions, contact Quezityn at hello@quezityn.com.',
          ],
        },
      ],
    },
    notFound: {
      code: '404',
      title: 'This window drifted off-screen.',
      desc: 'The page you are looking for does not exist or has moved. Head back to the main studio stage or test Alt + Q right here.',
      backHome: 'Back to Home',
      tryOverlay: 'Open Alt + Q Preview',
    },
    footer: {
      tagline: 'Next-generation desktop focus companion with translucent glass overlay, lo-fi anime characters, and local-first privacy.',
      pagesTitle: 'Explore',
      legalTitle: 'Legal & Privacy',
      statusTitle: 'Build Status',
      statusBody: 'Quee is crafted in closed early access by Quezityn. Direct-link preview edition.',
      copyright: 'Quee — by Quezityn. All rights reserved.',
    },
  },
};
