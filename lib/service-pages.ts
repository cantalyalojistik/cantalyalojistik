import type { Metadata } from 'next';
import { siteUrl } from '@/lib/site';

export { siteUrl };

export type ServicePage = {
  slug: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  description: string;
  lead: string;
  highlights: string[];
  idealFor: string[];
  steps: Array<{ title: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
  localDistricts?: string[];
  details?: { heading: string; intro: string; items: Array<{ title: string; description: string }> };
  relatedServices?: Array<{ slug: string; label: string }>;
  quoteIntro?: string;
  quoteTitle?: string;
  quoteLabel?: string;
  whatsAppMessage?: string;
};

const antalyaDistricts = ['Konyaaltı', 'Muratpaşa', 'Kepez', 'Döşemealtı', 'Aksu'];

export const servicePages: Record<string, ServicePage> = {
  'parca-esya-tasima': {
    slug: 'parca-esya-tasima',
    eyebrow: 'Türkiye geneli parça eşya taşıma',
    title: 'Az miktardaki eşyanız için komple araç ücreti ödemeyin.',
    metaTitle: 'Parça Eşya Taşıma | Türkiye Geneli Uygun Nakliye',
    description:
      'Türkiye genelinde parça eşya, koli, mobilya ve küçük yük taşıma. Yükünüze uygun araç planı ve net fiyat teklifi için Cantalya Nakliye & Lojistik.',
    lead:
      'Bir kamyonu doldurmayan mobilya, koli, beyaz eşya veya ticari ürünleri uygun güzergâh ve araç planıyla şehir içi ya da şehirler arasında taşıyoruz.',
    highlights: ['Komple araç zorunluluğu yok', 'Şehir içi ve şehirler arası', 'Yüke uygun fiyat planı'],
    idealFor: ['Mobilya ve beyaz eşya', 'Koli ve paketler', 'Öğrenci veya bekâr eşyası', 'Tek parça makine ve ekipman', 'Mağaza ürünleri', 'Az miktardaki ev eşyası'],
    steps: [
      { title: 'Yükü tanıyalım', description: 'Fotoğraf, ölçü, adet ve yaklaşık ağırlığı paylaşın.' },
      { title: 'Uygun rotayı planlayalım', description: 'Çıkış-varış bilgisine göre araç ve güzergâh belirleyelim.' },
      { title: 'Net teklif sunalım', description: 'Yükleme koşullarıyla birlikte anlaşılır bir fiyat paylaşalım.' },
    ],
    faqs: [
      { question: 'Tek parça eşya taşır mısınız?', answer: 'Evet. Tek mobilya, beyaz eşya, makine veya birkaç koli için taşıma talebi oluşturabilirsiniz.' },
      { question: 'Parça eşya taşıma fiyatı nasıl belirlenir?', answer: 'Mesafe, eşyanın hacmi ve ağırlığı, kat bilgisi ve yükleme koşulları birlikte değerlendirilir.' },
      { question: 'Türkiye’nin her iline taşıma var mı?', answer: 'Çıkış ve varış ili fark etmeksizin Türkiye genelindeki talepleri güzergâh uygunluğuna göre değerlendiriyoruz.' },
    ],
  },
  'paletli-yuk-tasima': {
    slug: 'paletli-yuk-tasima',
    eyebrow: 'Türkiye geneli paletli yük taşıma',
    title: 'Paletli yükünüzü ölçüsüne, ağırlığına ve rotasına göre planlayalım.',
    metaTitle: 'Paletli Yük Taşıma | Türkiye Geneli Nakliye',
    description:
      'Paletli malzeme, makine parçası ve ticari ürünler için Türkiye geneli profesyonel nakliye. Uygun araç ve fiyat teklifi alın.',
    lead:
      'Üretici, tedarikçi ve işletmelerin paletli ürünlerini; palet sayısı, ölçü, ağırlık ve yükleme imkânlarına göre doğru araçla taşıyoruz.',
    highlights: ['Yüke uygun araç seçimi', 'Ticari sevkiyat planı', 'Türkiye geneli teslimat'],
    idealFor: ['Paletli ürünler', 'Makine ve yedek parça', 'Üretim malzemeleri', 'Mağaza ve depo sevkiyatı', 'Ambalajlı ticari yük', 'Tek veya çoklu palet'],
    steps: [
      { title: 'Palet bilgilerini alın', description: 'Palet sayısı, ölçüler ve yaklaşık ağırlığı belirleyin.' },
      { title: 'Yükleme koşullarını paylaşın', description: 'Forklift, transpalet ve rampa durumunu bize bildirin.' },
      { title: 'Sevkiyatı planlayalım', description: 'Rotaya ve yük tipine uygun araçla teslimatı organize edelim.' },
    ],
    faqs: [
      { question: 'Bir palet yük taşır mısınız?', answer: 'Evet. Tek paletten çoklu palete kadar talepler güzergâh ve yük detayına göre değerlendirilir.' },
      { question: 'Forklift gerekli mi?', answer: 'Yükün ağırlığı ve yükleme yerine göre gerekebilir. Mevcut imkânları teklif öncesinde birlikte netleştiririz.' },
      { question: 'Paletli yük fiyatı nasıl hesaplanır?', answer: 'Palet ölçüsü, toplam ağırlık, mesafe, araç tipi ve yükleme-boşaltma koşulları fiyatı belirler.' },
    ],
  },
  'parsiyel-nakliye': {
    slug: 'parsiyel-nakliye',
    eyebrow: 'Parsiyel nakliye ve ambar taşımacılığı',
    title: 'Yükünüz kadar yer, rotanıza uygun profesyonel taşıma planı.',
    metaTitle: 'Parsiyel Nakliye ve Ambar Taşımacılığı | Türkiye Geneli',
    description:
      'Türkiye geneli parsiyel nakliye ve ambar taşımacılığı. Parça yük, koli ve paletli malzemeler için uygun fiyatlı taşıma planı.',
    lead:
      'Aracın tamamını kaplamayan yükleri aynı güzergâhtaki sevkiyatlarla planlayarak işletmeler ve bireysel göndericiler için maliyet avantajı oluşturuyoruz.',
    highlights: ['Yük kadar alan maliyeti', 'Planlı güzergâh', 'Parça ve paletli yük kabulü'],
    idealFor: ['Koli ve paketler', 'Paletli ürünler', 'Ticari malzeme', 'Makine ve ekipman', 'Mobilya parçaları', 'Düzenli küçük sevkiyatlar'],
    steps: [
      { title: 'Sevkiyat detayını paylaşın', description: 'Çıkış, varış, yük tipi ve hazır olma tarihini gönderin.' },
      { title: 'Uygun hattı bulalım', description: 'Yükü aynı yöndeki araç ve sevkiyat planıyla eşleştirelim.' },
      { title: 'Teslimatı takip edelim', description: 'Alımdan varış noktasına kadar tek muhatapla ilerleyin.' },
    ],
    faqs: [
      { question: 'Parsiyel nakliye nedir?', answer: 'Birden fazla göndericinin yükünün aynı araçta, uygun rota planıyla taşınmasıdır.' },
      { question: 'Ambar ile parsiyel nakliye aynı mı?', answer: 'Benzer ihtiyaca hizmet eder. Parsiyel taşımada yükler ortak güzergâhta planlanır; ambar hizmeti daha düzenli hat ve toplama yapısıyla çalışabilir.' },
      { question: 'Teslim süresi ne kadar?', answer: 'Güzergâh, yükün hazır olma tarihi ve araç planına göre değişir; teklif sırasında tahmini süre paylaşılır.' },
    ],
  },
  'ambar-nakliye': {
    slug: 'ambar-nakliye',
    eyebrow: 'Türkiye geneli ambar nakliye',
    title: 'Koli, parça eşya ve paletli yükler için ekonomik ambar taşımacılığı.',
    metaTitle: 'Ambar Nakliye | Türkiye Geneli Parça Yük Taşıma',
    description:
      'Türkiye geneli ambar nakliye, koli, parça eşya ve paletli yük taşıma. Uygun güzergâh, profesyonel planlama ve fiyat teklifi alın.',
    lead:
      'Komple araç gerektirmeyen yüklerinizi uygun hat ve sevkiyat planıyla taşıyoruz. Tek koliden paletli ticari yüke kadar her talebi ölçü, ağırlık ve rotasına göre değerlendiriyoruz.',
    highlights: ['Tek koli ve parça yük kabulü', 'Paletli malzeme taşıma', 'Uygun hat ve fiyat planı'],
    idealFor: ['Koli ve paketler', 'Parça eşya', 'Paletli ürünler', 'Mobilya ve beyaz eşya', 'Ticari malzeme', 'Makine ve ekipman'],
    steps: [
      { title: 'Yük detayını paylaşın', description: 'Koli veya palet adedi, ölçüler, ağırlık ve fotoğrafları gönderin.' },
      { title: 'Ambar hattını planlayalım', description: 'Çıkış ve varış noktasına uygun güzergâh ve araç seçeneğini belirleyelim.' },
      { title: 'Alım ve teslimatı yapalım', description: 'Planlanan zamanda yükü alıp varış noktasına ulaştıralım.' },
    ],
    faqs: [
      { question: 'Tek koli ambarla taşınır mı?', answer: 'Evet. Tek koli, birkaç parça eşya veya tek paletlik talepler güzergâh uygunluğuna göre taşınabilir.' },
      { question: 'Ambar nakliye fiyatı nasıl hesaplanır?', answer: 'Yükün hacmi, ağırlığı, çıkış-varış noktası ve yükleme koşulları birlikte değerlendirilir.' },
      { question: 'Ev eşyası ambarla taşınabilir mi?', answer: 'Az miktardaki ev eşyası uygun ambalajlama ve rota planıyla parça eşya veya ambar taşıması olarak değerlendirilebilir.' },
    ],
  },
  'sehirler-arasi-nakliye': {
    slug: 'sehirler-arasi-nakliye',
    eyebrow: 'Türkiye geneli şehirler arası nakliye',
    title: 'Şehirler arası yükünüzü doğru araç ve net planla taşıyalım.',
    metaTitle: 'Şehirler Arası Nakliye | Türkiye Geneli Taşımacılık',
    description:
      'Türkiye geneli şehirler arası nakliye; parça eşya, paletli yük, ticari sevkiyat ve ev eşyası taşıma için profesyonel ve uygun fiyatlı çözüm.',
    lead:
      'Çıkış ve varış ili fark etmeksizin parça yük, paletli malzeme, ticari ürün ve ev eşyası taleplerini yüke uygun araç ve güzergâhla planlıyoruz.',
    highlights: ['81 il için talep değerlendirme', 'Yüke uygun araç seçimi', 'Tek muhatapla planlama'],
    idealFor: ['Şehirler arası parça eşya', 'Paletli ticari yük', 'Ev ve ofis eşyası', 'Mağaza ve depo sevkiyatı', 'Makine ve ekipman', 'Düzenli işletme yükleri'],
    steps: [
      { title: 'Rotayı ve yükü bildirin', description: 'Çıkış-varış ili, yük türü, adet, ölçü ve ağırlık bilgisini paylaşın.' },
      { title: 'Doğru taşıma seçeneğini bulalım', description: 'Komple, parsiyel veya ambar seçeneğini ihtiyacınıza göre planlayalım.' },
      { title: 'Şehirler arası teslimatı tamamlayalım', description: 'Alım ve varış zamanını netleştirip sevkiyatı gerçekleştirelim.' },
    ],
    faqs: [
      { question: 'Hangi şehirlere nakliye yapıyorsunuz?', answer: 'Türkiye genelindeki tüm iller arasındaki talepleri güzergâh ve araç uygunluğuna göre değerlendiriyoruz.' },
      { question: 'Şehirler arası tek parça eşya taşınır mı?', answer: 'Evet. Tek parça eşya, birkaç koli veya tek palet için parsiyel ve ambar seçenekleri planlanabilir.' },
      { question: 'Şehirler arası nakliye ne kadar sürer?', answer: 'Teslim süresi rota, yük türü ve araç planına göre değişir; teklif sırasında tahmini süre paylaşılır.' },
    ],
  },
  'antalya-nakliye': {
    slug: 'antalya-nakliye',
    eyebrow: 'Türkiye geneli nakliye ve lojistik',
    title: 'Antalya’da şehir içi, şehirler arası ve Türkiye geneli nakliye.',
    metaTitle: 'Antalya Nakliye ve Lojistik | Cantalya',
    description:
      'Antalya nakliye ve lojistik hizmetleri: parça eşya, paletli yük, ambar, parsiyel taşıma ve evden eve nakliyat. Profesyonel ve uygun fiyatlı teklif alın.',
    lead:
      'Antalya dahil Türkiye’nin tüm illeri arasındaki parça eşya, paletli malzeme, ticari yük ve ev eşyası taşıma taleplerini profesyonelce planlıyoruz.',
    highlights: ['Türkiye geneli', 'Şehir içi ve şehirler arası', 'Parça yük ve evden eve'],
    idealFor: ['Antalya dahil şehir içi parça eşya', 'Türkiye’nin tüm illeri arasında yük', 'Paletli ve ticari sevkiyat', 'Evden eve nakliyat', 'Ambar ve parsiyel taşıma', 'Ofis ve mağaza eşyası'],
    steps: [
      { title: 'Yük detayını gönderin', description: 'Çıkış ili, varış noktası, yük türü ve yaklaşık miktarı paylaşın.' },
      { title: 'Araç ve fiyatı planlayalım', description: 'Şehir içi veya şehirler arası ihtiyaca uygun seçeneği belirleyelim.' },
      { title: 'Taşımayı gerçekleştirelim', description: 'Belirlenen zamanda alım yapıp yükü güvenli şekilde teslim edelim.' },
    ],
    faqs: [
      { question: 'Antalya’nın hangi ilçelerine hizmet veriyorsunuz?', answer: 'Antalya’nın tüm ilçelerindeki talepleri çıkış-varış ve araç uygunluğuna göre değerlendiriyoruz.' },
      { question: 'Antalya’dan Türkiye’nin her yerine yük taşır mısınız?', answer: 'Evet. Antalya çıkışlı veya varışlı taleplerin yanı sıra Türkiye’nin diğer illeri arasındaki taşımaları da değerlendiriyoruz.' },
      { question: 'Antalya nakliye fiyatı nasıl belirlenir?', answer: 'Mesafe, yükün hacmi ve ağırlığı, kat bilgisi, yükleme koşulları ve gereken araç tipi fiyatı belirler.' },
    ],
  },
  'ticari-yuk-tasima': {
    slug: 'ticari-yuk-tasima',
    eyebrow: 'İşletmelere özel ticari yük taşıma',
    title: 'Mağaza, üretici ve tedarikçiler için düzenli veya tek seferlik sevkiyat.',
    metaTitle: 'Ticari Yük Taşıma ve Sevkiyat | Türkiye Geneli',
    description:
      'İşletmeler için Türkiye geneli ticari yük taşıma, mağaza ve depo sevkiyatı. Profesyonel planlama ve uygun fiyat teklifi.',
    lead:
      'Tedarik, mağaza, depo ve üretim süreçlerinizdeki parça veya paletli yükleri iş akışınıza uygun şekilde planlıyoruz.',
    highlights: ['Tek seferlik veya düzenli', 'İşletmeye uygun planlama', 'Parça ve paletli sevkiyat'],
    idealFor: ['Mağaza transferleri', 'Tedarikçi sevkiyatı', 'Depolar arası taşıma', 'Üretim malzemeleri', 'Fuar ve etkinlik ekipmanı', 'E-ticaret toplu gönderileri'],
    steps: [
      { title: 'İhtiyacı belirleyelim', description: 'Yük sıklığı, rota ve teslimat beklentinizi konuşalım.' },
      { title: 'Operasyonu oluşturalım', description: 'Araç, alım ve teslim zamanlarını işinize göre planlayalım.' },
      { title: 'Tek muhatapla ilerleyin', description: 'Sevkiyat sürecini tek iletişim noktasıyla yönetin.' },
    ],
    faqs: [
      { question: 'Düzenli sevkiyat yapıyor musunuz?', answer: 'Evet. Düzenli rota, yük tipi ve sıklık bilgisine göre işletmeye özel plan oluşturulabilir.' },
      { question: 'Fatura veya irsaliye gerekiyor mu?', answer: 'Ticari yükün niteliğine göre gerekli belgeler değişebilir. Sevkiyat öncesinde evrak durumunu netleştiririz.' },
      { question: 'Aynı gün alım yapılabilir mi?', answer: 'Araç ve güzergâh uygunluğuna bağlıdır. Acil talepleri yük detaylarıyla birlikte hızlıca değerlendiriyoruz.' },
    ],
  },
  'evden-eve-nakliyat': {
    slug: 'evden-eve-nakliyat',
    eyebrow: 'Ücretsiz ev keşfi',
    title: 'Antalya Şehir İçi Evden Eve Nakliyat',
    metaTitle: 'Antalya Evden Eve Nakliyat ve Ücretsiz Keşif | Cantalya',
    description:
      'Antalya içinde evinizi mi taşıyorsunuz? İki semti, katları ve tarihi paylaşın. Paketleme, mobilya montajı ve asansör ihtiyacınız için ücretsiz keşif isteyin.',
    lead:
      'Hangi semtten nereye, ne zaman taşınıyorsunuz? Eşyanızı yerinde görelim, fiyata nelerin dahil olduğunu birlikte belirleyelim.',
    highlights: ['Paketleme', 'Mobilya montajı', 'Asansörlü taşıma'],
    idealFor: ['Daire ve müstakil evler', 'Aynı site içinde taşınma', 'Semtler arası ev taşıma', 'Mobilyaların sökülüp kurulması', 'Kırılacak eşyaların paketlenmesi', 'Yüksek katlara taşıma'],
    localDistricts: antalyaDistricts,
    quoteIntro: 'İlk görüşmede iki semti, oda sayısını, katları ve düşündüğünüz tarihi söylemeniz yeterli. Ayrıntıları ücretsiz keşifte konuşabiliriz.',
    quoteTitle: 'Taşınma tarihiniz için ücretsiz keşif isteyin.',
    quoteLabel: 'Ücretsiz keşif isteyin',
    whatsAppMessage: 'Merhaba, Antalya içinde evimi taşıyacağım. Ücretsiz keşif ve fiyat teklifi almak istiyorum.',
    details: {
      heading: 'Ev taşıma fiyatına neler dahil?',
      intro: 'Aynı büyüklükteki iki evin taşıma bedeli farklı olabilir. Eşya miktarını, iki binanın koşullarını ve ekibimizin üstleneceği işleri keşifte birlikte belirliyoruz.',
      items: [
        { title: 'Paketleme', description: 'Kolileri kendiniz hazırlayabilir veya ekibimizden destek isteyebilirsiniz. Mobilyaları, beyaz eşyaları ve kırılacak parçaları nasıl koruyacağımızı konuşuyoruz.' },
        { title: 'Mobilya sökümü ve montajı', description: 'Gardırop, karyola ve diğer büyük mobilyalardan hangilerinin söküleceğini, hangilerini yeni evde kurmamızı istediğinizi tek tek belirliyoruz.' },
        { title: 'Katlar ve asansör', description: 'Her iki binada merdivenleri, asansör kullanımını ve aracın kapıya ne kadar yaklaşabildiğini kontrol ediyoruz. Dış asansör gerekiyorsa hangi adreste kullanılacağını teklifte belirtiyoruz.' },
        { title: 'Taşıma sigortası', description: 'Sigortalı taşıma için poliçenin hangi eşyaları ve hasarları kapsadığını, teminat limitlerini ve istisnaları taşınmadan önce birlikte inceliyoruz.' },
      ],
    },
    relatedServices: [
      { slug: 'asansorlu-evden-eve-nakliyat', label: 'Asansörlü ev taşıma' },
      { slug: 'antalya-parca-esya-tasima', label: 'Tek veya birkaç parça eşya taşıma' },
    ],
    steps: [
      { title: 'Keşif günü seçelim', description: 'Taşınma tarihinizi ve iki semti paylaşın. Size uygun bir gün eşyalarınızı ve bina girişini yerinde inceleyelim.' },
      { title: 'Teklifi birlikte gözden geçirelim', description: 'Araç, ekip, paketleme, montaj ve varsa dış asansörün toplam fiyata nasıl yansıdığını açıklayalım.' },
      { title: 'Eşyalarınızı taşıyalım', description: 'Anlaştığımız gün eşyalarınızı istediğiniz odalara yerleştirelim ve teklife dahil mobilyaları kuralım.' },
    ],
    faqs: [
      { question: 'Antalya’da evden eve nakliyat fiyatı nasıl belirlenir?', answer: 'Eşya hacmi, iki ev arasındaki mesafe, katlar ve araç erişimi fiyatı etkiler. Örneğin aynı site içinde bile bir blokta dış asansör gerekebilir. Paketleme ve kurulum ihtiyacınızı da hesaba katarız.' },
      { question: 'Keşif ücretsiz mi? Fotoğrafla fiyat alabilir miyim?', answer: 'Evet, evinizde ücretsiz keşif yapıyoruz. İsterseniz önce WhatsApp’tan odaların ve büyük mobilyaların fotoğraflarını gönderin. Yerinde bakmamız gereken bir durum varsa randevu planlayalım.' },
      { question: 'Taşınma günü hangi durumlarda ek ücret çıkabilir?', answer: 'Sonradan eklenen eşyalar, montaj işleri veya kullanılamayan bir bina asansörü taşıma planını değiştirebilir. Değişiklikleri ve fiyata etkisini önceden konuşmak için iki binanın koşullarını keşifte paylaşın.' },
      { question: 'Kolileri kendim hazırlarsam ekibiniz ne yapar?', answer: 'Küçük eşyaları siz kolileyebilirsiniz. Mobilyaların ve beyaz eşyaların paketlenmesi, yüklenmesi ve yeni evde kurulması için gereken işleri teklifte ayrı ayrı belirtiriz.' },
      { question: 'Taşınma tarihim kesinleşmeden arayabilir miyim?', answer: 'Evet. Düşündüğünüz günleri ve varsa site yönetiminin izin verdiği saatleri bildirin. Ekibin ve aracın uygunluğunu birlikte kontrol edelim.' },
      { question: 'Birkaç eşya için de teklif alabilir miyim?', answer: 'Evet. Tek koltuk, beyaz eşya veya birkaç mobilya için parça eşya taşıma hizmetimizi seçebilirsiniz. Eşya adedi, iki semt ve kat bilgisiyle başlayabiliriz.' },
    ],
  },
  'antalya-parca-esya-tasima': {
    slug: 'antalya-parca-esya-tasima',
    eyebrow: 'Şehir içi küçük nakliye',
    title: 'Antalya İçi Parça Eşya Taşıma',
    metaTitle: 'Antalya Parça Eşya Taşıma ve Küçük Nakliye | Cantalya',
    description:
      'Antalya içinde tek koltuk, buzdolabı, yatak veya birkaç parça eşya taşıyoruz. İki semti ve katları paylaşın, fiyat ve araç müsaitliğini öğrenin.',
    lead:
      'Tek koltuk, buzdolabı veya birkaç parça mobilya taşıyoruz. İki semti ve katları söyleyin, fiyatı ve uygun saati konuşalım.',
    highlights: ['Tek eşya', 'Kata teslim', 'Fotoğrafla teklif'],
    idealFor: ['Koltuk ve koltuk takımı', 'Buzdolabı ve çamaşır makinesi', 'Yatak, baza ve gardırop', 'İkinci el mobilya', 'Öğrenci eşyası ve koliler', 'Mağazadan alınan ev eşyası'],
    localDistricts: antalyaDistricts,
    quoteIntro: 'Eşya adedini, iki semti ve katları telefonda anlatabilir veya WhatsApp’tan fotoğraf gönderebilirsiniz. Teslim saatini aracın ve ekibin durumuna göre birlikte seçelim.',
    quoteTitle: 'Eşyanızın fotoğrafını gönderin, fiyat ve müsaitlik sorun.',
    quoteLabel: 'Fotoğrafla fiyat sorun',
    whatsAppMessage: 'Merhaba, Antalya içinde parça eşya taşıtmak istiyorum. Fiyatı ve uygun saatleri öğrenebilir miyim?',
    details: {
      heading: 'Ne taşıtmak istiyorsunuz?',
      intro: 'Aynı mahallede bir sokak öteye de başka bir semte de eşya taşıyoruz. Aracı ve ekibi eşyalarınızın boyutuna, ağırlığına ve iki binanın girişine göre seçiyoruz.',
      items: [
        { title: 'Tek koltuk, yatak veya baza', description: 'L koltukta parçaların ayrılıp ayrılmadığını, yatakta ve bazada yaklaşık ölçüleri belirtin. Dar kapı veya merdiven varsa sökme ve kurma ihtiyacını konuşalım.' },
        { title: 'Beyaz eşya', description: 'Buzdolabı veya çamaşır makinesi için yaklaşık ölçüleri ve her iki katta asansör kullanılıp kullanılamadığını söyleyin. Ekibin hangi noktadan alıp nereye bırakacağını belirleyelim.' },
        { title: 'İkinci el mobilya', description: 'Satın aldığınız eşyayı satıcıdan alıp evinize getirebiliriz. Ürünün hazır olacağı saati, teslim alacağımız katı ve varsa montaj isteğinizi paylaşın.' },
        { title: 'Öğrenci eşyası ve koliler', description: 'Kaç koli, valiz ve mobilya olduğunu söyleyin. Bir kısmını kendiniz indirecekseniz ekibin taşıyacağı parçaları buna göre belirleyelim.' },
      ],
    },
    relatedServices: [
      { slug: 'evden-eve-nakliyat', label: 'Komple ev taşıma' },
      { slug: 'asansorlu-evden-eve-nakliyat', label: 'Asansörlü ev taşıma' },
    ],
    steps: [
      { title: 'Eşyanızı tarif edin', description: 'Ne taşınacak, kaç parça? Dilerseniz ölçü veya fotoğraf da paylaşın.' },
      { title: 'İki semti ve katları söyleyin', description: 'Nereden alıp nereye götürelim? İki binada da asansör var mı? Bina önüne mi, daireye mi bırakalım?' },
      { title: 'Fiyatı ve saati konuşalım', description: 'Araç, yükleme, kata çıkarma ve gerekiyorsa montaj ücretini netleştirip size uygun saati kontrol edelim.' },
    ],
    faqs: [
      { question: 'Sadece bir koltuk veya buzdolabı taşır mısınız?', answer: 'Evet, tek eşya için de araç ve ekip ayarlıyoruz. Eşyanın türünü, iki semti ve katları söylemeniz yeterli.' },
      { question: 'Eşyayı daireden alıp diğer daireye çıkarıyor musunuz?', answer: 'Evet, talebinize göre daireden alıp kata teslim edebiliriz. Bina önünde teslim almak isterseniz belirtin. Gereken işçilik ve ücret buna göre değişebilir.' },
      { question: 'Bugün taşıyabilir misiniz?', answer: 'Aynı gün taşıma aracın, ekibin ve alım saatinin uygunluğuna bağlı. İstediğiniz zaman aralığını iletin, müsaitliği kontrol edelim.' },
      { question: 'Antalya içinde parça eşya taşıma fiyatı nasıl hesaplanır?', answer: 'İki adres arasındaki mesafeye, eşyanın boyutuna ve ağırlığına bakıyoruz. Katlar, asansör kullanımı ve aracın kapıya ne kadar yaklaşabildiği de fiyatı etkiler. Söküm, montaj veya paketleme istiyorsanız teklife ekleyebiliriz.' },
      { question: 'Fotoğraf olmadan teklif alabilir miyim?', answer: 'Evet, telefonla da bilgi verebilirsiniz. Büyük eşyalarda yaklaşık ölçüler, dar girişlerde ise kapı ve merdiven bilgisi araç ve ekip seçimini kolaylaştırır.' },
      { question: 'İkinci el aldığım eşyayı satıcıdan teslim alır mısınız?', answer: 'Evet. Satıcıyla kararlaştırdığınız alım saatini ve eşyanın hazır olup olmadığını bildirin. İki adresteki katları ve teslim koşullarını birlikte konuşalım.' },
    ],
  },
  'asansorlu-evden-eve-nakliyat': {
    slug: 'asansorlu-evden-eve-nakliyat',
    eyebrow: 'Yüksek katlar ve dar merdivenler',
    title: 'Antalya Asansörlü Ev Taşıma',
    metaTitle: 'Antalya Asansörlü Evden Eve Nakliyat | Cantalya',
    description:
      'Antalya’da asansörlü ev taşıma için ücretsiz keşif isteyin. İki binanın cephesini, katları ve aracın yanaşacağı alanı kontrol edip teklif hazırlayalım.',
    lead:
      'Büyük eşyalarınız merdivenden geçmiyor mu? Ücretsiz keşifte her iki binayı inceleyip dış asansör gerekip gerekmediğini belirleyelim.',
    highlights: ['Ücretsiz keşif', 'Cephe kontrolü', 'Mobilya montajı'],
    idealFor: ['Yüksek kattaki daireler', 'Dar merdivenler', 'Büyük mobilyalar', 'Küçük bina asansörleri', 'Asansörsüz apartmanlar', 'Site içi ev taşıma'],
    localDistricts: antalyaDistricts,
    quoteIntro: 'İki evin katlarını ve semtlerini söyleyin. İsterseniz binanın sokağa bakan cephesini ve taşınacak büyük eşyaları gösteren fotoğrafları WhatsApp’tan paylaşın.',
    quoteTitle: 'Binanız dış asansöre uygun mu? Ücretsiz keşif isteyin.',
    quoteLabel: 'Ücretsiz keşif isteyin',
    whatsAppMessage: 'Merhaba, Antalya içinde asansörlü ev taşıma için ücretsiz keşif ve fiyat teklifi almak istiyorum.',
    details: {
      heading: 'Dış asansör kurulabilir mi?',
      intro: 'Bir evde dış asansör gerekirken diğerinde bina asansörü yeterli olabilir. Her adresi ayrı değerlendiriyor, kullanacağımız yöntemi taşınmadan önce konuşuyoruz.',
      items: [
        { title: 'Sokak ve park alanı', description: 'Aracın binaya yaklaşabileceği mesafeyi, zemini ve taşınma günü kullanılabilecek alanı yerinde inceliyoruz.' },
        { title: 'Balkon ve pencere', description: 'Binanın cephesini, balkon veya pencere açıklığını ve geçişi etkileyebilecek engelleri kontrol ediyoruz.' },
        { title: 'Eşyanın ölçüleri', description: 'Koltuk, masa ve gardırop gibi büyük parçaların geçişini değerlendiriyoruz. Sökülmesi gereken mobilyaları ve yeni evdeki kurulumu teklife ekliyoruz.' },
        { title: 'Site yönetimi ve saatler', description: 'Site yönetiminin taşınma saatlerini, ortak alan kullanımını ve varsa izin gereksinimlerini önceden konuşuyoruz.' },
      ],
    },
    relatedServices: [
      { slug: 'evden-eve-nakliyat', label: 'Evden eve nakliyat' },
      { slug: 'antalya-parca-esya-tasima', label: 'Parça eşya ve küçük nakliye' },
    ],
    steps: [
      { title: 'İki adresi paylaşın', description: 'Semtleri, katları ve taşınmak istediğiniz tarihi bildirin. Varsa büyük mobilyaların ölçülerini de iletin.' },
      { title: 'Yerinde keşif yapalım', description: 'Eşyaların geçişini ve aracın kurulacağı alanı inceleyip hangi adreste dış asansör gerektiğini belirleyelim.' },
      { title: 'Taşıma gününü seçelim', description: 'Asansör, ekip ve ambalajlama bedelini netleştirelim. Bina yönetiminin izin verdiği saatlere göre günü planlayalım.' },
    ],
    faqs: [
      { question: 'Asansörlü evden eve nakliyat fiyatı nasıl hesaplanır?', answer: 'Katlar, eşya miktarı, iki adres arasındaki mesafe ve çalışma süresi fiyatı etkiler. Dış asansörün hangi adreste kullanılacağı ve kaç kurulum gerekeceği keşifte belirlenir.' },
      { question: 'Bina asansörü varsa dış asansör gerekir mi?', answer: 'Her zaman gerekmez. Eşya kabine sığıyorsa ve yönetim taşımaya izin veriyorsa bina asansörünü değerlendirebiliriz.' },
      { question: 'Dış asansör yalnızca taşınacağım evde kullanılabilir mi?', answer: 'Evet. Mevcut evinizde merdiven veya bina asansörü yeterliyse yeni adresiniz için ayrıca dış asansör planlayabiliriz.' },
      { question: 'Her binada dış asansör kullanılabilir mi?', answer: 'Hayır. Araç için uygun alan veya eşya geçişi için yeterli açıklık yoksa ekibimiz diğer taşıma seçeneklerini değerlendirir.' },
      { question: 'Fotoğraftan kesin karar verebilir misiniz?', answer: 'Fotoğraf ilk değerlendirmeye yardımcı olur. Kurulum alanı, cephe ve eşya ölçülerini yerinde kontrol ettikten sonra uygunluğu netleştiririz.' },
      { question: 'Asansörlü taşımada mobilyalar paketleniyor mu?', answer: 'Evet, paketleme hizmeti sunuyoruz. Hangi eşyaları bizim hazırlayacağımızı ve söküm veya montaj gereken parçaları keşifte birlikte belirleyelim.' },
    ],
  },
};

const localShareImages: Partial<Record<string, string>> = {
  'evden-eve-nakliyat': 'ambalajli-ev-esyalari-large.webp',
  'antalya-parca-esya-tasima': 'ambalajli-ev-esyalari-large.webp',
  'asansorlu-evden-eve-nakliyat': 'asansorlu-ev-tasima-large.webp',
};

export function createServiceMetadata(slug: keyof typeof servicePages): Metadata {
  const service = servicePages[slug];
  const image = localShareImages[slug];
  const images = image ? [`${siteUrl}/images/${image}`] : [];

  return {
    title: service.metaTitle,
    description: service.description,
    alternates: { canonical: `${siteUrl}/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.description,
      type: 'website',
      locale: 'tr_TR',
      url: `${siteUrl}/${service.slug}`,
      images,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: service.metaTitle,
      description: service.description,
      images,
    },
  };
}
