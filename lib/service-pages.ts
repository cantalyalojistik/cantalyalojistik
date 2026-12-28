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
  localDistricts: string[];
  details?: { heading: string; intro: string; items: Array<{ title: string; description: string }> };
  relatedServices?: Array<{ slug: string; label: string }>;
  quoteIntro?: string;
  quoteTitle?: string;
  quoteLabel?: string;
  whatsAppMessage?: string;
};

const antalyaDistricts = ['Konyaaltı', 'Muratpaşa', 'Kepez', 'Döşemealtı', 'Aksu'];

export const servicePages: Record<string, ServicePage> = {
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
  'evden-eve-nakliyat': 'cantalya-ev-large.webp',
  'antalya-parca-esya-tasima': 'cantalya-parca-large.webp',
  'asansorlu-evden-eve-nakliyat': 'cantalya-platform-large.webp',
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
