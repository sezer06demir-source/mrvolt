/**
 * Rehber (blog) yazıları. SEO otomasyonu buraya yeni yazı ekler.
 * Her yazı: doğal, insan elinden çıkmış Türkçe; hedef bir anahtar kelimeye yönelik;
 * ara başlıklar, kısa paragraflar, gerçek SSS ve ilgili sayfalara iç linkler.
 */
export interface BlogSection {
  h: string;
  p: string[];
}
export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  readingMin: number;
  /** Gerçek iş fotoğrafı yolu (public/ altında). Boşsa markalı kapak otomatik üretilir. */
  image?: string;
  imageAlt?: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  faq: { q: string; a: string }[];
  related: { label: string; href: string }[];
}

export const posts: BlogPost[] = [
  {
    slug: 'kacak-akim-rolesi-neden-atar',
    title: 'Kaçak Akım Rölesi Neden Atar? Sebepleri ve Çözümü',
    description:
      "Kaçak akım rölesi durmadan atıyorsa sebebi bir kaçaktır. Ankara elektrikçi gözünden: rölenin neden attığı, nasıl bulunur, ne zaman değişir. Mr Volt: 0506 254 76 78.",
    keyword: 'kaçak akım rölesi Ankara',
    date: '2026-09-18',
    readingMin: 5,
    excerpt:
      'Kaçak akım rölesi boşuna atmaz; genelde gerçek bir kaçağı gösterir. Sık atan rölenin sebeplerini ve doğru çözümü sahadan anlatıyoruz.',
    intro:
      "Kaçak akım rölesi (halk arasında “kaçak akım şalteri”), evdeki en önemli can güvenliği parçasıdır. Ama bir de durmadan atmaya başladığında en çok sinir bozan parça da odur. Yıllardır Ankara’da bu işi yapan biri olarak şunu rahatlıkla söyleyebilirim: röle çoğu zaman boşuna atmaz. Attıysa bir şeyi anlatmaya çalışıyordur; iş, onu doğru okumakta.",
    sections: [
      {
        h: 'Kaçak akım rölesi tam olarak ne yapar?',
        p: [
          'Röle, hattan giden akımla geri dönen akımı sürekli karşılaştırır. Normalde bu ikisi birbirine eşittir. Bir yerde elektrik toprağa ya da bir insana kaçmaya başladığında bu denge bozulur ve röle, aradaki farkı fark edip hattı milisaniyeler içinde keser.',
          'Ev tipi rölelerde bu fark eşiği genelde 30 miliamperdir. Bu değer rastgele seçilmemiştir; insan için tehlikeli sınırın altında kalsın diye belirlenmiştir. Yani röle attığında çoğu zaman sizi gerçekten koruyor demektir.',
        ],
      },
      {
        h: 'Röle neden sık sık atar? En yaygın sebepler',
        p: [
          'Sahada en çok karşılaştığımız sebep, nemlenmiş bir hattır. Özellikle banyo, mutfak, balkon ya da bahçe hatlarında suyun kabloya ulaştığı bir nokta varsa, oradan küçük bir kaçak başlar ve röle bunu yakalar. Yağmurdan sonra atmaya başlayan röleler genelde bu gruba girer.',
          'İkinci sık sebep, arızalı bir cihazdır. Su ısıtıcısı, çamaşır ya da bulaşık makinesi, buzdolabı gibi cihazların içindeki bir rezistans ya da motor zamanla kaçak yapmaya başlayabilir. Böyle bir durumda cihazı prizden çektiğinizde rölenin atması durur; bu, arızayı bulmanın en pratik yoludur.',
          'Üçüncüsü, yanlış ya da eskimiş bir tesisattır. Nötr ve toprak hatlarının bir yerde birbirine değmesi, ezilmiş bir kablo ya da yaşlanmış yalıtım da rölenin sürekli atmasına yol açar. Bir de rölenin kendisinin arızalanması ihtimali vardır ama bu, listenin en sonunda gelir.',
        ],
      },
      {
        h: 'Sebebini kendiniz nasıl daraltabilirsiniz?',
        p: [
          'Röle attığında basit bir yöntemle sorunu daraltabilirsiniz: önce evdeki tüm sigortaları (linyeleri) indirin, sonra röleyi kaldırın. Röle bu durumda atmıyorsa sorun cihazlarda ya da hatlardadır. Ardından sigortaları tek tek kaldırın; hangi sigortayı kaldırdığınızda röle atıyorsa, kaçak o hatta demektir.',
          'O hattı bulduktan sonra oraya bağlı cihazları teker teker çıkararak hangisinin soruna yol açtığını görebilirsiniz. Buraya kadarı ipucu toplamak için işe yarar; ama kaçağın kesin yerini ve büyüklüğünü ölçmek için pens ampermetre ve topraklama ölçümü gerekir.',
        ],
      },
      {
        h: 'Röleyi iptal ettirmek çözüm mü?',
        p: [
          'Kesinlikle değil. Sürekli atan röleden bıkıp “şunu iptal edelim de rahat edelim” demek, yangın alarmının pilini çıkarmak gibidir. Röle bir kaçağı gösteriyordur; onu susturmak sorunu ortadan kaldırmaz, sadece sizi korumasız bırakır.',
          'Doğru olan, röleyi attıran gerçek kaçağı bulup gidermektir. Kaçak giderildiğinde röle zaten atmayı bırakır. Rölenin kendisi arızalıysa da yenisi takılır; ama bu karar ancak ölçümden sonra verilir.',
        ],
      },
      {
        h: 'Ankara’da kaçak akım sorununda ne yapıyoruz?',
        p: [
          'Mr Volt olarak Ankara’nın ilçelerinde bu tip çağrılara sık gidiyoruz. Önce röleyi ve panoyu kontrol eder, sonra hattı bölerek kaçağın kaynağını ölçüyoruz. Sebep bir cihazsa söylüyoruz, bir hatsa onu düzeltiyoruz; röle gerçekten arızalıysa uygun 30 mA’lik röleyle değiştirip test ederek teslim ediyoruz.',
          'Evinizde hiç kaçak akım rölesi yoksa, bu en öncelikli işlerden biridir. Islak zeminli banyo ve mutfağın olduğu her evde bulunması gerekir.',
        ],
      },
    ],
    faq: [
      { q: 'Kaçak akım rölesi neden yağmurdan sonra atıyor?', a: 'Genelde dış mekân ya da nemli bir hatta su ulaşıp küçük bir kaçak oluşturduğu için. Bahçe, balkon ve dış priz hatları ilk bakılacak yerlerdir.' },
      { q: 'Röle atınca kaldırıyorum ama tekrar atıyor, tehlikeli mi?', a: 'Röle bir kaçağı gösteriyor olabilir; kaynağını bulmadan üstüne gitmek doğru değil. Ölçüm yaptırıp sebebini gidermek gerekir.' },
      { q: 'Kaçak akım rölesi kendi kendine bozulur mu?', a: 'Nadiren de olsa bozulabilir. Ama önce gerçek bir kaçak olup olmadığı ölçülür; röle arızası genelde en son sıradaki ihtimaldir.' },
    ],
    related: [
      { label: 'Kaçak Akım Rölesi hizmeti', href: '/hizmetler/kacak-akim-rolesi' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: 'Elektrik Arıza Tespiti', href: '/hizmetler/elektrik-ariza-tespiti' },
    ],
  },
  {
    slug: 'sigorta-neden-atar-ne-yapmali',
    title: 'Sigorta Neden Atar? Sık Atan Sigortada Ne Yapmalı?',
    description:
      "Sigortanız durmadan atıyorsa üç sebepten biridir: kaçak, aşırı yük ya da arızalı cihaz. Ankara elektrikçi gözünden sebepleri ve çözümü. Mr Volt: 0506 254 76 78.",
    keyword: 'sigorta atması Ankara',
    date: '2026-09-18',
    readingMin: 5,
    excerpt:
      'Sigorta neden atar? Kaçak, aşırı yük ve arızalı cihaz arasındaki farkı ve sık atan sigortada doğru adımları sahadan anlatıyoruz.',
    intro:
      "“Sigorta sürekli atıyor, ne yapsam düşüyor” — Ankara’da en çok aldığımız çağrıların başında bu gelir. İyi haber şu: sigorta da boşuna atmaz. Attıysa sizi ve tesisatı bir şeyden koruyordur. Kötü haber şu: sebebini gözle anlamak neredeyse imkânsızdır, ölçmek gerekir. Yine de ne olup bittiğini bilmek, doğru adımı atmanızı sağlar.",
    sections: [
      {
        h: 'Sigortanın görevi nedir?',
        p: [
          'Evdeki her sigorta (otomat), bağlı olduğu hattı aşırı akımdan ve kısa devreden korur. Hatta taşıyabileceğinden fazla yük binerse ya da bir yerde kısa devre olursa, sigorta atıp elektriği keser. Yani sigortanın atması bir arıza değil, bir koruma tepkisidir.',
          'Bu yüzden sürekli atan bir sigortayı zorla açık tutmaya çalışmak ya da daha büyük amperli bir sigortayla değiştirmek tehlikelidir. Koruma devre dışı kalır ve kablo ısınması, hatta yangın riski doğar.',
        ],
      },
      {
        h: 'Sigorta neden atar? Üç ana sebep',
        p: [
          'Birincisi kaçaktır: bir yerde elektrik olması gereken yerin dışına, örneğin toprağa kaçıyordur. Nemli hatlar ve arızalı cihazlar bunun başlıca kaynağıdır.',
          'İkincisi aşırı yüktür: o hatta kapasitesinin üstünde cihaz çalışıyordur. Aynı prize su ısıtıcısı, ısıtıcı ve ütü gibi yüksek güçlü cihazları birlikte takınca sigortanın atması bundandır. Özellikle uzatma kablolarına çok sayıda büyük cihaz bağlamak bu sorunu doğurur.',
          'Üçüncüsü arızalı bir cihaz ya da kısa devredir: prize takılı bir cihazın içindeki arıza veya iki kablonun birbirine değmesi, sigortayı anında attırır. Böyle bir durumda genelde “küt” diye atar ve tekrar kaldırınca hemen düşer.',
        ],
      },
      {
        h: 'Sık atan sigortada adım adım ne yapmalı?',
        p: [
          'Önce hangi sigortanın attığına bakın; panodaki etiketlerden ya da hangi bölümün elektriksiz kaldığından anlayabilirsiniz. Sonra o hatta bağlı cihazları prizden çekin ve sigortayı kaldırın. Sigorta bu sefer atmıyorsa, çektiğiniz cihazları tek tek takarak sorunluyu bulabilirsiniz.',
          'Sigorta hiçbir cihaz takılı değilken bile atıyorsa, sorun hattın kendisindedir (kısa devre ya da kaçak) ve bu, elektrikçi işidir. Bu noktada zorlamayın; o sigortayı indirilmiş bırakıp bizi aramanız en doğrusu.',
        ],
      },
      {
        h: 'Yapılmaması gerekenler',
        p: [
          'Atan sigortayı bant ya da başka bir yöntemle açık tutmaya çalışmak, en tehlikeli hatalardan biridir. Aynı şekilde 16 amperlik bir hattı 25 ya da 32 amperlik sigortayla değiştirmek de koruma sınırını aşar ve kabloyu riske atar.',
          'Sigortanın atması sizi rahatsız ediyorsa çözüm onu güçlendirmek değil, atma sebebini bulmaktır. Çoğu zaman iş, hattı doğru gruplara ayırmak ya da yükü dengelemekle biter.',
        ],
      },
      {
        h: 'Ankara’da sık atan sigortayı nasıl çözüyoruz?',
        p: [
          'Mr Volt olarak önce panoyu ve atan hattı ölçüyoruz; sorun kaçak mı, aşırı yük mü, yoksa bir cihaz mı, bunu netleştiriyoruz. Gerekirse hatları yeniden gruplayıp mutfak, banyo ve yüksek güçlü cihazları ayrı hatlara alıyoruz. Amacımız birkaç gün sonra aynı sorunla tekrar uğraşmanızı önlemek.',
          'Eski binalarda çoğu zaman kök sebep, hattın bugünün cihazlarını taşıyamamasıdır. Böyle durumlarda her şeyi birden yenilemek yerine, gerçekten gereken yerden başlayan bir plan öneriyoruz.',
        ],
      },
    ],
    faq: [
      { q: 'Sigorta atınca daha büyük sigorta taksam olur mu?', a: 'Olmaz, tehlikelidir. Sigorta hattı korur; büyük takmak korumayı devre dışı bırakır ve kablo ısınmasına yol açar. Doğrusu atma sebebini bulmaktır.' },
      { q: 'Sigorta hiç cihaz takılı değilken atıyor, sebebi ne?', a: 'Genelde hattın kendisinde kısa devre ya da kaçak vardır. Bu elektrikçi işidir; o sigortayı indirilmiş bırakıp ölçüm yaptırmak gerekir.' },
      { q: 'Sadece yüksek güçlü cihaz çalışınca atıyor, normal mi?', a: 'Bu genelde aşırı yük ya da yetersiz hat işaretidir. O cihaz için ayrı, doğru kesitli bir hat çekmek kalıcı çözümdür.' },
    ],
    related: [
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: 'Elektrik Arıza Tespiti', href: '/hizmetler/elektrik-ariza-tespiti' },
      { label: 'Elektrik Tesisatı', href: '/hizmetler/elektrik-tesisati' },
    ],
  },
  {
    slug: 'priz-isinmasi-notr-hatti-kopmasi-yenimahalle',
    title: "Priz Isınması ve Nötr Hattı Kopması: Yenimahalle'de Kış Öncesi Kontrol",
    description:
      "Priz ısınıyor, ışıklar kısılıp parlıyor mu? Nötr hattı kopmasının belirtileri ve neden acil olduğu, Yenimahalle'den sahadan anlatım. Mr Volt: 0506 254 76 78.",
    keyword: 'Yenimahalle elektrikçi',
    date: '2026-09-25',
    readingMin: 6,
    excerpt:
      'Kışa girerken ısıtıcılar prize takılmaya başlayınca ısınan prizler ve kopuk nötr hattı en çok gördüğümüz iki sorun oluyor. Yenimahalle’den sahadan, belirtileri ve ne zaman acil olduğunu anlatıyoruz.',
    intro:
      "Havalar soğumaya başladı mı telefon bir anda değişir. Isıtıcı, elektrikli soba, kombi destekli petek gibi cihazlar prizlere girer girmez yıl boyu fark edilmeyen zayıf noktalar birden ortaya çıkar. Yenimahalle'de, özellikle Batıkent ve Demetevler tarafındaki eski apartmanlarda bu dönemde en sık gördüğümüz iki şey ısınan prizler ve kopan ya da gevşeyen nötr hattı. İkisi de görünüşte küçük bir rahatsızlık gibi başlar, ama ikisi de ihmal edilince ciddi bir tehlikeye dönüşür.",
    sections: [
      {
        h: 'Priz neden ısınır?',
        p: [
          'Bir prizin ısınmasının tek bir sebebi vardır aslında: bir yerde akımın rahat geçemediği, sıkışmış bir temas noktası. Buna geçiş direnci diyoruz. Vida zamanla gevşer, klemens paslanır ya da bağlantı baştan gevşek bırakılmıştır; akım o daralan noktadan zorla geçmeye çalışırken orada ısı üretir. Yaz aylarında bu ısı fark edilmez çünkü priz zaten hafif yük taşır, ama kışın 2000 watt’lık bir ısıtıcı ya da soba takıldığında aynı zayıf bağlantı birkaç kat daha fazla akım taşımak zorunda kalır.',
          'İkinci sık sebep, kablo kesitinin cihaza uygun olmamasıdır. Eski Yenimahalle apartmanlarında çoğu priz hattı 1,5 mm² kesitle çekilmiştir; bu, aydınlatma ve küçük cihazlar için yeterlidir ama yüksek güçlü bir ısıtıcıyı sürekli çalıştırmak için zorlanır. Kablo ince kaldığında ısınan sadece priz değil, duvarın içindeki hattın kendisi de olabilir; bu daha tehlikelidir çünkü gözle görülmez.',
        ],
      },
      {
        h: 'Nötr hattı kopması ne demek, neden tehlikeli?',
        p: [
          'Şebekede faz (canlı) ve nötr olmak üzere iki hat vardır; nötr, akımın devresini tamamlayıp geri döndüğü yoldur. Bir apartmanda paylaşılan nötr hattı bir noktada gevşer, korozyona uğrar ya da tamamen kopar ise ortaya "nötr kopması" denen bir arıza çıkar. Bunun en klasik belirtisi, ışıkların birden parlayıp sönmesi ya da bazı prizlerdeki gerilimin normalin çok üstüne çıkmasıdır; bu sırada bir yandan bazı cihazlar zayıf çalışırken diğerleri aşırı gerilimden yanabilir.',
          'Nötr kopması özellikle üç fazlı beslenen, birden fazla dairenin ortak nötr kullandığı eski apartmanlarda görülür. Yenimahalle’de İvedik ve Ostim tarafındaki atölyelerde faz dengesizliğinden ısınan nötr hattını sık görüyoruz; konut tarafında ise Çayyolu ve Ümitköy’deki bazı bloklarda ortak nötr bağlantısının gevşediği durumlarla karşılaşıyoruz. İkisi de farklı sebeplerle aynı sonuca varır: nötr güvenilmez hale gelir ve cihazlar risk altında kalır.',
        ],
      },
      {
        h: 'Bu belirtileri görürseniz ciddiye alın',
        p: [
          'Bir prize dokunduğunuzda ya da yakınından geçtiğinizde hissedilir bir sıcaklık varsa, bu normal değildir. Priz kapağının rengi hafif kararmışsa ya da hafif yanık kokusu alıyorsanız, içeride klemens zaten ısınmaya başlamış demektir. Bu durumda o prizi hemen kullanmayı bırakın, mümkünse o hattın sigortasını indirin.',
          'Işıkların özellikle bir cihaz çalışırken kısılıp parlaması, bazı ampullerin beklenmedik şekilde patlaması ya da bir odadaki prizlerin voltajının diğerlerinden farklı hissedilmesi (örneğin bir cihazın normalden hızlı ısındığı, diğerinin zayıf çalıştığı) nötr sorununun tipik işaretleridir. Bunlar tek seferlik bir tesadüf değil, hattın kendini yormaya başladığının haberidir.',
        ],
      },
      {
        h: 'Sonbahar-kış öncesi neye bakmak gerekir?',
        p: [
          'Isıtıcı sezonu başlamadan önce yapılacak en faydalı iş, o cihazları takacağınız prizleri tek tek kontrol etmektir. Priz kapağını sökmeden bile anlaşılabilecek işaretler vardır: fişi takıp çıkarırken gevşeklik hissediyor musunuz, priz eskiden beri gıcırdıyor mu, kapak rengi solmuş mu. Şüpheli bir priz varsa cihazı oraya takmadan önce baktırmak, kış ortasında karanlıkta kalmaktan çok daha ucuza gelir.',
          'Ayrıca panodaki kaçak akım rölesinin test butonuna basıp çalıştığından emin olmak da bu dönemde iyi bir alışkanlıktır; ıslak zeminli banyo ve mutfağın olduğu her evde 30 mA’lik bir röle bulunmalı. Yüksek güçlü ısıtıcıları mümkünse uzatma kablosu yerine sabit ve sağlam bir prize takmak, hem ısınma riskini hem de nötr hattına binen ek yükü azaltır.',
        ],
      },
      {
        h: "Yenimahalle'de bu tür arızalarda ne yapıyoruz",
        p: [
          'Mr Volt olarak Yenimahalle’de bu tip çağrılara giderken önce ısınan prizin ya da hattın hangi noktada olduğunu ölçüyoruz; sonra klemens, kablo kesiti ve bağlantı kalitesini kontrol ediyoruz. Sorun tek bir prizdeyse değişimi kısa sürede bitiyor; sorun hattın kesitindeyse ısıtıcı için ayrı ve doğru kesitli bir hat çekmeyi öneriyoruz.',
          'Nötr kopması şüphesi varsa iş biraz daha dikkatli ilerliyor; panoyu ve ortak hattı ölçüp gerilim dengesizliğinin kaynağını buluyoruz. Bu tür arızalarda vakit kaybetmemek önemli, çünkü nötr sorunları kendi kendine düzelmez, aksine zamanla daha fazla cihazı etkiler.',
        ],
      },
    ],
    faq: [
      { q: 'Priz ısınıyor ama henüz koku yok, yine de tehlikeli mi?', a: 'Evet, ısı kokudan önce gelir. Isınma hissettiğiniz an o prizi kullanmayı bırakıp kontrol ettirmek, koku ya da kararma beklemekten çok daha güvenlidir.' },
      { q: 'Işıklar bazen parlayıp bazen kısılıyor, bu nötr sorunu mu?', a: 'Olabilir, özellikle bir cihaz devreye girdiğinde oluyorsa bu ihtimal güçlenir. Panoyu ve ortak nötr hattını ölçmeden kesin konuşmak doğru olmaz, ama bu belirtiyi ihmal etmemek gerekir.' },
      { q: 'Isıtıcıyı uzatma kablosuyla kullanmak ne kadar riskli?', a: 'İnce kesitli bir uzatma kablosu yüksek güçlü bir ısıtıcının akımını taşımakta zorlanır ve zamanla ısınır. Mümkünse ısıtıcıyı sabit, sağlam bir prize doğrudan takmak daha güvenlidir.' },
      { q: 'Nötr hattı koptuğunda cihazlarım zarar görür mü?', a: 'Görebilir; gerilim dengesi bozulduğunda bazı cihazlar normalden yüksek gerilim alıp zarar görebilir. Bu yüzden belirtileri fark eder etmez ölçüm yaptırmak, cihaz kaybetmekten daha ucuza gelir.' },
      { q: 'Bu kontrolü kış gelmeden mi yaptırmalıyım?', a: 'Evet, tercihen ısıtıcı ve soba gibi cihazları devreye almadan önce. Yoğun kullanım başladıktan sonra zayıf bir bağlantı çok daha hızlı sorun çıkarır.' },
    ],
    related: [
      { label: 'Priz ve Anahtar', href: '/hizmetler/priz-anahtar' },
      { label: 'Elektrik Arıza Tespiti', href: '/hizmetler/elektrik-ariza-tespiti' },
      { label: 'Yenimahalle Elektrikçi', href: '/hizmet-bolgeleri/yenimahalle' },
      { label: 'Kaçak Akım Rölesi Neden Atar?', href: '/rehber/kacak-akim-rolesi-neden-atar' },
    ],
  },
  {
    slug: 'avize-spot-montaji-kecioren-eski-bina',
    title: "Keçiören'de Eski Apartmanlarda Avize ve Spot Montajı: Dikkat Edilmesi Gerekenler",
    description:
      "Keçiören'in eski apartmanlarında avize veya spot montajı yaptırmadan önce tavan kutusu, kablo kesiti ve sigorta grubu kontrolü neden şart? Mr Volt: 0506 254 76 78.",
    keyword: 'Keçiören elektrikçi',
    date: '2026-10-02',
    readingMin: 5,
    excerpt:
      "Keçiören'in eski apartmanlarında avize ya da spot taktırmak göründüğü kadar basit değil; tavan kutusu, kablo kesiti ve sigorta grubu önce kontrol edilmeli. Sahadan anlattık.",
    intro:
      "Etlik, Kalaba ve Aktepe tarafında onlarca yıllık apartmanlarda çalışıyoruz ve avize ya da spot montajı çağrılarının çoğunda aslında basit bir montaj değil, küçük bir tesisat kontrolü yapıyoruz. Keçiören elektrikçi olarak şunu baştan söyleyelim: tavandaki kutuyu açıp direkt avizeyi bağlamak her zaman yeterli değildir. Altındaki hat ve bağlantı sağlam değilse, güzel bir avize bile zamanla sorun çıkarır.",
    sections: [
      {
        h: 'Eski tavan kutusu yeni bir avizeyi taşır mı?',
        p: [
          'Doğrudan cevap: çoğu zaman taşır, ama önce kontrol etmek gerekir. 70\'li-80\'li yıllarda yapılmış Keçiören apartmanlarında tavan kutusu genelde tek bir basit lüster için düşünülmüştür; ince kablo ve gevşek bağlantı sık görülür. Üstüne ağır metal bir avize ya da çok sayıda spot eklenince o ince bağlantı ısınabilir.',
          'Biz önce kutudaki kabloyu ve klemensi gözle ve ölçerek kontrol ediyoruz. Kablo sağlam ve kesit yeterliyse montaja direkt geçiyoruz; değilse kısa bir hat yenilemesiyle devam ediyoruz.',
        ],
      },
      {
        h: 'Spot montajında aydınlatma sigortası neden önemli?',
        p: [
          'Doğrudan cevap: birden fazla spot aynı hatta eklendiğinde o hattın yükü artar; eski panoda aydınlatma sigortası zaten zorlanıyorsa spot sayısı arttıkça sigorta daha sık atmaya başlar. Bu yüzden 6-8 spotluk bir salon aydınlatması öncesi o hattın hangi sigortadan beslendiğine bakıyoruz.',
          'Bazı Aktepe ve Sancaktepe dairelerinde aydınlatma ve priz hattı hâlâ aynı sigortada; spot sayısı arttığında o grup toplam yükü taşıyamayabilir. Böyle durumlarda spotları ayrı bir hatta almayı öneriyoruz, bu hem daha güvenli hem de ileride aydınlatmayı tek başına kesebilmenizi sağlıyor.',
        ],
      },
      {
        h: 'Topraklama avize montajında gerekli mi?',
        p: [
          'Doğrudan cevap: metal gövdeli avize ve spot armatürlerinde topraklama varsa bağlanmalıdır; yoksa armatür gövdesi bir arıza anında gerilimli kalabilir. Eski binalarda tavan kutusuna topraklama hattı çekilmemiş olabilir; bu durumda armatürü olduğu gibi monte etmek yerine durumu müşteriye açıkça anlatıyoruz.',
          'Topraklaması olmayan bir hatta illa avize takılamaz anlamına gelmiyor; ama metal gövdeli ve özellikle banyo, mutfak gibi ıslak alana yakın armatürlerde bu noktayı atlamıyoruz.',
        ],
      },
      {
        h: 'Montaj sırasında sık yaptığımız küçük düzeltmeler',
        p: [
          'Gevşek klemens yerine vidalı veya yaylı bağlantı elemanı kullanmak, kabloyu tavan kutusunun içine düzgün toplamak, ağır avizelerde kancayı tavana değil doğrudan yapıya sabitlemek gibi küçük ama önemli ayrıntılar var. Bunları atlayan bir montaj, bir süre sonra avizenin sarkması veya bağlantının gevşeyip ısınmasıyla sonuçlanabilir.',
          'Şerit LED ve spot karışık kullanılan tavanlarda ayrıca bir trafo/sürücü hesabı gerekiyor; yanlış seçilen sürücü hem ışığın titremesine hem de erken bozulmasına yol açıyor.',
        ],
      },
      {
        h: "Keçiören'de avize ve spot montajını nasıl yapıyoruz?",
        p: [
          "Mr Volt olarak önce tavan kutusunu ve besleme hattını kontrol ediyor, gerekiyorsa aydınlatma sigortasını ayırıyoruz. Sonra armatürü güvenli ve düzgün biçimde sabitleyip topraklama bağlantısını kontrol ederek teslim ediyoruz. Keçiören'in Etlik, Kalaba, Aktepe, Ayvalı ve Bağlum tarafında bu işlere sık gidiyoruz; eski bina olsun yeni olsun aynı titizlikle çalışıyoruz.",
          'Sadece armatür asmak isteyenler için montaj kısa sürüyor; ama hat veya pano tarafında bir eksik görürsek bunu mutlaka söylüyoruz, çünkü güzel bir avizenin altında zayıf bir bağlantı bırakmak işi yarım bırakmak olur.',
        ],
      },
    ],
    faq: [
      { q: "Keçiören'de eski bir apartmanda avize taktırmak tehlikeli mi?", a: "Kendi başına tehlikeli değildir; ama tavan kutusu ve kablo kontrol edilmeden ağır bir avize veya çok sayıda spot eklenirse bağlantı zamanla ısınabilir. Montajdan önce kısa bir kontrol bu riski ortadan kaldırır." },
      { q: 'Spot sayısı arttıkça sigorta neden daha sık atıyor?', a: 'Aydınlatma hattı sınırlı bir yük taşır; spot sayısı arttığında o hat zorlanabilir. Eski panoda aydınlatma ve priz aynı sigortadaysa bu daha sık yaşanır, ayrı hat çekmek kalıcı çözümdür.' },
      { q: 'Metal gövdeli avizede topraklama yoksa ne olur?', a: 'Bir arıza anında armatür gövdesi gerilimli kalabilir. Tavan kutusunda topraklama varsa bağlanmalı, yoksa durumu değerlendirip gerekirse hattı tamamlamak gerekir.' },
      { q: 'Şerit LED için her sürücü uygun mu?', a: 'Değil; yanlış seçilen sürücü ışığın titremesine ve erken arızaya yol açar. LED gücüne ve uzunluğuna uygun sürücü seçmek gerekir.' },
    ],
    related: [
      { label: 'Aydınlatma ve Avize', href: '/hizmetler/aydinlatma-avize' },
      { label: 'Keçiören Elektrikçi', href: '/hizmet-bolgeleri/kecioren' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: 'Sigorta Neden Atar? Sık Atan Sigortada Ne Yapmalı?', href: '/rehber/sigorta-neden-atar-ne-yapmali' },
    ],
  },
  {
    slug: 'serit-led-spot-aydinlatma-mamak',
    title: "Mamak'ta Şerit LED ve Spot Aydınlatma: Sürücü Seçimi Neden Ömrü Belirliyor?",
    description:
      "Mamak'ta şerit LED ve spot montajında sürücü (trafo) gücü yanlış seçilirse ışık erken bozulur ya da titrer. Sahadan doğru seçim ve kablo kesiti anlatımı. Mr Volt: 0506 254 76 78.",
    keyword: 'Mamak elektrikçi',
    date: '2026-10-09',
    readingMin: 5,
    excerpt:
      "Mamak'ta şerit LED ve spot aydınlatma çağrılarının çoğunda asıl sorun armatürde değil, yanlış seçilmiş sürücüde çıkıyor. Doğru güç hesabını ve sık yapılan hataları sahadan anlattık.",
    intro:
      "Mamak'ta Abidinpaşa ve Gülveren tarafındaki evlerde son dönemde en çok aldığımız iş değişti: artık avize değil, tavan arası şerit LED ve salon spotları isteniyor. Güzel bir iş ama göründüğünden hassas; yanlış sürücü ya da kalın kesilmemiş bir hesap, altı ay içinde ışığı titreten ya da tamamen söndüren bir soruna dönüşüyor. Mamak elektrikçi olarak şunu baştan söylüyoruz: şerit LED'de göze en çok dokunan parça armatür değil, görünmeyen sürücüdür.",
    sections: [
      {
        h: 'Şerit LED sürücüsü (trafo) neden bu kadar önemli?',
        p: [
          'Şerit LED 220V ile değil, genelde 12V ya da 24V doğru akımla çalışır; bu dönüşümü sürücü yapar. Sürücünün gücü (watt) şeride göre az seçilirse cihaz sürekli sınırda çalışır, ısınır ve beklenenden çok önce bozulur. Fazla büyük seçilmesi doğrudan tehlikeli değildir ama israf ve bazen titreme sebebidir.',
          'Doğru hesap basittir: şeridin metre başına çektiği watt, toplam metre ile çarpılır, üstüne yüzde yirmi kadar pay bırakılır. Bir Gülveren\'deki salonda bu hesabı atlayıp hazır bir sürücü takılmıştı; üç ay sonra ışık titremeye başlamıştı, çünkü sürücü gerçek yükün sınırında zorlanıyordu.',
        ],
      },
      {
        h: 'Spot montajında kablo kesiti ve sigorta grubu',
        p: [
          'Birden fazla spot aynı hatta toplandığında o hattın yükü artar; eski Mamak apartmanlarında aydınlatma hattı genelde ince kesitle ve tek sigortadan çekilmiştir. Altı yedi spotu bu hatta eklemek, sigortanın sık atmasına ya da kablonun ısınmasına yol açabilir.',
          'Biz önce o hattın hangi sigortadan beslendiğine ve kesitine bakıyoruz. Yetersizse spotları ayrı bir aydınlatma hattına alıyoruz; bu hem daha güvenli oluyor hem de ileride tek bir anahtardan tüm aydınlatmayı yönetmeyi kolaylaştırıyor.',
        ],
      },
      {
        h: 'Sahada en sık gördüğümüz üç hata',
        p: [
          'Birincisi, tek bir sürücüye gereğinden uzun şerit bağlamak; şeridin uçlarındaki ışık belli belirsiz kısılır, bu gerilim düşümünün işaretidir. İkincisi, sürücüyü asma tavan içine havasız bir yere sıkıştırmak; sürücüler ısındıkça ömrünü kaybeder, hafif havalanan bir yere konmalı.',
          'Üçüncüsü, şerit bağlantılarını lehimsiz, sadece konektörle bırakıp üstünü kapatmak; zamanla temas gevşer ve şeridin bir kısmı sönük kalır. Bunların hiçbiri büyük işler değil ama montaj sırasında atlanınca sonradan tekrar söküp düzeltmek daha çok zaman alıyor.',
        ],
      },
      {
        h: "Mamak'ta şerit LED ve spot montajını nasıl yapıyoruz?",
        p: [
          "Önce aydınlatacağınız alanı ve istediğiniz parlaklığı konuşup şerit tipine göre doğru sürücüyü hesaplıyoruz; spot tarafında ise besleme hattını ve sigorta grubunu kontrol ediyoruz. Mamak'ın Abidinpaşa, Tuzluçayır, Natoyolu ve Gülveren tarafında bu işlere sık gidiyoruz; keşif sonrası net fiyatı söyleyip iş öyle başlıyor.",
          'Montaj bittiğinde şeridi en az yarım saat çalışır durumda bırakıp ısınma ve titreme kontrolü yapıyoruz. Bu küçük test, altı ay sonra geri dönüp aynı işe bakmamızı önlüyor.',
        ],
      },
    ],
    faq: [
      { q: 'Şerit LED neden zamanla sönük bir bölge bırakıyor?', a: 'Genelde gerilim düşümü ya da gevşeyen bir konektördür. Şeridin uzunluğuna uygun sürücü ve lehimli bağlantı bu sorunu çözer.' },
      { q: 'Sürücüyü asma tavan içine koymak sakıncalı mı?', a: 'Tamamen havasız, kapalı bir cepte sıcaklık birikir ve sürücünün ömrünü kısaltır. Hafif hava alan bir noktaya yerleştirmek daha sağlıklıdır.' },
      { q: 'Altı spotu eski aydınlatma hattına ekleyebilir miyim?', a: 'Hattın kesiti ve sigortası yeterliyse evet; değilse sigorta sık atar. Önce o hattı kontrol edip gerekirse ayrı hat öneriyoruz.' },
      { q: 'Mamak\'ta şerit LED montajı ne kadar sürer?', a: 'Standart bir salon için genelde aynı gün bitiyor; hesap ve sürücü seçimi önceden yapıldığında montaj kısa sürüyor.' },
    ],
    related: [
      { label: 'Aydınlatma ve Avize', href: '/hizmetler/aydinlatma-avize' },
      { label: 'Mamak Elektrikçi', href: '/hizmet-bolgeleri/mamak' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: "Keçiören'de Avize ve Spot Montajı", href: '/rehber/avize-spot-montaji-kecioren-eski-bina' },
    ],
  },
  {
    slug: 'torekent-kisin-elektrikli-isitici-sigorta-atiyor',
    title: 'Törekent’te Kışın Elektrikli Isıtıcı Sigortayı Attırıyorsa: Hangi Priz, Kaç Watt?',
    description:
      'Sincan Törekent’te kış gelince elektrikli ısıtıcı açılınca sigorta mı atıyor? Watt hesabı, uzatma kablosu tehlikesi ve doğru priz seçimi usta anlatımıyla. Mr Volt: 0506 254 76 78.',
    keyword: 'Törekent elektrikçi',
    date: '2026-10-09',
    readingMin: 5,
    excerpt:
      'Törekent’te ekim sonu gelince telefonumuz değişir: “Isıtıcıyı açınca sigorta atıyor.” Çoğu zaman ısıtıcı da sigorta da sağlamdır; sorun, aynı hatta toplanan yüktür. Basit bir watt hesabıyla nedenini anlattık.',
    intro:
      'Sincan Törekent’te havalar soğumaya başlayınca gelen çağrıların konusu da değişiyor. Yazın klima, kışın elektrikli ısıtıcı. Bloklarda doğalgaz olsa bile çocuk odasına, banyoya ya da kombinin yetmediği köşe odaya bir ısıtıcı ekleniyor. Akşam saatinde ısıtıcı açılıyor, kettle çalışıyor, çamaşır makinesi dönüyor ve sigorta iniyor. Yirmi sekiz yıldır bu işi yapıyoruz, bu sahneyi her kış yeniden görüyoruz. Nedenini ve doğru kullanımı Törekent’teki evlerden örneklerle anlatalım.',
    sections: [
      {
        h: 'Bir ısıtıcı kaç amper çeker?',
        p: [
          'Kabaca hesap şu: ısıtıcının watt değerini 230’a bölün, çektiği akımı bulursunuz. 2000 watt’lık bir ısıtıcı yaklaşık 9 amper, 2500 watt’lık bir ısıtıcı yaklaşık 11 amper çeker. Evlerde priz hatları genelde 16 amperlik sigortayla korunur.',
          'Yani tek bir ısıtıcı bir priz hattının gücünün yarısından fazlasını tek başına kullanır. Aynı hatta ikinci bir ısıtıcı ya da bir kettle eklendiğinde toplam 16 amperi geçer ve sigorta görevini yapıp hattı keser. Sigorta atıyorsa bozuk değildir, kabloyu koruyordur.',
        ],
      },
      {
        h: 'Aynı odada iki ısıtıcı neden sorun çıkarır?',
        p: [
          'Bir odadaki prizler çoğu zaman aynı sigortadan beslenir. Bazen yan odanın prizleri de aynı hattadır. İki ısıtıcıyı aynı odaya koyduğunuzda büyük ihtimalle ikisini de aynı hatta yüklemiş olursunuz.',
          'Geçen kış Törekent’te bir dairede salon ve yatak odasındaki iki ısıtıcı aynı sigortaya bağlı çıktı. Ev sahibi sigortayı üç kez değiştirmiş, her seferinde “bu da bozuk” demiş. Sigortaların hepsi sağlamdı. Isıtıcılardan birini başka bir hattaki prize aldık, sorun bitti. Panonuzdaki sigortaların hangi odayı beslediğini bilmiyorsanız, gelince birlikte etiketleyelim.',
        ],
      },
      {
        h: 'Isıtıcı uzatma kablosuna takılır mı?',
        p: [
          'Takılmamalı. Isıtıcı, saatlerce yüksek akım çeken bir cihazdır. İnce kablolu, ucuz bir uzatmada kablo ve fiş ısınır; üstü halıyla örtülüyse ısı dağılamaz. Uzatma sigortayı attırmayabilir ama kendi içinde ısınarak erimeye başlar. En tehlikelisi de budur.',
          'Isıtıcıyı doğrudan duvar prizine takın. Priz uzaksa kalıcı çözüm uzatma değil, o noktaya yeni bir priz çekmektir. Prize takılı fişe birkaç dakika sonra elinizi sürün; ılık olması normaldir, eli yakacak kadar sıcaksa priz ya da fiş temas yapmıyordur, o prizi kullanmayın.',
        ],
      },
      {
        h: 'Priz ısınıyorsa sorun ısıtıcıda mı?',
        p: [
          'Çoğu zaman değil. Priz içindeki yay zamanla gevşer, fişi tam kavramaz. Temas yüzeyi küçülünce aynı akım daha küçük bir alandan geçer ve orası ısınır. Prizin kapağında sararma, kararma ya da plastik kokusu görüyorsanız o priz değişmeli.',
          'Törekent’teki bloklarda yıllardır aynı prize her kış ısıtıcı takılan evlerde bunu sık görüyoruz. Prizi değiştirirken arkasındaki kablo uçlarına da bakıyoruz; ısınmış ve sertleşmiş uçları kesip temiz yerden yeniden bağlıyoruz.',
        ],
      },
      {
        h: 'Kalıcı çözüm ne?',
        p: [
          'Isıtıcıyı sürekli kullandığınız bir oda varsa o odaya kendi sigortası olan ayrı bir priz hattı çekmek en sağlıklı yoldur. Bu hem sigorta atmasını bitirir hem de kabloyu sınırda çalışmaktan kurtarır. Çocuk odası ve banyo için ayrıca kaçak akım rölesinin çalıştığını test etmenizi öneririz.',
          'Mr Volt olarak Törekent dahil Sincan’ın tüm mahallelerine ve Ankara geneline aynı gün geliyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 254 76 78’den ulaşabilirsiniz. Önce panoyu ve hattı ölçüyor, keşif sonrası net fiyatı söylüyor, onayınızla işe başlıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Isıtıcıyı açınca sigorta atıyor, sigorta mı bozuk?',
        a: 'Genelde hayır. Aynı hatta ısıtıcıyla birlikte başka yüksek güçlü cihazlar çalışıyordur. Isıtıcıyı başka bir hattaki prize alın; yine atıyorsa bizi arayın.',
      },
      {
        q: 'Uzatma kablosuyla ısıtıcı kullanmak tehlikeli mi?',
        a: 'Evet. Uzun süre yüksek akım çeken ısıtıcı ince bir uzatmada kabloyu ve fişi ısıtır. Isıtıcıyı doğrudan duvar prizine takın.',
      },
      {
        q: 'Törekent’e akşam gelir misiniz?',
        a: 'Geliriz. 23:00’e kadar çağrı alıyoruz; kışın akşam saatlerindeki sigorta şikayetlerine aynı gün bakıyoruz.',
      },
      {
        q: 'Isıtıcı için ayrı hat çekmek zor bir iş mi?',
        a: 'Çoğu dairede mevcut borulardan ya da kanal içinden aynı gün çekilebiliyor. Panoya ve güzergaha bakıp işe başlamadan söylüyoruz.',
      },
    ],
    related: [
      { label: 'Sincan Elektrikçi', href: '/hizmet-bolgeleri/sincan' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: 'Priz ve Anahtar', href: '/hizmetler/priz-anahtar' },
      { label: 'Sigorta Neden Atar? Sık Atan Sigortada Ne Yapmalı?', href: '/rehber/sigorta-neden-atar-ne-yapmali' },
    ],
  },
  {
    slug: 'sincan-fatih-eski-ev-priz-anahtar-degisimi',
    title: 'Sincan Fatih’te Eski Evlerde Priz ve Anahtar: Basit Değişim mi, Hat Sorunu mu?',
    description:
      'Sincan Fatih Mahallesi’ndeki eski evlerde sallanan priz, çıtırtı yapan anahtar ve kararmış kapak ne anlatır? Ne zaman sadece değişim, ne zaman hat tamiri gerekir? Mr Volt: 0506 254 76 78.',
    keyword: 'Sincan Fatih elektrikçi',
    date: '2026-10-09',
    readingMin: 5,
    excerpt:
      'Fatih’te eski bir evde priz sallanıyor, anahtara basınca çıtırtı geliyor. Çoğu zaman yarım saatlik bir değişim; ama bazen kapağın arkasında daha büyük bir hikaye var. Farkı nasıl anladığımızı anlattık.',
    intro:
      'Sincan Fatih Mahallesi’nde bahçeli müstakil evler ve yıllar önce yapılmış toplu konutlar var. Bu evlerden gelen çağrıların önemli kısmı büyük arızalar değil, küçük ama can sıkıcı şeyler: duvarda sallanan bir priz, basınca çıtırdayan bir anahtar, kapağı kararmış bir mutfak prizi. Ev sahipleri genelde “sadece değiştirelim” diyor. Çoğu zaman haklılar. Ama yirmi sekiz yıllık tecrübemizle söyleyebiliriz ki, bazen o küçük belirti kapağın arkasındaki yorgun bir hattın ilk işaretidir.',
    sections: [
      {
        h: 'Sallanan priz neden tehlikeli?',
        p: [
          'Sallanan priz, duvardaki kasaya düzgün oturmamış ya da vidaları boşalmış prizdir. Fişi her takıp çıkardığınızda içerideki kablo uçları da oynar. Uç oynadıkça bağlantı gevşer, gevşek bağlantı ısınır.',
          'Fatih’teki eski evlerde kasa çoğu zaman yıllar içinde kırılmış ya da sıva dökülmüş oluyor. Prizi yeniden sabitlemek için önce kasayı tamir ediyoruz; aksi halde yeni priz de birkaç ayda yine sallanır.',
        ],
      },
      {
        h: 'Anahtara basınca çıtırtı geliyorsa ne demek?',
        p: [
          'Çıtırtı, anahtarın içinde ya da arkasındaki bağlantıda küçük bir ark oluştuğunu gösterir. Anahtarın kontakları aşınmış olabilir, bu durumda değişim yeterlidir. Ama ses anahtara dokunmadan da geliyorsa ya da lamba titriyorsa sorun bağlantı uçlarındadır.',
          'Bu sesi alışkanlık haline getirmeyin. Geçen kış Fatih’te bir evde koridor anahtarının çıtırtısına aylarca alışılmıştı. Kapağı açtığımızda arkadaki kablonun yalıtımı kömürleşmişti. Değişim yerine o noktadaki hattı yeniledik.',
        ],
      },
      {
        h: 'Kapağı açınca neye bakıyoruz?',
        p: [
          'Bir prizi ya da anahtarı söktüğümüzde ilk baktığımız şey kablo uçlarıdır. Uçlar parlak ve yalıtım esnekse sadece priz ya da anahtar değişir, iş yarım saatte biter. Uçlar kararmış, yalıtım sertleşip kırılıyorsa ucu kesip temiz bakırdan yeniden bağlarız.',
          'Kablo duvarın içinde de sertleşmiş, eğince çatlıyorsa iş değişir. Bu, hattın yıllarca ısındığını gösterir ve o hattın tamamen yenilenmesi gerekir. Bunu kapağı açmadan bilmek mümkün değil; bu yüzden telefonda “sadece priz değişimi” diye kesin fiyat vermiyoruz, önce bakıyoruz.',
        ],
      },
      {
        h: 'Eski evlerde topraksız priz meselesi',
        p: [
          'Fatih’teki eski evlerin bir kısmında prizlerde toprak hattı yok. Priz yeni görünse bile arkasında sadece iki kablo bağlı olabilir. Çamaşır makinesi, fırın ve şofben gibi metal gövdeli cihazlarda bu bir güvenlik açığıdır.',
          'Prizi değiştirirken toprak hattı olup olmadığını ölçüyoruz. Hat yoksa bunu size söylüyor, en azından ıslak hacimlerdeki ve metal gövdeli cihazların prizleri için çözüm öneriyoruz. Topraksız bir hatta topraklı priz takmak, prizi güvenli yapmaz; bunu bilmek önemli.',
        ],
      },
      {
        h: 'Ne zaman değişim, ne zaman hat tamiri?',
        p: [
          'Kısaca şöyle ayırıyoruz: tek bir prizde ya da anahtarda sorun var, kablo uçları sağlamsa değişim yeterli. Aynı odada birkaç noktada ısınma, kararma ya da çıtırtı varsa sorun o hattın kendisindedir. Bütün evde benzer belirtiler varsa tesisatın genel durumuna bakmak gerekir.',
          'Mr Volt olarak Sincan Fatih dahil Ankara genelinde aynı gün geliyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 254 76 78’den ulaşabilirsiniz. Önce kapağı açıp gösteriyor, keşif sonrası net fiyatı söylüyor, onayınızla işe başlıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Sallanan prizi kendim sıkabilir miyim?',
        a: 'Sigortayı indirmeden prize müdahale etmeyin. Kasa kırıksa vida sıkmak çözmez, priz birkaç ayda yine sallanır. Bakmamız daha doğru olur.',
      },
      {
        q: 'Anahtar ısınıyor, tehlikeli mi?',
        a: 'Evet, ısınan anahtar arkasında gevşek bir bağlantı olduğunu gösterir. O lambayı kullanmayın, sigortasını indirin ve bizi arayın.',
      },
      {
        q: 'Sincan Fatih’e ne kadar sürede geliyorsunuz?',
        a: 'Sincan’a aynı gün geliyoruz. Aradığınızda o anki konumumuza göre net süre söylüyoruz.',
      },
      {
        q: 'Bütün prizleri değiştirmek tesisatı yenilemek demek mi?',
        a: 'Hayır. Priz değişimi sadece uçtaki parçayı yeniler. Duvar içindeki kablo yorgunsa sorun devam eder; ikisini ayırmak için hattı ölçüp bakmak gerekir.',
      },
    ],
    related: [
      { label: 'Sincan Elektrikçi', href: '/hizmet-bolgeleri/sincan' },
      { label: 'Priz ve Anahtar', href: '/hizmetler/priz-anahtar' },
      { label: 'Elektrik Tesisatı', href: '/hizmetler/elektrik-tesisati' },
      { label: 'Priz Isınması ve Nötr Hattı Kopması', href: '/rehber/priz-isinmasi-notr-hatti-kopmasi-yenimahalle' },
    ],
  },
  {
    slug: 'etimesgut-yatak-odasi-cocuk-odasi-aydinlatma',
    title: 'Etimesgut’ta Yatak Odası ve Çocuk Odası Aydınlatması: Spot, Okuma Lambası, Dimmer',
    description:
      'Etimesgut’ta yatak odası ve çocuk odası için doğru aydınlatma: tavan lambası mı spot mu, yatak başı okuma lambası, vaviyen anahtar, dimmer ve ışık rengi. Mr Volt: 0506 254 76 78.',
    keyword: 'Etimesgut elektrikçi',
    date: '2026-10-16',
    readingMin: 5,
    excerpt:
      'Yatak odasında en sık duyduğumuz şikayet: “Yatınca ışığı kapatmak için kalkmak zorunda kalıyorum.” Çocuk odasında ise ışığın ya çok parlak ya da çok sönük olması. Etimesgut’ta bu odaları nasıl aydınlattığımızı anlattık.',
    intro:
      'Etimesgut’ta yatak odası aydınlatması için çağrıldığımızda çoğu zaman tavanın ortasında tek bir lamba ve kapının yanında tek bir anahtar görüyoruz. Yatmadan önce kitap okuyan, gece kalkan, bebeğini emziren biri için bu düzen yetmiyor. Yirmi sekiz yıldır ev aydınlatması yapıyoruz; yatak odası ve çocuk odası, evin en çok “katman” isteyen odaları. Yani tek ışık değil, ihtiyaca göre yanan birkaç ışık. Nasıl kurduğumuzu anlatalım.',
    sections: [
      {
        h: 'Yatak odasında tavan lambası yeterli mi?',
        p: [
          'Genelde yeterli değil. Tavan lambası odayı toplarken, giyinirken işe yarar ama yatakta okurken ya da gece kalkarken göz alır. Yatak odasında üç ışık öneriyoruz: genel tavan ışığı, yatak başında okuma lambası ve gece için düşük bir ışık.',
          'Tavan ışığında spot isteyenler artıyor. Yatak odasında spotları yatağın tam üstüne değil, dolap önüne ve oda kenarlarına diziyoruz. Yatarken tavana bakınca gözünüze spot vurmasın.',
        ],
      },
      {
        h: 'Yataktan kalkmadan ışığı kapatmak için ne yapılır?',
        p: [
          'Vaviyen bağlantı. Tavan lambasını hem kapının yanından hem yatak başından açıp kapatabildiğiniz bir anahtar düzeni. Kapı yanındaki anahtardan yatak başına ek bir hat çekiyoruz; yatağın iki yanına ayrı ayrı da yapılabiliyor.',
          'Bu işi boya ve badana öncesinde yapmak en temizi. Badanası yeni bir odada da yapılır; kabloyu süpürgelik ya da kanal içinden götürerek kırımı en aza indiriyoruz.',
        ],
      },
      {
        h: 'Yatak başı okuma lambası nasıl olmalı?',
        p: [
          'Okuma lambası ışığı kitaba vermeli, yanınızda yatanın yüzüne değil. Bu yüzden yönlendirilebilir duvar aplikleri ya da dar açılı küçük spotlar öneriyoruz. Her iki taraf kendi anahtarından yakmalı.',
          'Apliklerin yeri yatak başlığına göre belirlenir. Yatak gelmeden aplik yeri açılırsa sonra başlıkla çakışabiliyor. Yatağın ölçüsünü ve yerini önceden bilmek işimizi kolaylaştırıyor.',
        ],
      },
      {
        h: 'Dimmer ve ışık rengi',
        p: [
          'Yatak odası ve çocuk odasında dimmer, yani ışığı kısabilen anahtar çok işe yarar. Akşam saatlerinde ışığı kısmak uykuya geçişi kolaylaştırır. Ama LED lambalar her dimmerle uyumlu değil; hem lambanın hem dimmerin LED için uygun olduğundan emin oluyoruz, yoksa ışık titrer.',
          'Bu odalarda sıcak beyaz, 2700–3000K öneriyoruz. Beyaz ve soğuk ışık akşam saatlerinde göz yorar ve uykuyu kaçırır.',
        ],
      },
      {
        h: 'Çocuk odasında nelere dikkat ediyoruz?',
        p: [
          'Çocuk odasında güvenlik önce gelir. Prizler çocuk korumalı, yani kapaklı ya da perdeli olmalı. Yere yakın prizlere gece lambası takılacaksa ısınmayan, sağlam bir model seçilmeli. Masa lambası ve oyuncak şarjları için masanın yanına yeterli priz koyuyoruz ki uzatma kablosu dolaşmasın.',
          'Gece ışığını çocuğun yüzüne vurmayacak bir noktaya, yerden alçak bir yere koyuyoruz. Tavan ışığı ise dimmerli olursa hem oyun saatinde hem uyku saatinde aynı lamba iş görür.',
        ],
      },
      {
        h: 'Etimesgut’ta nasıl çalışıyoruz?',
        p: [
          'Odayı görüp yatak, dolap ve masanın yerine göre ışık noktalarını sizinle birlikte belirliyoruz. Mevcut anahtar ve buat yerlerinden yararlanarak kırımı en aza indiriyoruz.',
          'Mr Volt olarak Etimesgut dahil Ankara genelinde aynı gün geliyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 254 76 78’den ulaşabilirsiniz. Keşif sonrası net fiyatı söylüyor, onayınızla işe başlıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Yatak başına anahtar eklemek için duvar kırmak gerekir mi?',
        a: 'Çoğu zaman az bir kırım ya da süpürgelik ve kanal içinden geçişle çözülüyor. Boya öncesi yapılırsa iz hiç kalmıyor.',
      },
      {
        q: 'LED lamba dimmerle titriyor, neden?',
        a: 'Lamba ya da dimmer LED uyumlu değildir. Kutusunda kısılabilir yazan LED ve LED uyumlu dimmer birlikte kullanılmalı.',
      },
      {
        q: 'Çocuk odasına hangi priz takılmalı?',
        a: 'Çocuk korumalı, perdeli ya da kapaklı prizler. Özellikle yere yakın prizlerde bunu mutlaka öneriyoruz.',
      },
      {
        q: 'Etimesgut’a ne kadar sürede geliyorsunuz?',
        a: 'Aynı gün geliyoruz. Aradığınızda o anki konumumuza göre net süre söylüyoruz.',
      },
    ],
    related: [
      { label: 'Etimesgut Elektrikçi', href: '/hizmet-bolgeleri/etimesgut' },
      { label: 'Aydınlatma ve Avize', href: '/hizmetler/aydinlatma-avize' },
      { label: 'Priz ve Anahtar', href: '/hizmetler/priz-anahtar' },
      { label: "Keçiören'de Avize ve Spot Montajı", href: '/rehber/avize-spot-montaji-kecioren-eski-bina' },
    ],
  },
  {
    slug: 'sincan-asma-tavan-kartonpiyer-gizli-serit-led',
    title: 'Sincan’da Asma Tavan ve Kartonpiyerde Gizli Şerit LED: Noktalanma, Isı ve Doğru Döşeme',
    description:
      'Sincan’da asma tavan ve kartonpiyer içine gizli şerit LED döşerken ışığın noktalanması, ısınma, köşe dönüşleri ve sürücü yeri. Usta anlatımıyla. Mr Volt: 0506 254 76 78.',
    keyword: 'Sincan elektrikçi',
    date: '2026-10-16',
    readingMin: 5,
    excerpt:
      'Kartonpiyerin içinden tavana vuran gizli LED, salonu bir anda değiştiriyor. Ama ışık nokta nokta görünüyorsa, köşelerde kararıyorsa ya da bir yıl dolmadan sönmeye başlıyorsa döşeme yanlış yapılmıştır. Sincan’da nasıl yaptığımızı anlattık.',
    intro:
      'Sincan’da salon ve yatak odası yenileyenlerin en çok istediği şeylerden biri gizli tavan aydınlatması. Kartonpiyerin ya da asma tavanın kenarındaki boşluktan tavana yansıyan yumuşak bir ışık. Doğru yapılınca çok güzel duruyor. Yanlış yapılınca da tavanda nokta nokta ışık lekeleri, köşelerde karanlık boşluklar ve birkaç ay sonra sönen parçalar çıkıyor. Yirmi sekiz yıllık tecrübemizle bu işin nerede bozulduğunu anlatalım.',
    sections: [
      {
        h: 'Gizli LED’de ışık neden nokta nokta görünür?',
        p: [
          'İki sebebi var: şeritteki LED’lerin seyrek olması ve şeridin tavana çok yakın durması. Metre başına az LED olan ucuz şeritlerde her LED ayrı bir nokta olarak görünür. Şerit tavana ya da kartonpiyerin iç yüzeyine çok yakınsa ışığın yayılacak mesafesi kalmaz.',
          'Biz gizli aydınlatmada sık dizilimli ya da COB tipi şerit kullanıyoruz. COB şeritte ışık tek bir çizgi gibi görünür, noktalanma olmaz. Şeridi de tavana doğrudan değil, açılı bir profile ya da kartonpiyerin içinde tavandan biraz uzağa yerleştiriyoruz.',
        ],
      },
      {
        h: 'Şerit LED neden erken söner?',
        p: [
          'Isı. Kartonpiyerin içi kapalı ve havasız bir alan. Şerit doğrudan alçıya yapıştırılırsa ısısını atamaz, LED’ler birer birer kararır. Alüminyum profil burada ısı dağıtıcı görevi görüyor, ömrü ciddi şekilde uzatıyor.',
          'İkinci sebep sürücü. Gücü şeride göre az seçilmiş bir sürücü sürekli sınırda çalışır ve ısınır. Mamak’ta anlattığımız sürücü hesabı burada da geçerli: şeridin toplam çekişi hesaplanır, üstüne pay bırakılır.',
        ],
      },
      {
        h: 'Köşelerde ışık neden kopar?',
        p: [
          'Şerit köşede keskin bükülürse ya kırılır ya da köşede LED kalmaz, ışık kopar. Köşe dönüşlerini şeridi kesip ek kablo ya da köşe konnektörüyle yapıyoruz. Ek yerleri lehimli ve sağlam olmalı; geçmeli ucuz konnektörler zamanla temassızlık yapar ve şeridin bir kısmı söner.',
          'Uzun salonlarda şeridi tek uçtan beslemek de sona doğru ışığın azalmasına yol açar. 24 voltluk şerit kullanıyor, gerekirse şeridi birkaç noktadan besliyoruz.',
        ],
      },
      {
        h: 'Sürücü nereye konur?',
        p: [
          'Sürücü değişebilir bir parçadır, bu yüzden kapalı bir alçının içine gömülmez. Asma tavanda bir servis kapağı açıyor ya da sürücüyü yakındaki bir dolabın içine koyuyoruz. Böylece yıllar sonra sürücü değişecekse tavanı kırmak gerekmiyor.',
          'Kartonpiyer yapılacaksa bizi ustası çalışmaya başlamadan çağırmanız en doğrusu. Kablo ve sürücü yeri kartonpiyer kapanmadan hazır olursa iş hem temiz hem hızlı oluyor.',
        ],
      },
      {
        h: 'Renk ve kumanda seçimi',
        p: [
          'Gizli tavan aydınlatmasında sıcak beyaz, 3000K civarı en çok tercih edilen ve en dinlendirici olanı. Renk değiştiren RGB şerit isteyenler de oluyor; o zaman ayrı bir kumanda modülü ve uygun sürücü gerekiyor.',
          'Gizli LED’i tavan avizesinden ayrı bir anahtara bağlıyoruz. Akşam sadece gizli ışıkla oturmak, bu aydınlatmanın en çok kullanılan hali. Kısılabilir olsun isteniyorsa şerit LED’e uygun dimmer ekliyoruz.',
        ],
      },
      {
        h: 'Sincan’da nasıl çalışıyoruz?',
        p: [
          'Salonu görüp kartonpiyer ya da asma tavan planına göre şerit tipini, sürücü yerini ve kablo güzergahını belirliyoruz. Tavan ustasıyla aynı gün çalışabiliyoruz.',
          'Mr Volt olarak Sincan’ın tüm mahallelerine ve Ankara geneline aynı gün geliyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 254 76 78’den ulaşabilirsiniz. Keşif sonrası net fiyatı söylüyor, onayınızla işe başlıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Gizli LED’de ışık nokta nokta görünüyor, düzelir mi?',
        a: 'Şerit seyrek dizilimliyse ya da tavana çok yakınsa düzelmez. Sık dizilimli veya COB şerit ve doğru profille yeniden döşemek gerekir.',
      },
      {
        q: 'Kartonpiyer yapıldıktan sonra LED döşenebilir mi?',
        a: 'Kartonpiyerin içinde şerit için boşluk bırakıldıysa evet. Sürücü ve kablo için yine de ulaşılabilir bir nokta gerekir; yerinde bakıp söylüyoruz.',
      },
      {
        q: 'Şeridin bir bölümü söndü, tamamı mı değişmeli?',
        a: 'Çoğu zaman hayır. Sönen bölüm kesilip yenisiyle değiştirilebilir. Ama sorun ısı ya da sürücüyse onu da çözmeden yapılan değişim kısa sürede tekrar eder.',
      },
      {
        q: 'Sincan’a aynı gün gelir misiniz?',
        a: 'Evet. Sincan’ın tüm mahallelerine aynı gün geliyoruz; montaj işlerini tavan ustasıyla birlikte planlayabiliyoruz.',
      },
    ],
    related: [
      { label: 'Sincan Elektrikçi', href: '/hizmet-bolgeleri/sincan' },
      { label: 'Aydınlatma ve Avize', href: '/hizmetler/aydinlatma-avize' },
      { label: 'Elektrik Tesisatı', href: '/hizmetler/elektrik-tesisati' },
      { label: "Mamak'ta Şerit LED ve Spot: Sürücü Seçimi", href: '/rehber/serit-led-spot-aydinlatma-mamak' },
    ],
  },
  {
    slug: 'batikent-elektrik-faturasi-yukselten-kacaklar',
    title: 'Batıkent’te Elektrik Faturası Neden Birden Yükselir? Görünmeyen Kaçaklar',
    description:
      'Batıkent’te kullanım değişmediği halde fatura artıyorsa sebebi genelde küçük ama sürekli bir elektrik kaçağıdır. Hangi cihazlar, hangi hatlar sayacı boşuna döndürür? Mr Volt: 0506 254 76 78.',
    keyword: 'Batıkent elektrikçi',
    date: '2026-10-16',
    readingMin: 5,
    excerpt:
      'Evde yaşam tarzı değişmediği halde fatura iki ay üst üste artmışsa, çoğu zaman gözle görülmeyen küçük bir kaçak sayacı fazladan döndürüyordur. Batıkent’te bu tip çağrılarda neye baktığımızı anlattık.',
    intro:
      'Batıkent’te “geçen ay aynı şeyleri kullandık, fatura yine de arttı” diye arayan epey müşterimiz oluyor. Kaçak akım rölesi atmıyorsa insan içini rahat tutuyor ama röle atmaması kaçak yok demek değildir; küçük bir kaçak röleyi tetiklemeden de sayacı döndürmeye devam edebilir. Yirmi sekiz yıldır bu işi yapan biri olarak söyleyeyim: fatura artışının arkasında çoğu zaman tek bir büyük arıza değil, fark edilmeyen küçük bir sürekli tüketim vardır.',
    sections: [
      {
        h: 'Röle atmıyor ama yine de kaçak olabilir mi?',
        p: [
          'Evet, olabilir. Ev tipi kaçak akım rölesi genelde 30 miliamperin üstündeki farkı yakalar. Bundan daha küçük, örneğin birkaç miliamperlik sabit bir kaçak röleyi hiç tetiklemez ama yirmi dört saat kesintisiz çalışır ve ay sonunda sayaca ciddi bir fark olarak yansır.',
          'Batıkent’teki eski sitelerde bodrum kolon hattında ya da dış cepheye yakın nemli bir borunun içinden geçen kabloda bunun gibi küçük ve sabit kaçaklara sık rastlıyoruz. Röle sessiz kalınca kimse şüphelenmiyor, oysa pens ampermetreyle baktığımızda hat hiç boşta değil.',
        ],
      },
      {
        h: 'Sayacı en çok hangi cihazlar boşuna döndürür?',
        p: [
          'En başta eskimiş su ısıtıcıları ve şofbenler gelir; içindeki rezistans gövdeye temas etmeye başladığında hem küçük bir kaçak hem de gereksiz bir ısı kaybı oluşur, cihaz suyu ısıtmak için normalden uzun çalışır. İkinci sırada eski buzdolapları var; kompresörü yorgun bir buzdolabı günün büyük kısmında çalışır durumda kalır ve bunu kimse fark etmez çünkü ses hafiftir.',
          'Üçüncü sırada ise kullanılmadığı halde prizde unutulan şarj cihazları, eski tip trafolu cihazlar ve bekleme modunda sürekli güç çeken eski televizyon-uydu alıcısı ikilileri geliyor. Tek başına küçük görünse de Batıkent’teki bir dairede dört beş böyle cihaz toplandığında ay sonunda fark edilir bir tutara dönüşüyor.',
        ],
      },
      {
        h: 'Kaçağı kendiniz nasıl fark edersiniz?',
        p: [
          'En basit yöntem şu: evdeki bütün cihazları kapatıp prizden çekin, sayacın diskini ya da dijital göstergesini izleyin. Hiçbir şey çalışmıyorken sayaç hâlâ hareket ediyorsa, bir yerde sürekli bir tüketim ya da kaçak var demektir. Sonra sigortaları tek tek kaldırıp hangi hatta sayaç durduğunu görerek şüpheyi daraltabilirsiniz.',
          'Bodrum katı, kolon hattı ya da dış aydınlatma gibi ortak kullanılan hatlarda bu testi apartman yönetimiyle birlikte yapmak gerekebilir; tek daireye ait olmayan bir kaçak bazen tüm binanın ortak gider faturasına yansıyor.',
        ],
      },
      {
        h: 'Eski tesisatın faturaya etkisi',
        p: [
          'Batıkent’in yetmişli seksenli yıllarda yapılmış bloklarında kablo yalıtımı yıllar içinde sertleşip çatlıyor; görünürde bir arıza yokmuş gibi dursa da bu tip yorgun yalıtımdan küçük sızıntı akımları geçebilir. Ayrıca gevşemiş bir klemens ya da nemli bir buat da benzer şekilde sürekli küçük bir kayba yol açar; bu kayıp ısı olarak değil doğrudan tüketim olarak sayaca yansır.',
          'Bu yüzden fatura artışında ilk bakılacak yer sadece cihazlar değil, panonun ve ana hatların genel durumudur. Ölçüm yapmadan “şu cihaz içiyordur” demek çoğu zaman yanıltıcı olur.',
        ],
      },
      {
        h: 'Batıkent’te bu tür çağrılarda ne yapıyoruz?',
        p: [
          'Önce sayacı ve panoyu birlikte izleyerek genel bir kaçak var mı yok mu belirliyoruz. Varsa hatları tek tek ayırıp pens ampermetreyle hangi grupta olduğunu buluyoruz; sonra o gruptaki cihazları ve bağlantı noktalarını kontrol ediyoruz. Kaynak bir cihazsa söylüyoruz, bir hatsa o bölümü tamir edip yeniden ölçerek kaçağın bittiğini gösteriyoruz.',
          'Mr Volt olarak Batıkent dahil Yenimahalle’nin tüm mahallelerine ve Ankara geneline aynı gün geliyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 254 76 78’den ulaşabilirsiniz. Önce ölçüyor, keşif sonrası net fiyatı söylüyor, onayınızla işe başlıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kaçak akım rölem hiç atmıyor, yine de kaçak olabilir mi?',
        a: 'Evet. Röle genelde 30 mA üstü farkı yakalar; bundan küçük sabit bir kaçak röleyi tetiklemeden sayacı sürekli döndürebilir.',
      },
      {
        q: 'Fatura artışının kaçaktan mı yoksa cihazdan mı geldiğini nasıl anlarım?',
        a: 'Tüm cihazları kapatıp sayacı izleyin. Hiçbir şey çalışmazken sayaç hareket ediyorsa bir yerde sürekli bir tüketim ya da kaçak vardır.',
      },
      {
        q: 'Eski buzdolabı gerçekten faturayı bu kadar etkiler mi?',
        a: 'Yorgun bir kompresör günün büyük kısmında çalışır durumda kalabilir. Tek başına küçük gibi dursa da ay sonunda fark edilir bir tutara dönüşür.',
      },
      {
        q: 'Batıkent’e ne zaman gelebilirsiniz?',
        a: 'Aynı gün geliyoruz. Aradığınızda o anki konumumuza göre net süre söylüyoruz.',
      },
    ],
    related: [
      { label: 'Yenimahalle Elektrikçi', href: '/hizmet-bolgeleri/yenimahalle' },
      { label: 'Kaçak Akım Rölesi hizmeti', href: '/hizmetler/kacak-akim-rolesi' },
      { label: 'Elektrik Arıza Tespiti', href: '/hizmetler/elektrik-ariza-tespiti' },
      { label: 'Priz Isınması ve Nötr Hattı Kopması', href: '/rehber/priz-isinmasi-notr-hatti-kopmasi-yenimahalle' },
    ],
  },
  {
    slug: 'cankaya-ana-salter-arizasi-elektriksiz-kalma',
    title: 'Çankaya’da Ana Şalter Arızası: Tüm Daire Neden Birden Elektriksiz Kalır?',
    description:
      'Çankaya’da dairenin tüm sigortaları kalkıkken elektrik yoksa sorun genelde ana şalterdedir. Ana şalterle kendi panonuz arasındaki fark ve doğru çözüm. Mr Volt: 0506 254 76 78.',
    keyword: 'Çankaya elektrikçi',
    date: '2026-10-30',
    readingMin: 5,
    excerpt:
      'Kendi panonuzdaki sigortaların hepsi kalkık ama elektrik yine yoksa, aranan arıza genelde kendi tesisatınızda değil, dairenin ya da katın beslendiği ana şalterdedir. Çankaya’dan sahadan anlattık.',
    intro:
      'Çankaya’da aldığımız çağrıların bir kısmı tek bir prizle ilgili değil, dairenin tamamıyla ilgili oluyor: ışık, buzdolabı, kombi, hepsi birden gidiyor. Ev sahibi önce kendi panosuna bakıyor, sigortaların hepsi kalkık görünüyor ama elektrik yine yok. Böyle durumlarda sorun çoğu zaman kendi sigortanızda değil, dairenin ya da katın beslendiği ana şalterdedir. Yıllardır bu tip çağrılara giden biri olarak ana şalterle kendi panonuzdaki sigortanın farkını ve bu arızada neyin yapılıp neyin yapılamayacağını anlatayım.',
    sections: [
      {
        h: 'Ana şalter nedir, kendi sigortanızdan farkı ne?',
        p: [
          'Kendi panonuzdaki sigortalar (otomatlar) her biri bir hattı, örneğin mutfak prizlerini ya da salon aydınlatmasını korur. Ana şalter ise bunların hepsinden önce gelir; dairenin ya da bazı binalarda katın tüm yükünü taşıyan, genelde 25, 32 veya 40 amperlik daha büyük bir kesicidir. Siz kendi panonuzu görürsünüz ama ana şalter çoğu zaman kat koridorundaki ya da apartman girişindeki ortak panodadır.',
          'Ana şalter attığında dairenizdeki hiçbir sigorta kalkmamış görünür, çünkü onlar hiç devreye giremez; akım zaten daha yukarıdan kesilmiştir. Komşunuzun ışıkları yanarken sizinkiler sönükse ve kendi panonuzda her şey normal duruyorsa, aranacak yer kendi tesisatınız değil, o ortak şalterdir.',
        ],
      },
      {
        h: 'Ana şalter neden atar?',
        p: [
          'En sık sebep aşırı yüktür. Kızılay ve Bahçelievler gibi eski yapılarda ana şalter, o dönemin ihtiyacına göre seçilmiştir; bugün klima, şofben ve fırın aynı anda çalıştığında dairenin toplam çekişi o eski kapasiteyi aşabilir. Her bir hat kendi sigortasında rahat görünse de toplamda ana şalterin sınırını zorlar ve o şalter atar.',
          'İkinci sebep, şalterin kendi içindeki bir arızadır. Yıllar içinde kontak noktaları gevşer, temas yüzeyi küçülür ve orası ısınarak şalteri termik olarak attırır. Bazı ana şalterler kaçak akım korumasıyla birlikte gelir; bu tipte dairenin herhangi bir yerindeki küçük bir kaçak da ana şalteri attırabilir, bu yüzden "benim sigortam atmadı" demek kaçak olmadığı anlamına gelmez.',
        ],
      },
      {
        h: 'Mühürlü sigorta ile ana şalteri karıştırmayın',
        p: [
          'Sayaç girişindeki, üzerinde dağıtım şirketinin mührü bulunan sigortaya biz dokunamayız; onu açmak ya da değiştirmek dağıtım şirketinin işidir, mühür koparılırsa sorumluluk sizde kalır. Bu, kat ya da daire panosundaki ana şalterden ayrı bir şeydir; o ortak pano içindeki şalteri inceleyip gerekirse değiştirmek elektrikçinin görevidir.',
          'Sahada bu ikisini ayırt edemeyen çok müşteri oluyor. Mühürlü sigorta sürekli atıyorsa önce dağıtım şirketine bildirmeniz gerekir; biz yine de o hattaki yükü ve kaçağı ölçüp sonucu size ve gerekirse ilgili şirkete net biçimde söyleriz.',
        ],
      },
      {
        h: 'Ana şalter arızasında ne yapıyoruz?',
        p: [
          'Önce dairenin toplam çekişini pens ampermetreyle ölçüyor, ana şalterin gerçekten kapasitesinin üstünde mi çalıştığını yoksa kendi içinde bir arıza mı olduğunu ayırıyoruz. Şalterin gövdesine ve bağlantı vidalarına dokunarak ısınma olup olmadığına, kontakların kararıp kararmadığına bakıyoruz; ısınmış bir şalter genelde kendini belli eder.',
          'Sebep kapasite yetersizliğiyse yükü hatlar arasında yeniden dengeliyor ya da uygun amperli bir şalterle değiştirmeyi öneriyoruz; sebep şalterin kendi arızasıysa doğrudan değişim yapıp test ederek teslim ediyoruz. Ortak panoda yapılan her değişiklikte diğer dairelerin elektriğini kesmeden ilerlemeye özen gösteriyoruz.',
        ],
      },
      {
        h: 'Çankaya’da bu arızalarda nasıl çalışıyoruz?',
        p: [
          'Kızılay, Bahçelievler, Ayrancı, Dikmen ve Birlik tarafındaki eski apartmanlarda bu tip çağrılara sık gidiyoruz; ortak panonun nerede olduğunu, hangi dairelerin hangi şalterden beslendiğini genelde kapıcı ya da yönetici biliyor, önce onu öğreniyoruz. Ölçümü yapıp sonucu anlattıktan sonra, onayınızla işe başlıyoruz.',
          'Mr Volt olarak Çankaya dahil Ankara genelinde aynı gün geliyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 254 76 78’den ulaşabilirsiniz. Önce ölçüyor, keşif sonrası net fiyatı söylüyor, onayınızla işe başlıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ana şalter attı, kendim kaldırabilir miyim?',
        a: 'Bir kez deneyebilirsiniz; tekrar atmıyorsa geçici bir yüklenmeydi. Kalktıktan kısa süre sonra yine atıyorsa zorlamayın, ölçüm yaptırmak gerekir.',
      },
      {
        q: 'Mühürlü sigorta sürekli atıyorsa ne yapmalıyım?',
        a: 'Mührü koparmadan dağıtım şirketine bildirmeniz gerekir. Biz hattı ölçüp sebebi netleştirip hem size hem gerekirse ilgili şirkete açık biçimde anlatabiliriz.',
      },
      {
        q: 'Ana şalter ile kendi dairemdeki sigorta arasındaki fark ne?',
        a: 'Kendi sigortanız tek bir hattı korur; ana şalter dairenin ya da katın tamamını besler ve ondan önce gelir. Ana şalter attığında kendi panonuzdaki sigortalar hiç devreye girmemiş görünür.',
      },
      {
        q: 'Çankaya’ya ne kadar sürede gelebilirsiniz?',
        a: 'Aynı gün geliyoruz. Aradığınızda o anki konumumuza göre net süre söylüyoruz.',
      },
    ],
    related: [
      { label: 'Çankaya Elektrikçi', href: '/hizmet-bolgeleri/cankaya' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: 'Elektrik Arıza Tespiti', href: '/hizmetler/elektrik-ariza-tespiti' },
      { label: 'Sigorta Neden Atar? Sık Atan Sigortada Ne Yapmalı?', href: '/rehber/sigorta-neden-atar-ne-yapmali' },
    ],
  },
  {
    slug: 'kahramankazan-jenerator-ups-kis-kesintisi',
    title: 'Kahramankazan’da Kış Kesintilerinde Jeneratör mü, UPS mü? Doğru Seçim ve Güvenli Bağlantı',
    description:
      'Kahramankazan’da kış aylarında elektrik kesintisi uzarsa kombi, su pompası ve dondurucu için jeneratör mü UPS mü gerekir? Doğru seçim, güvenli bağlantı ve ATF şalteri. Mr Volt: 0506 254 76 78.',
    keyword: 'Kahramankazan elektrikçi',
    date: '2026-11-06',
    readingMin: 6,
    excerpt:
      'Kahramankazan’da şebeke kesintisi şehir merkezine göre daha sık ve daha uzun sürüyor. Kombinin pompası durduğunda, dondurucu saatlerce elektriksiz kaldığında jeneratör mü yoksa UPS mü işe yarar, sahadan anlattık.',
    intro:
      'Kazan merkez ve çevresindeki müşterilerimizden kışın en çok duyduğumuz şikâyet, kesintinin şehir içine göre daha uzun sürmesi. Kısa bir kesinti aydınlatma için sorun olmaz ama kombi pompasının durması, su tesisatının donması ya da dondurucudaki yiyeceğin bozulması gibi dertler büyütüyor. Bu yazıda jeneratör ile UPS’in nerede işe yaradığını ve bir eve ya da işyerine nasıl güvenle bağlandığını anlatıyoruz.',
    sections: [
      {
        h: 'UPS mi, jeneratör mü: hangisi hangi işi görür?',
        p: [
          'UPS, kesinti anında saniyenin bir parçasında devreye giren ama sınırlı güç ve süre veren bir akü sistemidir; kombi kartı, modem, router ya da bir bilgisayarı birkaç dakika veya en fazla bir-iki saat ayakta tutar. Jeneratör ise yakıtla çalışan, çok daha yüksek güç verebilen ama devreye girene kadar birkaç saniye-dakika gecikmesi olan bir sistemdir; evin tamamını ya da ağır cihazları (su pompası, ısıtıcı, derin dondurucu) uzun süre besleyebilir.',
          'Kazan merkez tarafında kısa ve sık kesintisi olan evlere genelde kombi ve modem için küçük bir UPS öneriyoruz; kesinti saatler sürüyorsa ya da su pompası, kuyu motoru gibi yüksek güçlü bir cihaz varsa UPS yetmez, jeneratör gerekir. İkisi birbirinin yerine geçmez, çoğu zaman ikisi bir arada en doğru çözüm oluyor.',
        ],
      },
      {
        h: 'Jeneratörü doğrudan prize takmak neden risklidir?',
        p: [
          'Jeneratörü uzatma kablosuyla prizden eve vermek hem sizi hem şebekeyi riske atar; şebeke geri geldiği anda jeneratörün ürettiği gerilimle şehir hattının gerilimi çakışabilir, bu da jeneratöre, evdeki cihazlara ya da hattı tamir etmeye çalışan bir ekibe zarar verebilir. Bunun doğru çözümü ATF (otomatik transfer şalteri) ya da el ile çevrilen bir geçiş şalteridir; bu şalter şebeke ile jeneratörü aynı anda hiçbir zaman panoya bağlamaz.',
          'Fatih ve Çakırlar taraflarında kurulum yaptığımız evlerde panoya bu geçiş şalterini ekliyor, jeneratörün hangi hatları besleyeceğini (ısıtma, aydınlatma, pompa gibi öncelikli devreleri) birlikte belirliyoruz. Jeneratör evin tüm yükünü kaldıramayabileceği için öncelikli hatları ayırmak, kesinti anında gerçekten işinize yarayacak bir kurulum sağlar.',
        ],
      },
      {
        h: 'Jeneratörün topraklaması neden önemli?',
        p: [
          'Jeneratör de bir elektrik kaynağı olduğu için, tıpkı şebeke gibi doğru topraklanmalı ve mümkünse kaçak akım korumasından geçirilmelidir; topraksız çalışan bir jeneratör, bir arıza anında gövdesinde ya da beslediği cihazlarda tehlikeli gerilim bırakabilir. Saray tarafında bir müşterimizin kendi taktığı küçük jeneratörde bu eksikti, kontrol ettiğimizde gövdede kaçak voltaj ölçtük.',
          'Kurulumda jeneratörün gövde topraklamasını binanın topraklamasına bağlıyor, ardından yükü vermeden önce ölçümle kontrol ediyoruz. Bu adımı atlamak, kesinti anında can güvenliğini riske atan en sık hatalardan biri.',
        ],
      },
      {
        h: 'Hangi cihazları önceliklendirmeli?',
        p: [
          'Bir evin tüm yükünü karşılayacak büyüklükte jeneratör almak hem maliyetli hem de genelde gereksizdir; kombi pompası, birkaç aydınlatma hattı, buzdolabı-dondurucu ve varsa su pompası öncelikli devreler olarak ayrılıp panoda ayrı bir hatta toplanabilir. Orhaniye tarafında bu şekilde kurduğumuz bir sistemde küçük bir jeneratör, kesinti boyunca evin gerçekten gerekli olan kısmını sorunsuz besliyor.',
          'Elektronik kartı hassas olan kombiler için ayrıca küçük bir UPS eklemek, jeneratörün devreye girişindeki o kısa gecikmede kartın ani kapanıp açılmasını önler; bu iki katmanlı çözüm, kombiyi hem uzun kesintiye hem de ani geçişlere karşı korur.',
        ],
      },
      {
        h: 'Kahramankazan’da kurulumu nasıl yapıyoruz?',
        p: [
          'Önce evin ya da işyerinin hangi cihazları gerçekten öncelikli olduğunu sizinle netleştiriyor, mevcut panoyu ve topraklamayı kontrol ediyoruz. Ardından güce uygun geçiş şalterini (ATF ya da elle çevrilen tip) panoya ekliyor, jeneratörün topraklamasını ölçerek doğruluyor ve son olarak gerçek bir kesinti simülasyonuyla geçişi test ederek teslim ediyoruz.',
          'Mr Volt olarak Kahramankazan’a kadar geliyor, yolun uzunluğu yüzünden işi tek seferde ve tam bitirmeye özen gösteriyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 254 76 78’den ulaşabilir, önce ölçüp keşif sonrası net fiyatı söyleriz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kahramankazan’da jeneratör kurulumuna geliyor musunuz?',
        a: 'Evet, geliyoruz. Yol biraz uzun olduğu için randevuyu önceden netleştirip tek seferde tam kurulumu bitiriyoruz.',
      },
      {
        q: 'Jeneratörü kendim prize takıp evi besleyebilir miyim?',
        a: 'Önermiyoruz; şebeke geri geldiğinde gerilim çakışması cihazlara ve ekiplere zarar verebilir. Panoya ATF ya da el ile çevrilen geçiş şalteri eklemek doğru ve güvenli olan yöntemdir.',
      },
      {
        q: 'Kombim için UPS mi jeneratör mü yeterli?',
        a: 'Kesinti kısa sürüyorsa küçük bir UPS kombinin kartını ve pompasını bir süre ayakta tutar. Kesinti saatler sürüyorsa UPS yetmez, jeneratör gerekir; ikisini birlikte kurmak en güvenli çözümdür.',
      },
      {
        q: 'Jeneratörün topraklaması gerçekten gerekli mi?',
        a: 'Gerekli; topraksız çalışan bir jeneratör arıza anında gövdesinde tehlikeli gerilim bırakabilir. Kurulumda topraklamayı binanın topraklamasına bağlayıp ölçümle doğruluyoruz.',
      },
    ],
    related: [
      { label: 'Kahramankazan Elektrikçi', href: '/hizmet-bolgeleri/kahramankazan' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: 'Kaçak Akım Rölesi hizmeti', href: '/hizmetler/kacak-akim-rolesi' },
      { label: 'Törekent’te Kışın Elektrikli Isıtıcı Sigorta Attırıyorsa', href: '/rehber/torekent-kisin-elektrikli-isitici-sigorta-atiyor' },
    ],
  },
  {
    slug: 'sincan-pano-sigorta-tamiri-kalkmayan-sigorta',
    title: 'Sincan’da Pano ve Sigorta Tamiri: Kalkmayan Sigorta, Cızırdayan Pano, Karışık Hatlar',
    description:
      'Sincan’da sigorta kolu kalkmıyor, panodan cızırtı ya da yanık kokusu geliyor veya hangi sigortanın neyi beslediği belli değilse ne yapmalı? Usta anlatıyor. Mr Volt: 0506 254 76 78.',
    keyword: 'Sincan sigorta tamiri',
    date: '2026-11-06',
    readingMin: 6,
    excerpt:
      'Kolu bir türlü kalkmayan sigorta, panonun içinden gelen cızırtı ve hangi sigortanın hangi odaya ait olduğunu kimsenin bilmemesi. Sincan’da pano açtığımız evlerde en sık karşılaştığımız üç durumu ve ne yaptığımızı anlattık.',
    intro:
      'Fatih Mahallesi’nden bir müşterimiz akşam saatinde aradı: salonun sigortası atmış, kolu kaldırıyor, kol elinde geri düşüyor. Üç dört kez denemiş, sonunda kolu parmağıyla yukarıda tutmaya çalışmış. Telefonda ilk söylediğimiz şey "bırakın, zorlamayın" oldu. Kalkmayan bir sigortayı zorla tutmak, o hattaki arızayı kabloya ve panoya taşımak demek. Sincan’da yıllardır pano ve sigorta tamiri yapıyoruz; bu yazıda en sık aldığımız üç çağrıyı ve her birinde gerçekte ne olduğunu usta gözüyle anlatıyoruz.',
    sections: [
      {
        h: 'Sigortanın kolu kalkmıyorsa ne olmuştur?',
        p: [
          'Kısa cevap: sigorta kolu kaldırır kaldırmaz geri düşüyorsa, o hatta o anda bir kısa devre ya da ağır bir kaçak vardır ve sigorta görevini yapıyordur. Daha nadir olarak sigortanın kendi mekanizması bozulmuş olabilir. İkisini ayırmanın kolay bir yolu var.',
          'O sigortanın beslediği odadaki bütün cihazları prizden çekin ve lambaları anahtardan kapatın, sonra kolu bir kez kaldırın. Kalkıyorsa sorun çektiğiniz cihazlardan birindedir. Hâlâ kalkmıyorsa arıza duvarın içindeki hatta ya da sigortanın kendisindedir ve bizim ölçmemiz gerekir. Fatih’teki evde sorun, perdenin arkasında kalan bir uzatma kablosunun ezilip içten kısa devre yapmasıymış; kabloyu atınca sigorta hemen kalktı.',
        ],
      },
      {
        h: 'Panodan cızırtı veya yanık kokusu geliyorsa',
        p: [
          'Kısa cevap: panodan gelen cızırtı, tıkırtı ya da yanık plastik kokusu beklenmemesi gereken bir işarettir. Sebep çoğu zaman bir sigortanın ya da baranın vidasının gevşemesi ve orada küçük kıvılcımlar oluşmasıdır. Ana şalteri indirin ve bekletmeden arayın.',
          'Pınarbaşı’nda açtığımız bir panoda ocak hattının sigortası, arkasındaki baradan yarım tur gevşemişti. Her yemek pişirildiğinde orada küçük bir ark oluyor, bara ve sigortanın tabanı kararmıştı. Böyle durumlarda sadece vidayı sıkmak yetmez; kararmış bara ve sigorta değişir, yanmış kablo ucu kesilir, sonra bütün panonun vidaları tek tek kontrol edilir. Bir vida gevşediyse yanındakiler de gevşemiş olabilir.',
        ],
      },
      {
        h: 'Hangi sigorta neyi besliyor, kimse bilmiyor',
        p: [
          'Kısa cevap: panodaki sigortaların altında etiket yoksa, bir arıza anında hangi sigortayı indireceğinizi bilemez ve çoğu zaman ana şalteri kapatıp evin tamamını karanlıkta bırakırsınız. Bu küçük bir eksiklik gibi görünür ama arıza anında çok vakit kaybettirir.',
          'Sincan’ın eski apartmanlarında, özellikle Atatürk ve Plevne taraflarında, yıllar içinde farklı ustaların ekleme yaptığı panolar çok sık çıkıyor; bir sigorta hem mutfağı hem yatak odasının yarısını besliyor olabiliyor. Tamire gittiğimiz her panoda hatları tek tek indirip kaldırarak hangi sigortanın neyi beslediğini buluyor, altına yazıyoruz. Bir hat mantıksız şekilde bölünmüşse bunu da size söylüyoruz.',
        ],
      },
      {
        h: 'Tamir mi yeter, pano mu yenilenmeli?',
        p: [
          'Kısa cevap: tek tük sigorta arızası ve gevşek bağlantılar tamirle çözülür, panonun tamamını değiştirmek gerekmez. Ama panoda kaçak akım rölesi hiç yoksa, sigortalar eski tip ve parçası bulunmayan modellerse ya da bara ve sigortaların çoğunda yanık izi varsa, yenilemek hem daha güvenli hem uzun vadede daha ucuzdur.',
          'Bu kararı biz vermiyoruz, size gösteriyoruz. Panoyu açtığımızda ne gördüğümüzü, neyin tamirle kurtulacağını, neyin değişmesi gerektiğini anlatıyor ve iki seçeneğin fiyatını ayrı ayrı söylüyoruz. Gereksiz pano satmayı sevmeyiz, ama yanmış bir panoyu da "idare eder" diye kapatmayız.',
        ],
      },
      {
        h: 'Sincan’da pano tamirine nasıl geliyoruz?',
        p: [
          'Telefonda önce hangi sigortanın attığını, kolun kalkıp kalkmadığını ve panoda koku ya da kararma olup olmadığını soruyoruz; bazen arızayı telefonda birlikte çözüyoruz ve gelmemize gerek kalmıyor. Gelmemiz gerekiyorsa aracımızda farklı amperlerde sigorta, kaçak akım rölesi ve bara bulunuyor; çoğu tamiri ilk gelişte bitiriyoruz.',
          'Mr Volt olarak Sincan merkezine, Fatih, Pınarbaşı, Plevne ve Törekent’e aynı gün çıkıyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 254 76 78’den ulaşabilirsiniz; önce ölçüp keşif sonrası net fiyatı söyleriz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Sincan’da sigorta tamirine aynı gün geliyor musunuz?',
        a: 'Evet. Haftanın 7 günü 08:00–23:00 arası çalışıyoruz; sigorta ve pano arızalarına çoğu zaman aynı gün geliyoruz.',
      },
      {
        q: 'Sigortanın kolu kalkmıyor, zorla tutabilir miyim?',
        a: 'Tutmayın. Kol kalkmıyorsa hatta kısa devre ya da ağır bir kaçak vardır. O hattaki cihazları prizden çekip bir kez deneyin, yine kalkmıyorsa bizi arayın.',
      },
      {
        q: 'Panodan yanık kokusu geliyor, sabaha bekleyebilir miyim?',
        a: 'Beklemeyin. Ana şalteri indirip hemen arayın. Gevşek bir bağlantı ısınmaya devam eder ve yangına dönüşebilir.',
      },
      {
        q: 'Pano yenilemek mi, tamir mi daha mantıklı?',
        a: 'Panoyu açtığımızda ikisini de size gösterip fiyatlarını ayrı söylüyoruz. Çoğu zaman tamir yeter; kaçak akım rölesi yoksa ya da bara ve sigortalar yanmışsa yenilemeyi öneriyoruz.',
      },
    ],
    related: [
      { label: 'Sincan Elektrikçi', href: '/hizmet-bolgeleri/sincan' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: 'Elektrik Arıza Tespiti', href: '/hizmetler/elektrik-ariza-tespiti' },
      { label: 'Törekent’te Kışın Elektrikli Isıtıcı Sigorta Attırıyorsa', href: '/rehber/torekent-kisin-elektrikli-isitici-sigorta-atiyor' },
    ],
  },
  {
    slug: 'yenikent-kacak-akim-rolesi-montaji-eski-daire',
    title: 'Yenikent’te Kaçak Akım Rölesi Montajı: Rölesiz Eski Daire, Tip A Röle ve Hat Ayırma',
    description:
      'Yenikent’te panosunda kaçak akım rölesi olmayan eski dairelere röle montajı. Tek röle mi iki röle mi, AC tipi mi A tipi mi, takınca neden atar? Usta anlatıyor. Mr Volt: 0506 254 76 78.',
    keyword: 'Yenikent kaçak akım rölesi montajı',
    date: '2026-11-06',
    readingMin: 6,
    excerpt:
      'Yenikent’teki eski dairelerin bir kısmında panoda hâlâ kaçak akım rölesi yok. Sonradan röle taktırmak isteyenlere hangi röleyi, kaç tane ve nereye taktığımızı sahadan anlattık.',
    intro:
      'Menderes Mahallesi’nde yeni taşınan genç bir çift aradı. Bebekleri olacakmış, evi baştan kontrol ettirmek istiyorlar. Panoyu açtık: dört otomat sigorta, bir ana şalter, kaçak akım rölesi yok. Daire doksanların sonunda yapılmış, o günden beri panoya kimse dokunmamış. Yenikent’te bu tabloyla hâlâ sık karşılaşıyoruz. Kaçak akım rölesi bir evde olabilecek en ucuz ve en önemli koruma; bu yazıda rölesiz bir daireye sonradan röle takarken nelere dikkat ettiğimizi anlatıyoruz.',
    sections: [
      {
        h: 'Panoda test butonlu şalter yoksa eviniz korumasız mı?',
        p: [
          'Kısa cevap: sigortalar evinizi aşırı yüke ve kısa devreye karşı korur, ama çarpılmaya karşı korumaz. Kaçak akım rölesi, panoda üzerinde "T" ya da "Test" yazan bir butonu olan şalterdir. Panonuzda bu yoksa, ıslak elle bozuk bir prize dokunduğunuzda sizi kesecek hiçbir şey yok demektir.',
          'Panonuza bakıp emin olamıyorsanız bize fotoğrafını gönderin, rölenin olup olmadığını hemen söyleriz. Yenikent’in 29 Ekim ve Fevzi Çakmak taraflarındaki eski dairelerde röle hiç olmayan panolar da var, sonradan takılmış ama 300 mA olduğu için insanı korumayan röleler de.',
        ],
      },
      {
        h: 'Tek röle mi, iki röle mi?',
        p: [
          'Kısa cevap: küçük bir dairede bütün evi tek bir 30 mA röle korur ve bu yeterlidir. Ama tek rölede banyodaki küçük bir kaçak bile evin tamamını karanlıkta bırakır. Bu yüzden imkân varsa ıslak hacimleri (banyo, mutfak, çamaşır makinesi) bir röleye, odaları ve aydınlatmayı başka bir röleye almayı öneriyoruz.',
          'Menderes’teki evde panoda yer vardı, iki röle taktık: biri banyo, mutfak ve çamaşır makinesi hattına, diğeri oda prizleri ile aydınlatmaya. Gece banyoda bir kaçak olursa sadece o bölüm düşüyor; koridorun ve odaların ışığı yanmaya devam ediyor. Bebekli bir evde gece karanlıkta kalmamak küçük bir konfor değil.',
        ],
      },
      {
        h: 'AC tipi mi, A tipi mi?',
        p: [
          'Kısa cevap: piyasadaki en yaygın ve ucuz röle AC tipidir. Ama bugün evlerde inverterli klima, çamaşır ve bulaşık makinesi, indüksiyon ocak gibi elektronik devreli cihazlar var; bunların kaçak akımı her zaman AC tipinin tam algılayacağı şekilde olmayabilir. Bu cihazların bulunduğu hatlarda A tipi röle daha güvenlidir.',
          'A tipi röle biraz daha pahalıdır ama fark büyük değildir. Montajda hangi hatta hangi cihazların olduğuna bakıp öneriyoruz. Yalnızca aydınlatma ve sıradan prizlerin olduğu bir hatta AC tipi yeterli olabilir; çamaşır makinesi ve klimanın olduğu hatta A tipini tercih ediyoruz.',
        ],
      },
      {
        h: 'Röle takılınca hemen atıyorsa',
        p: [
          'Kısa cevap: yıllarca rölesiz çalışmış bir evde röle takıldığı gün atıyorsa, çoğu zaman röle bozuk değildir; evde zaten var olan ama o güne kadar kimsenin fark etmediği bir kaçağı ilk kez yakalamıştır. Bunu bir arıza değil, rölenin işini yapması olarak görmek gerekir.',
          'Bu yüzden röleyi takmadan önce hatları megerle ölçüyoruz. Bir hatta kaçak çıkarsa önce onu buluyoruz; çoğu zaman nemli bir banyo prizi, eski bir şofben bağlantısı ya da balkona çıkan bir lamba hattı oluyor. Panoda nötrler karışık bağlanmışsa onları da hat hat ayırıyoruz. Röle ancak hatlar temizken düzgün çalışır, takıp giderseniz ertesi gün "röle sürekli atıyor" diye geri çağrılırsınız.',
        ],
      },
      {
        h: 'Yenikent’te kaçak akım rölesi montajına nasıl geliyoruz?',
        p: [
          'Telefonda panonuzun fotoğrafını ister ya da birkaç soruyla durumu anlarız. Aracımızda 30 mA AC ve A tipi röleler bulunur; hat ölçümü, montaj ve test çoğu zaman tek gelişte biter. Montajdan sonra test butonuna basarak rölenin attığını size gösteriyor, ayda bir kez sizin de basmanızı rica ediyoruz.',
          'Mr Volt olarak Menderes, 29 Ekim, Fevzi Çakmak ve Ahi Evran başta olmak üzere Yenikent’in tamamına aynı gün çıkıyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 254 76 78’den ulaşabilirsiniz; fiyatı yerinde ölçtükten sonra net söyleriz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Yenikent’te kaçak akım rölesi montajı ne kadar sürer?',
        a: 'Hatlar temizse ölçüm, montaj ve test yaklaşık bir saat sürer. Bir hatta kaçak çıkarsa onu bulmak için biraz daha zaman gerekir.',
      },
      {
        q: 'Eski panoma kaçak akım rölesi eklenebilir mi?',
        a: 'Çoğu panoya eklenir. Panoda yer yoksa ya da pano çok eskiyse rölenin sığacağı küçük bir ek kutu ya da pano yenileme öneriyoruz.',
      },
      {
        q: 'AC tipi röle yeterli mi?',
        a: 'Aydınlatma ve sıradan prizler için çoğu zaman yeterli. İnverterli klima, çamaşır makinesi ve indüksiyon ocak gibi cihazların hattında A tipi röleyi öneriyoruz.',
      },
      {
        q: 'Röleyi taktırdım, ertesi gün atmaya başladı, neden?',
        a: 'Büyük ihtimalle evde daha önce fark edilmemiş bir kaçak vardı ve röle onu yakaladı. Hatları ölçüp kaçağın yerini buluyoruz, röleyi değiştirmek gerekmez.',
      },
    ],
    related: [
      { label: 'Yenikent Elektrikçi', href: '/hizmet-bolgeleri/yenikent' },
      { label: 'Kaçak Akım Rölesi hizmeti', href: '/hizmetler/kacak-akim-rolesi' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: 'Kaçak Akım Rölesi Neden Atar?', href: '/rehber/kacak-akim-rolesi-neden-atar' },
    ],
  },
  {
    slug: 'aksam-pazar-gunu-elektrikci-nasil-bulunur',
    title: 'Akşam Saatinde ya da Pazar Günü Elektrikçi Nasıl Bulunur, Ne Sorulur?',
    description:
      "Akşam ya da pazar günü elektrik arızası patlak verince kimi aramalı, telefonda ne sorulmalı? Hangi arıza beklemez, hangisi sabaha bırakılır. Mr Volt: 0506 254 76 78.",
    keyword: 'akşam elektrikçi Ankara',
    date: '2026-11-13',
    readingMin: 5,
    excerpt:
      'Arızalar nedense hep akşam yemeği saatinde ya da pazar günü patlıyor. Telefonu açtığınızda doğru soruları sorarsanız, gelen ekip kapıdan içeri girmeden önce yarı yarıya ne olduğunu biliyor olur.',
    intro:
      "Yirmi sekiz yıldır bu telefonlara cevap veriyoruz ve bir şey hiç değişmedi: elektrik arızası mesai saatinde değil, akşam yemeği hazırlanırken ya da pazar öğleden sonra ortaya çıkar. Herkes evde, fırın açık, çamaşır makinesi dönüyor, biri de ışığı yakmaya çalışıyor; tam o an bir şey gider. Telefonu elinize aldığınızda panikle değil, birkaç soruyla aramaya başlarsanız hem kendiniz rahatlarsınız hem de gelen ekip ne taşıyacağını bilerek yola çıkar.",
    sections: [
      {
        h: 'Arızalar neden akşam ve hafta sonu daha çok patlıyor?',
        p: [
          'Bunun büyülü bir tarafı yok, sadece yük meselesi. Gündüz evde kimse yokken sadece buzdolabı çalışır; akşam olunca fırın, çamaşır makinesi, televizyon, şarj aletleri, ısıtıcı hepsi aynı anda devreye girer. Zaten sınırda çalışan bir hat ya da yıllardır gevşek duran bir bağlantı, bu ek yükü gördüğü an pes eder.',
          'Pazar günü de benzer bir sebepten yoğun geçiyor: insanlar evde, temizlik yapılıyor, yemek pişiyor, çocuklar televizyon ya da oyun konsolu açıyor. Hafta içi fark edilmeyen bir ısınma ya da sık atan sigorta, herkesin evde olduğu günlerde daha belirgin hale geliyor.',
        ],
      },
      {
        h: 'Telefonda sorduğumuz sorular boşuna değil',
        p: [
          'Aradığınızda "elektrik gitti" demek bize çok şey söylemiyor; ama şu sorulara cevap verirseniz işimiz kolaylaşıyor: Evin hepsi mi yoksa bir odası mı etkilendi? Panodaki sigorta ya da kaçak akım rölesi düşmüş mü, yoksa hepsi kalkık dururken elektrik yine yok mu? Bir koku, kıvılcım ya da çıtırtı var mıydı? Bu üç sorunun cevabı, geleceğimiz ekibin yanına doğru yedek parçayı almasını sağlıyor.',
          'Örneğin geçen ay bir apartmandan gelen çağrıda "sigorta attı, kaldırınca anında yine atıyor" dediler. Bu tek cümle bize kaçak ya da kısa devre ihtimalini düşündürdü; pens ampermetreyi ve yedek sigortaları alıp öyle çıktık, iş tek gelişte bitti.',
        ],
      },
      {
        h: 'Hangi arıza beklemez, hangisi sabaha bırakılabilir?',
        p: [
          'Bir prizden kıvılcım çıkması, yanık kokusu, panoda duman ya da ısrarla atan bir sigorta bekleyecek şeyler değildir; o hattın sigortasını indirin ve hemen arayın. Aynı şekilde cihaza dokununca hafif çarpma hissi de ciddiye alınmalı, bu genelde kaçak akım ya da topraklama sorununun habercisidir.',
          'Buna karşılık tek bir lambanın yanmaması, bir odanın prizinin çalışmaması gibi durumlar genelde o gece elektriksiz uyumak zorunda bırakmaz; sigortayı kontrol edip gerekirse ertesi güne de bırakılabilir. Biz telefonda bu ayrımı birlikte yapıyoruz; aciliyeti siz değil, belirtiler belirliyor.',
        ],
      },
      {
        h: 'Pazar ya da akşam arayınca gerçekten geliniyor mu?',
        p: [
          'Bu konuda dürüst olmak gerekir: her firma her saatte gelmiyor, bazıları sadece "arayın bakalım" diyip sabaha havale ediyor. Biz haftanın yedi günü, sabah 08:00 ile akşam 23:00 arası telefona bakıyoruz; bu saatlerin dışında kalan gerçekten acil bir durum varsa da bunu telefonda konuşup değerlendiriyoruz.',
          'Arama saatinize göre net bir şey söylemek daha doğru: akşam erken saatte arayan çoğu zaman aynı gün, gece yarısına yakın arayan ise ertesi sabah ilk iş olarak kapıda buluyor bizi. Beklenti baştan netleşince kimse boşuna oturup beklemiyor.',
        ],
      },
      {
        h: 'Ekip gelene kadar siz ne yapabilirsiniz?',
        p: [
          'Panoyu bulup sigortaların ve kaçak akım rölesinin (üstünde "T" ya da "Test" yazan şalter) durumuna bakmak işe yarar; röle düşmüşse bir kere kaldırmayı deneyebilirsiniz, hemen tekrar düşüyorsa zorlamayın. Kıvılcım ya da koku varsa o hattın sigortasını indirip dokunmayın, ıslak elle hiçbir prize ya da anahtara yaklaşmayın.',
          'Isıtıcı, soba gibi yüksek güçlü cihazları ayrı prizlere dağıtmak bazen tek başına sorunu geçici olarak hafifletir. Ama bu bir çözüm değil, sadece ekip gelene kadar evin daha güvenli durmasını sağlayan bir ara adımdır.',
        ],
      },
    ],
    faq: [
      { q: 'Pazar günü aradığımda gerçekten geliyor musunuz?', a: 'Evet, haftanın 7 günü 08:00–23:00 arası çağrı alıyoruz. Arızayı kısaca anlatırsanız o anki konumumuza göre ne zaman ulaşabileceğimizi net söylüyoruz.' },
      { q: 'Akşam saat kaçına kadar arayabilirim?', a: '23:00’e kadar telefon açık. Bu saatten sonra gerçekten bekleyemeyecek bir durum varsa onu da telefonda konuşup değerlendiriyoruz.' },
      { q: 'Telefonda arızayı tam çözebiliyor musunuz?', a: 'Bazı küçük arızaları (yanlış takılmış sigorta, basit bir bağlantı) telefonda yönlendirerek çözebiliyoruz. Ama kaçak, kısa devre ya da ısınma şüphesinde yerinde ölçüm gerekir.' },
      { q: 'Akşam ya da pazar gelen ekip fazladan ücret mi alıyor?', a: 'Saatine göre değişen bir ek ücret uygulamıyoruz; yapılacak işi ve ücretini yerinde gördükten sonra net söylüyoruz, onayınız olmadan işe başlamıyoruz.' },
    ],
    related: [
      { label: 'Elektrik Arıza Tespiti', href: '/hizmetler/elektrik-ariza-tespiti' },
      { label: 'Hizmet Bölgeleri', href: '/hizmet-bolgeleri' },
      { label: 'Sigorta Neden Atar? Sık Atan Sigortada Ne Yapmalı?', href: '/rehber/sigorta-neden-atar-ne-yapmali' },
      { label: 'Kaçak Akım Rölesi Neden Atar?', href: '/rehber/kacak-akim-rolesi-neden-atar' },
    ],
  },
  {
    slug: 'pursaklar-eski-ev-topraklama-yok',
    title: "Pursaklar'da Eski Evlerde Topraklama Yok: Nasıl Anlarım, Ne Risk Taşır?",
    description:
      "Pursaklar'daki eski müstakil ve apartman dairelerinde topraklama hattı çoğu zaman hiç çekilmemiş. Bunu nasıl anlarsınız, hangi cihazlar risklidir, çözüm ne. Mr Volt: 0506 254 76 78.",
    keyword: 'Pursaklar elektrikçi',
    date: '2026-11-20',
    readingMin: 6,
    excerpt:
      "Pursaklar Merkez ve çevresindeki 90'lı yıl yapımı evlerin çoğunda priz üç delikli görünür ama üçüncü delik hiçbir yere bağlı değildir. Topraklama yoksa kaçak akım rölesi de tek başına yeterli koruma sağlamaz.",
    intro:
      "Pursaklar'da özellikle Merkez ve Altınova tarafındaki eski müstakil evlerde ve ilk yapılan apartmanlarda bir şeyi sık görüyoruz: priz üç delikli, görünüşte modern, ama o üçüncü delik hiçbir yere gitmiyor. Ev sahibi bunu yıllarca fark etmiyor, çünkü cihazlar çalışıyor, ışık yanıyor, görünürde bir sorun yok. Topraklamanın eksikliği kendini genelde cihaz arızalandığında ya da birinin eline hafif bir çarpma hissettiğinde gösteriyor; o ana kadar sessiz kalan bir risk.",
    sections: [
      {
        h: "Pursaklar'da topraklama neden bu kadar sık eksik?",
        p: [
          "Bölgenin eski yapı stokunun büyük kısmı topraklamanın zorunlu standart haline gelmesinden önce çekilmiş. O dönemde elektrik tesisatı sadece faz ve nötr üzerine kuruluydu, üçüncü bir koruma hattı projelere girmemişti. Sonradan priz değiştirilirken üç delikli modeller takılmış ama arkasındaki topraklama kablosu hiç döşenmemiş, sadece görüntü değişmiş.",
          "Saray ve Karacakaya taraflarında baktığımız bazı evlerde pano tamamen yenilenmiş, modern bir kaçak akım rölesi de takılmış; ama röle bir yere bağlı olmayan toprak hattına güvenemediği için koruması beklenenin altında kalıyor. Panonun yeni olması topraklamanın da yapıldığı anlamına gelmiyor, bunlar birbirinden bağımsız iki iş.",
        ],
      },
      {
        h: "Evimde topraklama var mı, nasıl anlarım?",
        p: [
          "En basit kontrol, bir priz test cihazıyla (avize test kalemi değil, üç ışıklı priz test ünitesi) prize takıp ışıkların hangi kombinasyonda yandığına bakmaktır; topraklama hattı yoksa cihaz bunu net gösterir. Biz yerinde ölçümde ayrıca toprak direncini de ölçüyoruz, çünkü kablo çekilmiş olması yetmez, değerin de uygun aralıkta olması gerekir.",
          "Kendi başına fark edebileceğiniz bir işaret de şu: çamaşır makinesi, bulaşık makinesi gibi metal gövdeli cihazlara dokununca hafif bir karıncalanma ya da ürperti hissetmeniz. Bu, kaçan akımın gövdeye yürüyüp bir çıkış yolu aradığının işaretidir ve topraklama olsa bu akım sizi değil, toprağı bulurdu.",
        ],
      },
      {
        h: "Topraklama olmadan hangi cihazlar gerçekten risk taşır?",
        p: [
          "Metal gövdeli ve yüksek güç çeken her cihaz risk listesinin başında gelir: çamaşır makinesi, bulaşık makinesi, elektrikli fırın, şofben ve kombi. Bu cihazların içinde bir izolasyon zayıflaması olduğunda, kaçan akımın gideceği güvenli bir yol yoksa o akım gövde üzerinden dokunan kişiye geçebilir.",
          "Pursaklar Merkez'de geçen ay baktığımız bir evde şofbenin gövdesi hafif elektriklenmiş, aile bunu aylarca 'statik elektrik' zannetmiş. Ölçtüğümüzde toprak hattının hiç çekilmemiş olduğunu, kaçak akımın gövdede birikip ara sıra boşaldığını gördük; topraklama hattını çekip şofbeni ona bağlayınca sorun tamamen bitti.",
        ],
      },
      {
        h: "Kaçak akım rölesi varsa topraklamaya hâlâ gerek var mı?",
        p: [
          "Kısa cevap evet. Röle, giden ve dönen akım arasındaki dengesizliği yakalayıp hattı kesen bir korumadır ve topraklama olmasa da bir dereceye kadar çalışır; ama asıl görevi kaçan akımı güvenli şekilde toprağa yönlendirmektir. Topraklama yoksa röle bazen gecikir, bazen de kaçağı tam yakalayamaz çünkü akımın gidebileceği düzgün bir yol tanımlı değildir.",
          "İkisi birlikte çalıştığında koruma tam olur: topraklama kaçan akımı güvenli yola yönlendirir, röle de o kaçağı anında fark edip hattı keser. Birini yapıp diğerini atlamak, evde yarım bir güvenlik bırakmak demektir.",
        ],
      },
      {
        h: "Topraklama hattı çekmek ne kadar iş, daire boşaltılır mı?",
        p: [
          "Müstakil evde genelde bahçeye ya da uygun bir noktaya bir toprak elektrotu çakıp ana panoya kadar 16 mm² yeşil-sarı kabloyla bu hattı çekiyoruz; iş genelde bir gün içinde bitiyor. Apartman dairesinde ise bina kolon hattında ortak topraklama varsa daireye o hattan bağlantı almak çoğu zaman yeterli oluyor, ayrıca elektrot çakmaya gerek kalmıyor.",
          "Dairenin tamamen boşaltılması gerekmiyor; priz ve anahtar kapaklarını tek tek açıp hattı döşüyor, iş bitince yerine kapatıyoruz. Toz ve gürültü açısından kısa süren, günlük yaşamı çok bölmeyen bir çalışma.",
        ],
      },
    ],
    faq: [
      { q: "Pursaklar'da eski evlerin çoğunda topraklama yok mu?", a: "Bölgenin eski yapı stokunda bu çok sık görülüyor; priz üç delikli olsa da arkasındaki toprak hattı çoğu zaman hiç çekilmemiş. Yerinde ölçüm yapmadan evinizde olup olmadığını kesin söylemek doğru olmaz." },
      { q: "Topraklama olmadan kaçak akım rölesi işe yaramaz mı?", a: "Tamamen işe yaramaz demek doğru değil ama koruması eksik kalır. Röle kaçağı yakalar, topraklama ise o kaçan akımı güvenli şekilde yönlendirir; ikisi birlikte tam koruma sağlar." },
      { q: "Topraklama yok diye cihazlarım bozulur mu?", a: "Doğrudan cihazı bozmaz ama bir arıza anında gövdeye kaçan akımın gidecek güvenli bir yolu olmadığı için hem cihaz hem de dokunan kişi için risk oluşur." },
      { q: "Apartman dairesinde topraklama çekmek büyük bir iş mi?", a: "Bina kolon hattında ortak topraklama varsa daireye bağlantı almak genelde bir gün içinde biten, dairenin boşaltılmasını gerektirmeyen bir iştir." },
    ],
    related: [
      { label: 'Pursaklar Elektrikçi', href: '/hizmet-bolgeleri/pursaklar' },
      { label: 'Elektrik Tesisatı İşleri', href: '/hizmetler/elektrik-tesisati' },
      { label: 'Kaçak Akım Rölesi hizmeti', href: '/hizmetler/kacak-akim-rolesi' },
      { label: 'Kaçak Akım Rölesi Neden Atar?', href: '/rehber/kacak-akim-rolesi-neden-atar' },
    ],
  },
  {
    slug: 'golbasi-eski-tesisat-yenileme',
    title: "Gölbaşı'da Eski Evlerde Elektrik Tesisatı: Tam Yenileme mi, Kısmi Tamir mı?",
    description:
      "Gölbaşı'nın eski müstakil evlerinde tesisat ne zaman tamamen değişmeli, ne zaman kısmi tamir yeter? Karagedik, Oğulbey ve İncek'ten sahadan örneklerle. Mr Volt: 0506 254 76 78.",
    keyword: 'Gölbaşı elektrikçi',
    date: '2026-11-27',
    readingMin: 6,
    excerpt:
      "Gölbaşı'nda özellikle Karagedik ve Oğulbey tarafındaki eski müstakil evlerde tesisatın ne zaman tamamen yenilenmesi, ne zaman sadece sorunlu kısmın tamir edilmesi gerektiğini sahadan örneklerle anlatıyoruz.",
    intro:
      "Gölbaşı'nda baktığımız evlerin önemli bir kısmı iki uçta toplanıyor: bir yanda İncek tarafının yeni villaları, bir yanda Karagedik ve Oğulbey gibi eski köy dokusundan gelen müstakil evler. İkisinin tesisat ömrü ve sorunları birbirinden çok farklı oluyor. Müşteri çoğu zaman bize “tesisatı baştan mı yapalım, yoksa sorunlu yeri mi düzeltelim” diye soruyor; doğru cevap, evin yaşına, kablo cinsine ve daha önce kaç kez elden geçtiğine bakmadan verilemez.",
    sections: [
      {
        h: "Tesisatı tamamen değiştirmek mi gerekir, kısmi tamir mı yeter?",
        p: [
          "Kısa cevap: tesisatın büyük kısmı tek bir dönemde çekilmişse ve o dönemden beri hiç elden geçmemişse, tek bir noktayı tamir etmek genelde kalıcı çözüm olmuyor. Bir hatta sorun çıkaran yalıtım yorgunluğu, genelde aynı dönemde döşenmiş diğer hatlarda da vardır; sadece henüz belirti vermemiştir.",
          "Buna karşılık tesisat zaten birkaç kez elden geçmiş, kablo kesitleri güncel standartlara yakınsa ve sorun tek bir noktada (mesela nemden etkilenmiş bir priz hattında) toplanıyorsa, o bölgeyi açıp tamir etmek yeterli olur. Her evi aynı kalıba koymuyoruz, önce panoyu ve birkaç örnek hattı açıp durumu görüyoruz.",
        ],
      },
      {
        h: "Tesisatın ömrünü doldurduğunu gösteren belirtiler nelerdir?",
        p: [
          "En net belirti, sigortanın ya da kaçak akım rölesinin belirli bir hatta tekrar tekrar atmasıdır; özellikle hava nemliyken ya da birden fazla cihaz aynı hatta çalışırken. İkinci belirti, priz ve anahtar kapaklarının ısınması ya da hafif kararmasıdır; bu, içeride gevşemiş bir bağlantı veya aşırı yük anlamına gelir.",
          "Üçüncü belirti ise eski tesisatlarda çok sık rastladığımız alüminyum iletkenli kablolardır. Alüminyum zamanla oksitlenip bağlantı noktalarında direnç artışına yol açar; bu da ısınma ve en kötü ihtimalle yangın riski demektir. Panoyu açtığımızda alüminyum kablo görürsek, o hattı öncelik listesine alıyoruz.",
        ],
      },
      {
        h: "Karagedik ve Oğulbey'in eski müstakil evlerinde en sık ne görüyoruz?",
        p: [
          "Bu taraflarda ev genelde yıllar içinde iki üç kez büyütülmüş oluyor; her ek odaya tesisat, var olan hatta bir yerden bağlanarak uzatılmış. Sonuç olarak bir hat üzerinde beklenenden çok daha fazla priz ve cihaz birikmiş oluyor, kablo kesiti ise hâlâ ilk döşendiği günkü ince kesit.",
          "Geçen ay Oğulbey'de baktığımız bir evde mutfak, çamaşır odası ve dışarıdaki su pompası aynı 1,5 mm² hatta bağlıydı; pompa çalışırken mutfakta ışıklar kısılıyordu. Hattı 2,5 mm² ile yeniden çekip pompayı ayrı bir hatta aldığımızda sorun bitti; burada kısmi yenileme yeterli oldu çünkü diğer hatlar sağlamdı.",
        ],
      },
      {
        h: "İncek'teki yeni villalarda tesisat neden daha az sorun çıkarır?",
        p: [
          "İncek tarafındaki villalar genelde güncel standartlara göre projelendirilmiş; kablo kesitleri doğru, pano ayrı devrelere bölünmüş ve topraklama baştan düşünülmüş oluyor. Buradaki çağrılarımız daha çok akıllı ev sistemleri, otomasyon panoları ya da parafudr gibi ek koruma taleplerine yönelik oluyor, tesisatın kendisine değil.",
          "Yine de yeni bir tesisatın sorunsuz kalması, hiç kontrol edilmeyeceği anlamına gelmiyor. Özellikle ani gerilim dalgalanmalarına karşı panoya parafudr konup konmadığını, birkaç yılda bir mutlaka kontrol etmesini öneriyoruz.",
        ],
      },
      {
        h: "Tam yenileme sırasında ev ne kadar karışır, ne kadar sürer?",
        p: [
          "Müstakil bir evde tam tesisat yenileme, oda sayısına göre değişmekle birlikte genelde birkaç güne yayılan bir iş. Duvarlarda kanal açılması gerektiği için sıva ve boya tazelemesi kaçınılmaz oluyor; biz işe başlamadan önce hangi duvarların açılacağını müşteriyle birlikte işaretliyoruz ki sürpriz olmasın.",
          "Kısmi tamirde ise durum çok daha az rahatsız edici; sorunlu hattı taşıyan duvar veya tavan bölümü açılır, kablo değişir, kapatılır. Taşpınar ve Hacılar taraflarında yaptığımız kısmi tamirlerin çoğu bir gün içinde, evin geri kalanı hiç etkilenmeden bitiyor.",
        ],
      },
    ],
    faq: [
      { q: "Gölbaşı'da eski bir evde tesisat ne zaman tamamen değişmeli?", a: "Tesisatın büyük kısmı tek dönemde çekilmiş ve hiç elden geçmemişse, tek noktayı tamir etmek kalıcı çözüm olmaz; o durumda tam yenileme daha doğrudur. Panoyu ve birkaç örnek hattı açıp karar veriyoruz." },
      { q: "Sigorta sık atıyor, bu tesisatın yenilenmesi gerektiği anlamına mı gelir?", a: "Her zaman değil. Bazen tek bir hattın aşırı yüklenmesi ya da nemlenmiş bir noktadır; sebebi ölçmeden tüm tesisatı değiştirmeye gerek olmayabilir." },
      { q: "Tesisat yenileme sırasında duvarlar kırılır mı?", a: "Kablo kanalı duvar veya tavan içinden geçtiği için evet, ilgili bölümler açılır ve iş bitince kapatılır. Hangi duvarların açılacağını işe başlamadan önce birlikte belirliyoruz." },
      { q: "Villa tesisatı ile eski müstakil ev tesisatı aynı mı değerlendirilir?", a: "Hayır. Yeni villalarda kesitler ve pano dağılımı genelde doğru kurulmuş olur, kontrol ve ek koruma öne çıkar; eski müstakil evlerde ise kesit yetersizliği ve alüminyum kablo gibi köklü sorunlar daha sık görülür." },
    ],
    related: [
      { label: 'Gölbaşı Elektrikçi', href: '/hizmet-bolgeleri/golbasi' },
      { label: 'Elektrik Tesisatı İşleri', href: '/hizmetler/elektrik-tesisati' },
      { label: 'Elektrik Arıza Tespiti', href: '/hizmetler/elektrik-ariza-tespiti' },
      { label: "Pursaklar'da Eski Evlerde Topraklama Yok", href: '/rehber/pursaklar-eski-ev-topraklama-yok' },
    ],
  },
  {
    slug: 'yenimahalle-sentepe-sigorta-panosu-yenileme',
    title: "Şentepe'de Eski Sigorta Panosu: Ne Zaman Komple Değişir, Ne Zaman Tek Hat Yeter?",
    description:
      "Yenimahalle'nin Şentepe tarafındaki eski apartmanlarda sigorta panosu ne zaman tamamen değişmeli, ne zaman tek bir hattı tamir etmek yeterli? Sahadan örneklerle. Mr Volt: 0506 254 76 78.",
    keyword: 'Yenimahalle elektrikçi',
    date: '2026-12-04',
    readingMin: 6,
    excerpt:
      "Şentepe'deki eski apartmanlarda sıkça gördüğümüz, porselen sigortalı ya da kapasitesi aşılmış panoların ne zaman komple değişmesi gerektiğini, ne zaman tek bir devrenin tamirinın yettiğini anlatıyoruz.",
    intro:
      "Yenimahalle'de Şentepe tarafına çıktığımız çağrıların çoğu aynı cümleyle başlıyor: \"sigorta sürekli atıyor ama elektrikçi her geldiğinde farklı bir şey söylüyor.\" Sorun genelde sigortanın kendisinde değil, panonun tamamında. 25-30 yıllık apartmanlarda pano o günün ihtiyacına göre kurulmuş, bugünün klima, kombi pompası ve beyaz eşya yüküne göre değil; bu yüzden tek bir sigortayı değiştirmek çoğu zaman belirtiyi gizleyip asıl sorunu saklıyor.",
    sections: [
      {
        h: 'Panoyu komple değiştirmek mi gerekir, tek hattı tamir etmek mı yeter?',
        p: [
          'Kısa cevap: pano eski porselen sigortalıysa ya da içindeki kesici otomatikler orijinal kurulumdan beri hiç büyütülmemişse, tek bir devreyi tamir etmek genelde geçici bir rahatlama olur. Birkaç ay sonra başka bir hat aynı şikayetle gelir, çünkü pano bütün olarak günün yüküne yetmiyordur.',
          'Buna karşılık pano zaten otomatik sigortalıysa, kesitler yakın zamanda yenilenmişse ve arıza tek bir noktada (örneğin mutfak hattında) toplanıyorsa, o devreyi açıp tamir etmek yeterli olur. Biz önce panoyu açıp içindeki sigorta tipini ve kaç gruba bölündüğünü görüyoruz, kararı ona göre veriyoruz.',
        ],
      },
      {
        h: "Şentepe'nin eski apartmanlarında panoyu zorlayan en büyük yük nedir?",
        p: [
          'En çok klima ve kombi sirkülasyon pompası panoyu zorluyor. Bina 90\'lı yıllarda yapılmışken klima diye bir şey yoktu, pano da buna göre tek bir "aydınlatma-priz" grubuyla kurulmuştu; şimdi aynı grup üstüne klima ve kombi pompası da binince grup sürekli aşırı yükten atıyor.',
          'Geçen ay baktığımız bir dairede salon klimasıyla mutfak fırını aynı 16 amperlik sigortaya bağlıydı; ikisi birlikte çalışınca sigorta kalkıyordu. Klima hattını ayrı bir grup olarak panodan beslediğimizde sorun tamamen bitti, çünkü artık ikisi birbirinin yükünü taşımıyordu.',
        ],
      },
      {
        h: 'Porselen sigortalı eski pano neden güvenlik riski taşır?',
        p: [
          'Porselen sigortalarda tel kalınlığı standarda uymayabilir; bazı dairelerde önceki sakinin yanlış amperli tel taktığını, hatta bazen basit bir bakır telle köprülediğini görüyoruz. Bu durumda sigorta koruma yapmıyor, hat taşıyabileceğinden fazla akım geçse bile atmıyor ve kablo içeriden ısınmaya başlıyor.',
          'Otomatik sigortaya geçince bu risk ortadan kalkıyor çünkü amper değeri sabit ve fabrikada ayarlı; kimse içine yanlış tel takamıyor. Panoyu değiştirirken kaçak akım rölesini de eklemek, Şentepe\'deki çoğu eski apartmanda halen eksik olan bir koruma.',
        ],
      },
      {
        h: 'Pano değişimi sırasında daire ne kadar elektriksiz kalır, ne kadar sürer?',
        p: [
          'Standart bir daire panosu değişimi, hazırlık doğru yapıldığında birkaç saat içinde biter; biz önce yeni panoyu ve kabloları hazırlıyor, sonra eski panoyu söküp elektriği minimum süre kesiyoruz. Komşu dairelerin ortak hatları varsa onları da önceden kontrol ediyoruz ki sürpriz kesinti olmasın.',
          'Tek bir devrenin tamiri ise genelde yarım saat ile bir saat arasında bitiyor ve diğer odalar elektriksiz kalmıyor. Hangi yolu seçeceğimize panoyu gördükten sonra karar veriyoruz, telefonda tahmin yürütmüyoruz.',
        ],
      },
      {
        h: "Şentepe ve çevresinde akşam ya da hafta sonu arıza için ne yapmalı?",
        p: [
          'Panonun tamamen elektriksiz kaldığı ya da ana şalterin attığı durumlar beklemeye gelmez; telefon her zaman açık, 0506 254 76 78\'den arayıp durumu kısaca anlatmanız yeterli. Hangi sigortanın attığını, kaç kez attığını söylerseniz yanımıza doğru malzemeyi alıp geliyoruz.',
          'Acil olmayan ama "bir ara baksak" dediğiniz eski panolar için de aynı numaradan randevu alabilirsiniz; biz genelde önce panoyu gözle ve ölçümle değerlendirip komple değişim mi, tek hat tamiri mı gerektiğini net olarak söylüyoruz.',
        ],
      },
    ],
    faq: [
      { q: "Şentepe'de sigorta panom sık sık atıyor, komple mi değiştirmeliyim?", a: "Pano porselen sigortalıysa ya da yıllardır aynı gruplamadaysa, çoğu zaman tek hattı tamir etmek geçici kalır. Panoyu açıp sigorta tipini ve grup sayısını görmeden kesin karar vermeyiz." },
      { q: "Porselen sigortalı pano gerçekten tehlikeli mi?", a: "Evet, çünkü içine standart dışı tel takılmış olabilir ve bu durumda sigorta koruma görevini yapmaz. Otomatik sigortaya geçmek bu riski ortadan kaldırır." },
      { q: "Klima taktıracağım, mevcut panom yetecek mi?", a: "Bunu panoyu görmeden söylemek doğru olmaz. Mevcut grupların yükünü kontrol edip klima için ayrı bir hat gerekiyorsa onu panodan ayrı besliyoruz." },
      { q: "Pano değişimi sırasında evin tamamı uzun süre elektriksiz kalır mı?", a: "Hazırlık önceden yapıldığında birkaç saat içinde bitiyor, biz işe başlamadan malzemeyi hazırlayıp kesinti süresini en aza indiriyoruz." },
    ],
    related: [
      { label: 'Yenimahalle Elektrikçi', href: '/hizmet-bolgeleri/yenimahalle' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: 'Elektrik Tesisatı İşleri', href: '/hizmetler/elektrik-tesisati' },
      { label: "Sincan'da Pano ve Sigorta Tamiri", href: '/rehber/sincan-pano-sigorta-tamiri-kalkmayan-sigorta' },
    ],
  },
  {
    slug: 'kecioren-dukkan-isyeri-elektrigi-pano-vitrin',
    title: "Keçiören'de Dükkân ve İş Yeri Elektriği: Vitrin Aydınlatması, Soğutma Dolabı ve Pano Yükü",
    description:
      "Keçiören'in cadde üstü dükkânlarında vitrin LED'i, soğutma dolabı ve kasa cihazları aynı sigortaya binince neler oluyor? Etlik ve Aktepe'den sahadan örneklerle. Mr Volt: 0506 254 76 78.",
    keyword: 'Keçiören iş yeri elektrikçisi',
    date: '2026-12-11',
    readingMin: 6,
    excerpt:
      "Keçiören'deki dükkân ve küçük işyerlerinde vitrin aydınlatması, soğutma dolabı ve kasa cihazlarının aynı hatta binmesinden kaynaklanan arızaları ve doğru pano düzenini anlatıyoruz.",
    intro:
      "Keçiören'de Etlik ve Aktepe tarafındaki cadde üstü dükkânlara çıktığımız çağrıların ortak noktası genelde aynı: dükkân açıldığında elektrik tesisatı dükkânın o günkü ihtiyacına göre çekilmiş, ama yıllar içinde vitrin LED'i, soğutma dolabı, kasa yazıcısı ve klima üst üste eklenmiş. Esnaf bize çoğu zaman \"sigorta müşteri doluyken atıyor\" diye geliyor; bu cümle tek başına bile panonun artık o dükkânın yükünü taşıyamadığını gösteriyor.",
    sections: [
      {
        h: 'Dükkânda sigorta neden hep en kalabalık saatte atıyor?',
        p: [
          "Kısa cevap: o saatte dükkândaki cihazların toplam çektiği akım, sigortanın taşıyabileceği sınıra en yakın olduğu an oluyor. Vitrin aydınlatması, soğutma dolabının kompresörü ve klima aynı anda devredeyken yeni bir cihaz (fön, ısıtıcı, kahve makinesi) devreye girdiğinde sigorta son damlayı görüp atıyor.",
          "Sancaktepe'de baktığımız bir giyim mağazasında vitrin spotları, kasa bölgesi ve deneme kabini aydınlatması tek bir 16 amperlik sigortaya bağlıydı; öğleden sonra müşteri artınca kabin kapısı ışığı devreye girdiği anda sigorta kalkıyordu. Vitrini ayrı bir gruba aldığımızda sorun bitti, çünkü artık tek bir hat tüm mağazanın aydınlatmasını taşımıyordu.",
        ],
      },
      {
        h: 'Soğutma dolabı ve kompresörlü cihazlar panoyu nasıl zorlar?',
        p: [
          "Soğutma dolabı ve benzeri kompresörlü cihazlar çalışırken normalden kısa bir süre daha yüksek akım çeker; buna devreye giriş akımı denir ve sigorta bunu hesaba katacak şekilde seçilmelidir. Bu cihaz, aydınlatma gibi sabit yüklü bir hatla aynı sigortaya bağlanırsa, kompresör her devreye girdiğinde hat gereğinden fazla zorlanır.",
          "Kalaba'daki bir büfede soğutma dolabı ile vitrin LED'i aynı hattaydı; dolap her çalıştığında ışıklar bir an kısılıyor, bazen sigorta kalkıyordu. Dolabı kendi ayrı hattına aldık, vitrini başka bir gruba bağladık; ikisi birbirinin yükünü taşımayınca ikisi de sorunsuz çalışmaya başladı.",
        ],
      },
      {
        h: "Vitrin LED'i sık sık yanmıyorsa sebep gerçekten LED mi, sürücü mü?",
        p: [
          "Genelde sebep LED'in kendisi değil, sürücüdür (trafo). Ucuz ya da güçsüz seçilmiş bir sürücü, bağlı LED şeridin gerçek yükünü taşıyamayınca ısınır ve zamanla arızalanır; bu yüzden her değişimde aynı sorun tekrarlanır. Doğru yapılan iş, şeridin toplam wattına göre sürücüyü yeniden hesaplamaktır.",
          "Aktepe'deki bir eczanede vitrin LED'i üç ayda bir yanıyordu; baktığımızda sürücü şeridin gerçek gücünün yarısı kapasiteyle seçilmişti. Sürücüyü doğru güçle değiştirdikten sonra aynı sorun bir daha tekrarlanmadı.",
        ],
      },
      {
        h: "İş yerinde kaçak akım rölesi gerçekten gerekli mi?",
        p: [
          "Evet, hatta konuttan daha kritik olabilir; çünkü iş yerlerinde nemli temizlik, su ile çalışan cihazlar ve sık fiş takıp çıkarma daha yoğun olur. 30 mA'lik bir röle, ıslak zeminde oluşabilecek bir kaçağı insana ulaşmadan kesiyor ve bu can güvenliği meselesi.",
          "Güçlükaya'da bir kuaförde su ve priz aynı duvarda yakın mesafedeydi, röle yoktu; panoya uygun röleyi kurup test butonunu da gösterdik. Esnafın çoğu bu küçük parçanın ne işe yaradığını bilmediği için, kurulumdan sonra ayda bir test etmesini öneriyoruz.",
        ],
      },
      {
        h: "Dükkân panosu düzenlenirken esnafın işi ne kadar durur?",
        p: [
          "Mevcut panoyu yeni gruplara ayırmak, hazırlık önceden yapıldığında genelde bir iki saat içinde biter ve bunu çoğu zaman esnafın uygun olduğu, müşterinin az olduğu bir saate denk getiriyoruz. Vitrin ve soğutma dolabı gibi kesintisiz kalması gereken hatları en son kesip en önce bağlıyoruz.",
          "Acil bir arıza durumunda ise bekletmiyoruz; 0506 254 76 78'den arayıp hangi cihazın çalışırken sigortanın attığını söylerseniz, yanımıza doğru malzemeyi alıp geliyoruz ve işinizi fazla aksatmadan çözüyoruz.",
        ],
      },
    ],
    faq: [
      { q: "Keçiören'de dükkânımda sigorta sadece müşteri çokken atıyor, sebebi ne olabilir?", a: "Genelde o saatte dükkândaki cihazların toplam yükü sigortanın sınırına yaklaşıyordur. Vitrin, soğutma dolabı ve aydınlatmayı ayrı gruplara böldüğümüzde bu sorun büyük ölçüde çözülüyor." },
      { q: "Vitrin LED'im sık sık bozuluyor, LED'i mi değiştirmeliyim?", a: "Çoğu zaman sorun LED'de değil, gücü yetersiz seçilmiş sürücüdedir. Şeridin toplam wattına uygun sürücüyle değiştirince sorun genelde tekrarlamıyor." },
      { q: "İş yerime kaçak akım rölesi takmak gerekli mi, maliyetli mi?", a: "Gerekli, özellikle nemli temizlik ve su yakınında çalışılan yerlerde can güvenliği için önemli. Panonuza uygun 30 mA'lik röleyi kurup test ederek teslim ediyoruz." },
      { q: "Pano düzenlemesi sırasında dükkân kapanır mı?", a: "Kapanmıyor, sadece iş sırasında ilgili hatlar kısa süreli kesiliyor. Vitrin ve soğutma gibi kesintisiz kalması gereken hatları önceden planlayıp en kısa sürede bağlıyoruz." },
    ],
    related: [
      { label: 'Keçiören Elektrikçi', href: '/hizmet-bolgeleri/kecioren' },
      { label: 'Ev ve İş Yeri Elektriği', href: '/hizmetler/ev-isyeri-elektrigi' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: "Keçiören'de Avize ve Spot Montajı", href: '/rehber/avize-spot-montaji-kecioren-eski-bina' },
    ],
  },
  {
    slug: 'cayyolu-umitkoy-apartman-ortak-alan-elektrik-arizasi',
    title: "Çayyolu ve Ümitköy'de Apartman Ortak Alanı Elektrik Arızası: Kat Lambası, Fotosel ve Ortak Pano",
    description:
      "Çayyolu ve Ümitköy'deki sitelerde giriş ışığı yanmıyor, fotosel erken sönüyor ya da ortak panoda röle atıyorsa sebebi genelde aynı birkaç noktadan çıkıyor. Mr Volt: 0506 254 76 78.",
    keyword: 'Çayyolu elektrikçi',
    date: '2026-12-18',
    readingMin: 6,
    excerpt:
      "Çayyolu ve Ümitköy'deki apartman ve sitelerde ortak alan aydınlatmasının sık yaşadığı üç arızayı -kat lambası, fotosel ve ortak pano- sahadan örneklerle anlatıyoruz.",
    intro:
      "Çayyolu ve Ümitköy tarafında çoğu bina ya yeni bir site ya da orta yaşlı bir apartman; ikisinde de merdiven, giriş ve otopark gibi ortak alanların elektriği kat maliklerinin değil yönetimin sorunu oluyor. Buraya gelen çağrıların ortak noktası şu: sorun dairenin içinde değil, kimsenin tam olarak takip etmediği ortak hatta çıkıyor.",
    sections: [
      {
        h: 'Girişte ışık neden gün içinde kendiliğinden yanıp sönüyor?',
        p: [
          "Kısa cevap: genelde ışığı tutan parça merdiven otomatiği, yani zaman rölesidir, ve bu röle yıllar içinde kontak noktalarında yorulur. Düğmeye basıldığında bir süre yanıp sonra otomatik sönmesi gereken ışık, röle yorulunca ya hiç yanmaz ya da süresi dolmadan sönmeye başlar.",
          "Ümitköy'deki bir sitede giriş holü ışığı gün ortasında bile yanıp sönüyordu; röleyi söküp baktığımızda içindeki kontak yüzeyi kararmıştı. Yeni bir zaman rölesiyle değiştirip merdiven butonlarının hepsini tek tek test ettik, sorun bir daha tekrarlamadı.",
        ],
      },
      {
        h: "Fotoselli aydınlatma hava kararmadan erken sönüyorsa",
        p: [
          "Fotosel, ortam ışığını ölçüp belli bir karanlık seviyesinde devreyi açan küçük bir göz gibi çalışır; yanlış konumlandırılmışsa ya da üzeri kirlenmişse ortamı olduğundan daha aydınlık algılar ve ışığı erken keser. Otopark ve bahçe aydınlatmasında bu sorunu sık görüyoruz.",
          "Çayyolu'daki bir apartmanda bahçe ışıkları akşam ezanından hemen sonra sönüyordu; fotoselin üzerine yakın bir spot ışığı vuruyormuş, cihaz o parlaklığı gündüz sanıyordu. Fotoseli gölgeli bir noktaya taşıyıp eşik değerini ayarlayınca ışıklar gerçek karanlığa kadar yanmaya başladı.",
        ],
      },
      {
        h: 'Ortak pano kaçak akım rölesi neden tek bir evden değil, ortak hatlardan atıyor?',
        p: [
          "Sitelerde hidrofor, asansör motoru, otopark aydınlatması ve bahçe prizleri çoğu zaman tek bir ortak röle üzerinden beslenir; bunlardan herhangi birinde küçük bir nem kaçağı olsa röle hepsini birden keser ve kaynağı bulmak kat sakinleri için neredeyse imkânsız hale gelir.",
          "Ümitköy'de bir sitede ortak röle her yağmurdan sonra atıyordu; hidrofor odasının tavanından sızan nem, oradaki bir bağlantı kutusuna ulaşmış. O hattı ayrı bir gruba alıp bağlantı kutusunu suya karşı kapalı bir muhafazaya taşıdığımızda röle bir daha atmadı.",
        ],
      },
      {
        h: 'Kat lambası düğmesine basınca yanmıyor ama bazen kendiliğinden yanıyor',
        p: [
          "Bu tuhaf görünen davranış aslında klasik bir arıza: zaman rölesinin kontağı yapışmış ya da düğmeye giden kablolardan biri gevşemiştir. Kontak yapışırsa ışık komut almadan yanabilir; kablo gevşekse düğme bazen tepki vermez.",
          "Çayyolu'daki bir apartmanda üçüncü kat düğmesi çalışmıyordu ama ışık geceleri kendi kendine yanıyordu; buat içindeki bağlantıyı açtığımızda kablo ucu klemensten tamamen sıyrılmıştı, yalıtımsız uç zaman zaman gövdeye değip devreyi tetikliyordu. Bağlantıyı yeniden yapıp klemensi sabitleyince ikisi de düzeldi.",
        ],
      },
      {
        h: 'Apartman yönetimi ortak pano işini nasıl planlamalı?',
        p: [
          "Ortak alan işleri kat maliklerinin kararıyla yapıldığı için genelde yönetici ya da site müdürüyle önce ortak panoyu birlikte görüyor, hangi hatların ayrılması gerektiğini ve kabaca maliyeti baştan söylüyoruz; sürpriz çıkmasın diye iş başlamadan net rakam veriyoruz.",
          "Asansör ve hidrofor gibi kesintisiz kalması gereken hatları en son kesip en önce bağlıyoruz, böylece sakinler işin yapıldığını fark etmeden sadece sonucunu görüyor. Acil bir arıza varsa 0506 254 76 78'den arayıp hangi ortak alanın etkilendiğini söylemeniz yeterli, yanımıza doğru malzemeyi alıp geliyoruz.",
        ],
      },
    ],
    faq: [
      { q: "Çayyolu'da site girişindeki ışık gün içinde de yanıp sönüyor, neden?", a: 'Genelde merdiven otomatiği denen zaman rölesinin kontakları yorulmuştur. Röleyi değiştirip tüm kat butonlarını test ettiğimizde bu yanıp sönme genelde tamamen bitiyor.' },
      { q: 'Bahçe ve otopark ışıklarımız akşam erken sönüyor, fotosel mi arızalı?', a: 'Çoğu zaman fotosel arızalı değil, yanlış yere konmuştur; yakındaki bir ışık ortamı aydınlık sanmasına sebep olur. Fotoseli doğru konuma taşıyıp eşiğini ayarlamak genelde yeterli oluyor.' },
      { q: 'Ortak kaçak akım rölemiz yağmurdan sonra atıyor, kaynağını nasıl bulursunuz?', a: 'Ortak hatları tek tek ayırıp hangisinde nem kaçağı olduğunu ölçüyoruz; genelde hidrofor odası ya da dış mekân bağlantı kutuları ilk bakılacak yerler oluyor.' },
      { q: 'Kat lambası düğmesi çalışmıyor ama ışık kendiliğinden yanıyor, bu normal mi?', a: 'Normal değil; genelde zaman rölesinin kontağı yapışmış ya da düğme kablosu gevşemiştir. İkisini birlikte kontrol edip kalıcı olarak düzeltiyoruz.' },
      { q: 'Ortak pano çalışması sırasında site sakinleri elektriksiz mi kalır?', a: 'Hayır, işi önceden planlayıp hangi hattın ne zaman kesileceğini yönetimle birlikte belirliyoruz; asansör ve hidrofor gibi kritik hatları en kısa sürede bağlıyoruz.' },
    ],
    related: [
      { label: 'Yenimahalle Elektrikçi', href: '/hizmet-bolgeleri/yenimahalle' },
      { label: 'Aydınlatma ve Avize Hizmeti', href: '/hizmetler/aydinlatma-avize' },
      { label: 'Sigorta ve Pano İşleri', href: '/hizmetler/sigorta-pano' },
      { label: 'Kaçak Akım Rölesi Neden Atar?', href: '/rehber/kacak-akim-rolesi-neden-atar' },
    ],
  },
  {
    slug: 'mamak-kacak-akim-rolesi-surekli-atma',
    title: "Mamak'ta Kaçak Akım Rölesi Sürekli Atıyorsa: Nemden mi, Cihazdan mı?",
    description:
      "Mamak'ta röle her yağmurdan sonra mı atıyor, yoksa belli bir cihaz mı suçlu? Abidinpaşa ve Akdere'den sahadan örneklerle sebebini nasıl ayırt ettiğimizi anlatıyoruz. Mr Volt: 0506 254 76 78.",
    keyword: 'Mamak kaçak akım rölesi',
    date: '2026-12-25',
    readingMin: 6,
    excerpt:
      "Mamak'taki evlerde kaçak akım rölesinin sürekli atmasının iki büyük sebebi var: nemli bir hat ya da arızalı bir cihaz. Bu ikisini nasıl ayırt ettiğimizi ve doğru röleyi nasıl seçtiğimizi anlatıyoruz.",
    intro:
      "Mamak'tan gelen çağrıların önemli bir kısmı aynı cümleyle başlıyor: \"röle kalkıyor, bir türlü nedenini bulamadık.\" Abidinpaşa ve Tuzluçayır tarafındaki daha eski binalarda bu şikâyeti sık duyuyoruz, çünkü rölenin atmasının arkasında genelde iki ayrı kaynak var ve ikisi de birbirine benzer görünüyor: nemli bir hat ya da içten arızalı bir cihaz.",
    sections: [
      {
        h: "Mamak'ta röle neden hep aynı saatte ya da havada atıyor?",
        p: [
          "Kaçak akım rölesi, gidip gelen akım arasında en ufak bir fark yakaladığı an devreyi kesen bir koruma parçasıdır; bu fark genelde elektriğin toprağa bir yerden sızmasından kaynaklanır. Atma anı belli bir saate ya da havaya denk geliyorsa, bu rastlantı değil, bir ipucudur.",
          "Akdere'de bir evde röle hep akşam çamaşır makinesi devreye girince atıyordu; bu bize sorunun genel tesisatta değil, o cihazın kendisinde ya da onu besleyen hatta olduğunu gösterdi. Saat ve durum eşleşmesini sorduğumuzda çoğu zaman suçlu daha ilk ziyarette daralıyor.",
        ],
      },
      {
        h: 'Nem ile kaçak akım rölesi arasındaki bağlantı nedir?',
        p: [
          "Nem, kablonun izolesini ya da bir cihazın içini ıslattığında elektrik normalde takip etmesi gereken yol yerine toprağa doğru sızmaya başlar; röle de tam bunu yakalayıp atar. Kayaş ve Natoyolu tarafındaki bazı evlerde dış duvara yakın prizlerin arkasında nem birikmiş olduğunu, sıva kurusa da kablo kanalının içinin kurumadığını görüyoruz.",
          "Yağmurdan birkaç gün sonra atan bir röle bize neredeyse her zaman dış cepheye yakın bir hattı işaret ediyor. Böyle durumlarda hattı açıp nem giren noktayı bulmadan sadece röleyi değiştirmek geçici bir rahatlama olur, sorun birkaç hafta sonra geri döner.",
        ],
      },
      {
        h: 'Hangi cihazlar röleyi en çok attırır?',
        p: [
          "İçinde su ve ısıtma bir arada olan cihazlar en riskli gruptur: şofben, çamaşır makinesi, bulaşık makinesi ve elektrikli su ısıtıcı. Bu cihazların rezistansı ya da motoru zamanla nem alıp içten kaçak yapmaya başlayabilir; dışarıdan bakınca cihaz hâlâ normal çalışıyor gibi görünür.",
          "Gülveren'de bir mutfakta bulaşık makinesi fişe takılı kalınca röle her seferinde atıyordu, makine çalışmasa bile; cihazı prizden çektiğimizde atma durdu. Bu basit test -cihazı tek tek çekip denemek- suçluyu bulmanın en hızlı yoludur ve biz de ilk ziyarette genelde bunu yapıyoruz.",
        ],
      },
      {
        h: 'Röle sürekli atınca onu söktürmek ya da iptal ettirmek doğru mu?',
        p: [
          "Hayır, kesinlikle değil. Röle atıyorsa bir yerde gerçek bir kaçak var demektir ve onu devre dışı bırakmak sorunu çözmez, sadece koruma olmadan yaşamaya başlarsınız. Tuzluçayır'da bir dairede röleyi kendileri sökmüş, sonra bir cihazın gövdesine dokunan biri hafif elektrik çarpması yaşamıştı.",
          "Doğru yaklaşım, röleyi yerinde bırakıp hangi hattın ya da cihazın kaçak yaptığını bulmaktır. Bazen bu bir saat, bazen yarım gün sürer ama sonunda ev hem güvenli hem de rölesiz dolaşmak zorunda kalmadan normal hayatına döner.",
        ],
      },
      {
        h: 'Mamak’ta doğru röle seçimi ve kurulumu nasıl yapılır?',
        p: [
          "Konutlarda standart eşik 30 miliamperdir ve bu değer, insan vücudu için tehlikeli sayılan akımın altında tutulacak şekilde belirlenmiştir. Evin yaşına ve cihaz çeşidine göre Tip A ya da Tip AC röle arasında doğru seçimi yapmak da en az eşik değeri kadar önemlidir.",
          "Abidinpaşa'da yaptığımız bir kurulumda eski panoda hiç röle yoktu; hattı ayırdık, nemli bir priz hattını düzelttik ve uygun röleyi takıp test butonuyla birlikte gösterdik. Kurulumdan sonra ayda bir o test butonuna basmanızı öneriyoruz; röle gerçekten koruma sağlıyor mu diye bunu kontrol etmenin tek yolu bu.",
        ],
      },
    ],
    faq: [
      {
        q: "Mamak'ta röle her yağmurdan birkaç gün sonra atıyor, bu normal mi?",
        a: 'Normal değil ama sık görülen bir durum; genelde dış cepheye yakın bir hatta ya da priz arkasına nem sızdığını gösterir. Hattı açıp nem giren noktayı bulmadan sorun kalıcı çözülmez.',
      },
      {
        q: 'Röleyi söktürsem veya devre dışı bıraksam sorun biter mi?',
        a: 'Biter gibi görünür ama aslında ortadaki kaçağı gizlemiş olursunuz ve koruma olmadan yaşarsınız. Doğrusu röleyi bırakıp attıran hattı ya da cihazı bulmaktır.',
      },
      {
        q: 'Hangi cihazlar kaçak akım rölesini en çok attırır?',
        a: 'En çok su ve ısıtmanın bir arada olduğu cihazlar: şofben, çamaşır makinesi, bulaşık makinesi ve su ısıtıcı. Cihazı prizden çekip deneyerek suçluyu hızlıca daraltabiliyoruz.',
      },
      {
        q: 'Evimde hiç kaçak akım rölesi yok, Mamak’ta kurulum yapıyor musunuz?',
        a: 'Yapıyoruz; panonuzu ve hat durumunu yerinde görüp evin yaşına uygun 30 mA’lik röleyi kuruyor, test butonunu da göstererek teslim ediyoruz.',
      },
    ],
    related: [
      { label: 'Mamak Elektrikçi', href: '/hizmet-bolgeleri/mamak' },
      { label: 'Kaçak Akım Rölesi İşleri', href: '/hizmetler/kacak-akim-rolesi' },
      { label: 'Kaçak Akım Rölesi Neden Atar?', href: '/rehber/kacak-akim-rolesi-neden-atar' },
      { label: "Mamak'ta Şerit LED ve Spot Aydınlatma", href: '/rehber/serit-led-spot-aydinlatma-mamak' },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}
