export type District = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  image: string;
  alt: string;
  caption: string;
  sections: { heading: string; body: string }[];
  example: string;
  faq: { question: string; answer: string }[];
};

export const districts: District[] = [
  {
    slug: 'muratpasa-evden-eve-nakliyat',
    name: 'Muratpaşa',
    title: 'Muratpaşa Evden Eve Nakliyat ve Eşya Paketleme | Cantalya',
    description:
      'Muratpaşa’da evinizi taşırken aracın nerede duracağını, dar girişlerden hangi mobilyaların geçeceğini ve paketleme ihtiyacını ücretsiz keşifte belirleyelim.',
    intro:
      'Muratpaşa’da daireniz caddeye baksa bile apartman girişiniz yan sokakta olabilir. Bize kapının açıldığı sokağı ve taşınacağınız mahalleyi yazın. Eşyanın evden araca kadar nasıl taşınacağını birlikte planlayalım.',
    image: '/images/cantalya-ev-large.webp',
    alt: 'Salonda pembe ve mavi ambalajla ayrı ayrı sarılmış koltuklar ve mobilya parçaları',
    caption:
      'Kapıdan çıkmadan önce koltukları ve sökülen parçaları ayrı ayrı paketliyoruz.',
    sections: [
      {
        heading: 'Kaleiçi’nden eşya çıkarırken',
        body: 'Kaleiçi’nde araç girişleri kontrollü. Taşınma tarihini belirlerken adresiniz için geçerli giriş koşullarını ve nakliye aracının ulaşabileceği noktayı teyit edelim. Araç kapıya kadar gelemiyorsa en yakın uygun yükleme yerinden eve kadar yürünecek mesafeyi de hesaba katalım.',
      },
      {
        heading: 'Şirinyalı ve Fener’de apartman girişi',
        body: 'Bina kapısından asansöre kadar birkaç basamak ya da keskin bir dönüş varsa bize o bölümü gösteren kısa bir video gönderin. Özellikle uzun koltuklar için kapı genişliğini ve dönüşte karşı duvara kalan mesafeyi birlikte kontrol edelim.',
      },
      {
        heading: 'Dolabı hangi odada kuracağız?',
        body: 'Gardırobunuzu sökmeden önce yeni odadaki boş duvarın enini ve tavanın yüksekliğini ölçün. Süpürgelik, klima ve kapı kanadının kapladığı yeri de belirtin. Böylece kurulum için yeterli alan olup olmadığını taşınmadan önce değerlendirebiliriz.',
      },
    ],
    example:
      'Haşimişcan’dan Fener’e taşındığınızı düşünün. Eski evin önünde araç duramıyor, yeni evde ise dolabın kurulacağı oda koridorun sonunda. Önce yükleme noktasını seçeriz. Yeni evde koliler koridoru daraltmadan dolap parçalarını doğrudan odaya alırız.',
    faq: [
      {
        question: 'Kaleiçi’ndeki evimden yalnızca bir konsol alınabilir mi?',
        answer:
          'Evet. Konsolun ölçülerini, varsa camlı bölümlerini ve sokağın konumunu paylaşın. Aracın erişimini ve konsolun kapıdan tek parça çıkıp çıkamayacağını kontrol edelim.',
      },
      {
        question:
          'Şirinyalı’da balkonum arka bahçeye bakıyor. Dış asansör kullanılabilir mi?',
        answer:
          'Bahçeye araçla ulaşılabiliyor mu, balkonun önünde yeterli alan var mı, keşifte inceleyelim. Kurulum mümkün olmazsa bina içindeki geçişleri ve mobilyaların sökülebilen parçalarını değerlendiririz.',
      },
    ],
  },
  {
    slug: 'konyaalti-evden-eve-nakliyat',
    name: 'Konyaaltı',
    title: 'Konyaaltı Evden Eve Nakliyat ve Asansörlü Taşıma | Cantalya',
    description:
      'Konyaaltı’nda site girişinden balkon cephesine kadar taşıma yolunu inceleyelim. Liman, Hurma ve Uncalı’da asansörlü ev taşıma için ücretsiz keşif isteyin.',
    intro:
      'Konyaaltı’nda site içinde taşınacaksanız önce iki bilgiyi öğrenin. Nakliye aracı hangi kapıdan girebilir ve blok önüne kadar gelebilir mi? Özellikle dış asansör gerektiğinde bu iki yanıt hangi cepheyi inceleyeceğimizi belirler.',
    image: '/images/cantalya-platform-large.webp',
    alt: 'Apartman cephesindeki eşya asansörünün platformunda mavi ve pembe ambalajlı mobilyalar',
    caption:
      'Dış asansör için balkonun önündeki alanı ve aracın yaklaşacağı yönü birlikte kontrol ediyoruz.',
    sections: [
      {
        heading: 'Liman ve Hurma’da pazar yerine yakınsanız',
        body: 'Liman’da 33. Sokak, Hurma’da 255. Sokak üzerindeki pazar yerlerine yakın bir adreste oturuyorsanız taşınma tarihini semt pazarının kurulduğu günle karşılaştırın. Girişiniz pazara bakan taraftaysa sitenin başka bir araç kapısı olup olmadığını önceden öğrenmek işe yarar.',
      },
      {
        heading: 'Balkonun altı nereden görünüyor?',
        body: 'Biri karşıdan bütün cepheyi, diğeri zeminle balkon arasını gösteren iki fotoğraf gönderin. Arada ağaç, sundurma veya otopark girişi varsa fotoğrafa dahil edin. Dış asansörün kurulabileceği yeri keşifte kontrol edelim.',
      },
      {
        heading: 'İki sitenin taşıma saatlerini eşleştirelim',
        body: 'Yeni siteniz eşya girişine belirli saatlerde izin veriyorsa önce o saatleri paylaşın. Eski evde mutfak eşyasının paketlenmesi ve mobilyaların sökülmesi için gereken süreyi hesaplayarak başlangıç saatini belirleyelim.',
      },
    ],
    example:
      'Liman’dan Uncalı’ya taşınırken eski evinizdeki koltuklar bina asansörüne sığabilir, yeni evinizdeki kabin ise daha küçük olabilir. Böyle bir durumda yalnızca Uncalı’daki blok için dış asansör seçeneğini inceleriz.',
    faq: [
      {
        question:
          'Hurma’daki sitemin kapısından blok görünmüyor. Hangi konumu göndereyim?',
        answer:
          'Araç girişini ve bloğunuzu haritada ayrı ayrı işaretleyin. Blok harfini ve araçların nerede durabildiğini yazarsanız site içindeki taşıma mesafesini de hesaplayabiliriz.',
      },
      {
        question:
          'Uncalı’da site yönetimi yük asansörü ayırdı. Yine de ölçü gerekli mi?',
        answer:
          'Evet. Kabin derinliğiyle birlikte kapı tam açıldığında kalan genişliği öğrenin. Uzun bir kanepe kabine sığsa bile asansörün önündeki dönüşe takılabilir.',
      },
    ],
  },
  {
    slug: 'kepez-evden-eve-nakliyat',
    name: 'Kepez',
    title: 'Kepez Evden Eve Nakliyat ve Parça Eşya Taşıma | Cantalya',
    description:
      'Kepez’de öğrenci odası, tek koltuk veya tüm ev için taşıma planı alın. Kültür, Gülveren ve Ahatlı’da alım sırasını ve mobilya kurulumunu birlikte belirleyelim.',
    intro:
      'Kültür’deki ev arkadaşlarınızla yollarınız ayrılıyor ya da Gülveren’deki yeni dairenize birkaç parça eşya alıyor olabilirsiniz. Kepez’de taşıma planına hangi eşyaların gideceğini ve hangilerinin evde kalacağını ayırarak başlayalım.',
    image: '/images/cantalya-parca-large.webp',
    alt: 'Kapalı kasa aracın içinde mavi ambalajlı ev eşyaları ve karton kutu',
    caption:
      'Birkaç parça eşya için de mobilyaların ölçüsüne ve koli sayısına göre araç seçiyoruz.',
    sections: [
      {
        heading: 'Ortak evden tek oda taşınırken',
        body: 'Gidecek eşyalara aynı renkte etiket yapıştırın. Yatakla birlikte baza ve başlık da taşınacaksa bunları listeye ayrı ayrı yazın. Çalışma masanızın üst tablası çıkıyorsa bağlantı yerlerini gösteren bir fotoğraf söküm ihtiyacını anlamamıza yardımcı olur.',
      },
      {
        heading: 'İki adresten eşya alınacaksa',
        body: 'Kültür’deki kolilerinizin yanında Ahatlı’dan ikinci el bir koltuk da alınacaksa her adresin yanına hazır olacağı saati ve katı ekleyin. Satıcının müsaitliğini ve yeni evin teslim saatini karşılaştırıp iki alımın tek seferde yapılıp yapılamayacağını kontrol edelim.',
      },
      {
        heading: 'Beyaz eşyanın eve girişini ölçün',
        body: 'Buzdolabının enini, derinliğini ve yüksekliğini paylaşın. Yeni dairenin giriş kapısı geniş olsa bile mutfak kapısı veya antredeki dönüş daha dar olabilir. En dar geçişi, kapı açıkken kalan boşluktan ölçün.',
      },
    ],
    example:
      'Gülveren’de bir öğrenci odasına taşınacağınızı varsayalım. Kültür’den bir masa ve altı koli, Ahatlı’dan bir baza alınacak. Bazanın kurulacağı alanı boş bırakmak için kolileri odanın hangi duvarına koyacağımızı önceden kararlaştırırız.',
    faq: [
      {
        question:
          'Kültür’den Gülveren’e sadece yatak ve çalışma masası taşıyor musunuz?',
        answer:
          'Evet. Yatağın ölçüsünü, masanın fotoğrafını ve iki binadaki katları gönderin. Masa sökülecekse yeni odada tekrar kurulmasını da teklife ekleyebiliriz.',
      },
      {
        question: 'Ahatlı’dan aldığım koltuk merdivenden döner mi?',
        answer:
          'Satıcıdan koltuğun boyunu, derinliğini ve ayaklarının çıkıp çıkmadığını öğrenin. Her iki binada merdivenin döndüğü sahanlığı da görürsek geçişi daha iyi değerlendirebiliriz.',
      },
    ],
  },
  {
    slug: 'dosemealti-evden-eve-nakliyat',
    name: 'Döşemealtı',
    title: 'Döşemealtı Evden Eve Nakliyat ve Villa Taşıma | Cantalya',
    description:
      'Döşemealtı’nda daireden bahçeli eve taşınırken araç girişini, iç merdiveni ve mobilya kurulumunu planlayın. Ücretsiz keşif için Cantalya’yı arayın.',
    intro:
      'Yeşilbayır’daki dairenizden Altınkale’de bahçeli bir eve geçiyorsanız, yeni evin oda sayısı kadar hangi eşyanın hangi kata çıkacağı da önemli. Özellikle baza, yatak başlığı ve uzun dolap parçaları için iç merdiveni önceden görelim.',
    image: '/images/cantalya-koltuk-large.webp',
    alt: 'Kırmızı ambalajlı büyük koltuk parçaları ve siyah koruyucuya sarılmış sallanan sandalye',
    caption:
      'Büyük mobilyaları paketlerken yeni evde hangi odalara gideceklerini ayırıyoruz.',
    sections: [
      {
        heading: 'Bahçe kapısından evin girişine kadar',
        body: 'Sokağın köşesinden başlayıp bahçe kapısında biten kısa bir video aracın dönüş alanını gösterir. Girişte kemer veya sundurma varsa yüksekliğini de belirtin. Araç dışarıda kalacaksa bahçe yolunun uzunluğunu ve basamak sayısını hesaba katarız.',
      },
      {
        heading: 'Üst kata çıkacak mobilyalar',
        body: 'İç merdiven dönüşlüyse sahanlığın genişliğini ve dönüşün üzerindeki tavan yüksekliğini ölçün. Bir dolap sökülünce bile yan panelleri uzun kalabilir. Bu parçaların geçişini kontrol edip gerekirse üst kattaki balkonun dış asansöre uygunluğunu inceleriz.',
      },
      {
        heading: 'Veranda ve garajı listeye ekleyin',
        body: 'Bahçeyaka’da müstakil bir evden çıkıyorsanız bahçe masasını, katlanır sandalyeleri ve garajdaki rafları da fotoğraflayın. Yeni eve götürmeyeceklerinizi işaretleyin ki araçta ne kadar yere ihtiyaç olduğunu doğru hesaplayabilelim.',
      },
    ],
    example:
      'Yeniköy’den Altınkale’ye taşınan bir ailenin iki benzer gardırobu olduğunu düşünün. Biri giriş katına, diğeri üst kata kurulacak. Söküm sırasında her dolabın panellerini ve bağlantı parçalarını gideceği odanın adıyla eşleştiririz.',
    faq: [
      {
        question:
          'Altınkale’deki evin bahçe kapısı dar. Araç girmeden taşınabilir miyiz?',
        answer:
          'Sokakta uygun bir durma noktası ve eve kadar açık bir geçiş varsa bu seçeneği değerlendirebiliriz. Kapı ile ev arasındaki yaklaşık mesafeyi ve varsa eğimi belirtin.',
      },
      {
        question:
          'Yeşilbayır’dan yalnızca bahçe oturma grubu alabilir misiniz?',
        answer:
          'Evet. Koltukları, minderleri ve varsa cam tablalı sehpaları ayrı ayrı gösterin. Camın sökülüp sökülemediğine göre paketlemeyi planlayalım.',
      },
    ],
  },
  {
    slug: 'aksu-evden-eve-nakliyat',
    name: 'Aksu',
    title: 'Aksu Evden Eve Nakliyat ve Mobilya Kurulumu | Cantalya',
    description:
      'Aksu’da yeni evin anahtar teslimiyle taşıma saatini eşleştirin. Altıntaş, Pınarlı ve Kundu’da eşya teslimi, paketleme ve mobilya kurulumu için teklif alın.',
    intro:
      'Aksu’da yeni evin anahtarını taşınacağınız gün alacaksanız bize önce daireye girebileceğiniz saati söyleyin. Pınarlı’daki evden eşyaları ne zaman çıkarmamız gerektiğini Altıntaş’taki dairenin hazır olacağı saate göre hesaplayalım.',
    image: '/images/cantalya-arac-large.webp',
    alt: 'Kırmızı kasalı nakliye aracında dik yerleştirilmiş ambalajlı koltuklar ve küçük mobilyalar',
    caption:
      'Aracı yüklerken yeni evde hangi mobilyaların önce kurulacağını dikkate alıyoruz.',
    sections: [
      {
        heading: 'Altıntaş’ta anahtar tesliminden önce',
        body: 'Site yönetiminden bloğun kullanıma açık girişini ve asansörün eşya taşımaya hazır olup olmadığını öğrenin. Daireyi henüz göremiyorsanız kapı ve koridor ölçülerini teslim sırasında kontrol etmek üzere not alalım. Büyük mobilyalar için taşıma yöntemini bu ölçülerle netleştirelim.',
      },
      {
        heading: 'Kundu ve Kemerağzı’nda doğru kapıyı bulmak',
        body: 'Adresi tarif ederken yakın bir otelin adını kullanıyorsanız evinizin bulunduğu mahalleyi ve sokağı da yazın. Haritada doğrudan konutun araç girişini işaretleyin. Böylece teslim rotasını evinize kadar planlayabiliriz.',
      },
      {
        heading: 'İlk akşam için bir koli ayırın',
        body: 'Nevresim, havlu ve mutfakta ilk kullanacağınız parçaları tek kolide toplayıp üzerine “önce açılacak” yazın. Yatak odasının kurulumu sürerken bu koliye ulaşabilmeniz için koliyi nereye bırakacağımızı birlikte belirleyelim.',
      },
    ],
    example:
      'Çalkaya’dan Altıntaş’a taşındığınız gün öğleden sonra anahtar alacağınızı varsayalım. Sabah kitapları ve mutfak eşyalarını paketleyebiliriz. Teslim saati kesinleştiğinde aracı yükleyip yeni evde önce bazayı kuracak şekilde ilerleriz.',
    faq: [
      {
        question:
          'Altıntaş’taki yeni binada asansör henüz çalışmıyor. Nasıl ilerleyelim?',
        answer:
          'Katı, merdiven boşluğunu ve binanın dış cephesini paylaşın. Merdivenle geçişi ve dış asansör kurulacak alanı inceleyelim. İki yol da uygun değilse bina asansörünün açılacağı tarihe göre gün seçebiliriz.',
      },
      {
        question: 'Pınarlı’dan Kundu’ya tek dolap götürüp kurabilir misiniz?',
        answer:
          'Evet. Dolabın fotoğrafını, ölçülerini ve yeni odadaki duvarın genişliğini gönderin. Söküm, parçaların paketlenmesi ve yeniden kurulum için gerekenleri teklifte belirtelim.',
      },
    ],
  },
];
