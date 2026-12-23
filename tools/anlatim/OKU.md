# Sayfanın kendisi ders olsun: yönetmen ve ders biçimi

Oynatıcı kutusu yok. `yonetmen.js` ders sayfasının kendisini yönetir: ses, sayfadaki gerçek editör, gerçek oyun, sanal fare ve canlandırmalar aynı saatle ilerler. Öğrencinin yapması gereken yerde anlatım durur, ne yaptığına göre cevap verir, sonra devam eder.

Çıktı `bootcamp/anlatim/` klasörüdür, elle düzenlenmez. Sayfa tarafındaki yüzey `tools/site/tema/bootcamp/yuzey.js` dosyasındadır.

## Klasörler
- `ders/<slug>.mjs`: dersin akışı, görevleri, derse özel cevapları. `ders/ortak.mjs`: bütün derslerin ortak cevapları. `ders/sahne/`: derslerin kullandığı hazır canlandırmalar.
- `src/yonetmen/`: `index.ts` akış, `ses.ts` ve `saat.ts` ses ve saat, `katman.ts` fare, etiket, halka, `cubuk.ts` alt çubuk, `perde.tsx` Remotion canlandırması, `odak.ts` telefon kamerası, `tani.ts` hata çözümleyici.
- `src/parca/`, `src/Katmanlar.tsx`: canlandırma parçaları. `src/zamanlama.ts`: zaman yazımı.
- `ses/seslendir.py` cümleleri üretir, `ses/tatlar.py` cilalar, `ses/paket.py` sahne sahne dosyalar.
- `dene/`: yerel sunucu ve tarayıcı denemeleri. `ses/plan.mjs`, `ses/kilit.py`: GitHub'daki kaydın planı ve ses örneğinin kilidi.

## Sıra
1. `npm install`, sonra `node yap.mjs --taslak`: sessiz, tahmini zamanla dener.
2. `node yap.mjs --metin <slug> ortak`, sonra `python ses/seslendir.py <slug>` ve `python ses/seslendir.py ortak`. Var olan cümle yeniden üretilmez. Aynı anda tek ses üretimi çalışsın (8 GB bellek).
3. `node yap.mjs`: derler, sesleri paketler. Ses kısmı `PYTHON` ile verilen Python'u kullanır.
4. Kökte `python3 tools/site/uret.py --aramasiz`, burada `python3 dene/sunucu.py`. `node dene/dene.cjs mas 1 30 3 a` kare çeker, `node dene/dallar.cjs <iki|goster|uc|soru|bosta|gez|dokun> [tel]` öğrenci davranışlarını dener. `Q='?duz'` 3B kapalı, `SESSIZ=1` sessiz dener.

## GitHub'da seslendirme
`.github/workflows/anlatim.yml` dersleri kendisi seslendirir ve yayınlar. `ders/hazir.json` listesindeki bir dersin metni değişince ya da listeye yeni ders girince (main'e gidince): her ders ayrı makinede seslendirilir (bir ders yaklaşık 1,5 ile 3 saat), gerçek sayfada bilgisayar ve telefon boyutunda baştan sona denenir, sonra sırası gelince beklemeden `bootcamp/anlatim/` altına yazılır ve site yenilenir (`ses/yayinla.sh`). Biten her ders kısa bir yayın işi başlatır (`yayinla` seçeneği); o iş, hangi çalışmada kaydedildiğine bakmadan sırası gelen bütün dersleri koyar. Sırada bir ders eksik kalırsa sonrakiler onu bekler. Süresi yetmeyen ders en çok üç kez kendini yeniden başlatır ve kaldığı yerden sürer, çünkü üretilmiş cümleler saklanır. Üç denemede de anlaşılmayan (puanı 0,85'in altında) cümle varsa ders yayınlanmaz.

Ses örneği depoda yalnızca kilitli durur: `ses/ornek.kilit`. Kilidi `SES_ANAHTARI` sırrı açar (`ses/kilit.py`). Örnek ilk kez ya da yeni parolayla kilitlenecekse iş akışı açık anahtarı uyarı olarak yazar: `python ses/kilit.py kilitle <açık anahtar> <örnek klasörü>`.

İş akışı elle de başlatılır (`dersler`, `ayni_anda`, `prova`, `yayinla`). Uzun bir listeyi tek seferde vermek güvenlidir: `ayni_anda` kadarı kaydedilir, ötekiler sırada bekler. `prova` yayındaki 1. dersin sesiyle kaydeder, bütün adımları dener, hiçbir şey yayınlamaz.

## Kendi makinende
Ses örneği ve ham sesler depoda durmaz: `ANLATIM_REF` örneğin, `ANLATIM_SES` üretilen parçaların klasörüdür. Cila için LSP, Zam ve Dragonfly VST3 eklentileri `/usr/lib/vst3` altında kurulu olmalı.

## Ders dosyası
Örnekler: kod dersi `ders/satir-satir-oku.mjs`, panel dersi `ders/panel-turu.mjs`. İlk ders `panel-ve-ilk-calistirma.mjs` biçimin beğenilen ilk hâlidir.

`akis` sahne listesidir, sırayla oynar. Her dersin iskeleti aynıdır:
1. `sonuc` (1 ya da 2 sahne, `kisim: 'sonuc'`): dersin sonunda ne yapılabildiği canlı gösterilir. "Bana sonucu göster" buraya gider.
2. `giris`: tahta, `GIRIS(...)` ile ders adı ve öğrenilecekler. `kisim: 'anlat'` ilk anlatım sahnesinde verilebilir.
3. Her yeni fikir için: anlat (tahta, resimle), yap (gerçek editörde/panelde canlı yazarak), sıra öğrencide (`gorev`). Şıklı soru `soru`.
4. `ozet`: `OZET([...])`, sonra `son` (`bitis: true`): övgü ve sıradaki dersin adı değil, ne yapılacağı.

### Sahne
`ad` tek olmalı. `bolum` menüde görünen başlık (yeni bölüm başlatan sahnede). `c` cümleler: `'metin'` ya da `['altyazı', 'okunuş' | null, önce bekleme sn]`. `on`/`art` başta ve sonda boşluk (sn). `duzen`: `esit oyun kod tahta soru`. `gosteri: true` anlatıcı gösteriyor. `adim: n` sayfanın hangi adımı arkada durur (1'den). `kod`: gösterinin başlangıç kodu (satır dizisi); panel gösterisinde yerine `kurulum: {...}` ve istenirse `panel: 'scripts/ad'` (açık başlasın). `ortam`: takma dünya ayarı; adımın `ortam:` satırında `tetik`, `kip`, `kontrol` gibi bir şey varsa gösteride de aynısı yazılmalı.
- `gorev: n` sıra öğrencide (kod, panel, taşıma, liste adımı), `soru: n` şıklı soru, `dokun: {dogru, yakin, cevap}` kodda bir yere dokunma, `atla: 'hata'` öğrenci o hatayı zaten yaşadıysa atlanır, `bitis` ders sonu.
- Tahta sahnesi: `duzen: 'tahta'`, `perde: {gorsel: [...]}`. Kodun yanında küçük canlandırma: `duzen: 'kod'`, `perde: {yer: 'yan', gorsel}` (960x1080 alan). Tahta ilk cümlede boş kalmaz.

### Zaman
`'@cümle:sözcük+kare'`: `@1` ikinci cümlenin başı, `@1:kapı` "kapı" ile başlayan sözcük söylenirken, `@1:kapı#2` ikinci geçişi, `+8`/`-4` kare (30/sn), `@1!` cümlenin sonu, `@son`. Zaman yalnız altyazıdaki sözcüklere bakar.

### Sayfadaki işler (`i`)
`['@zaman', 'iş', ...]`. Kodu ya da paneli değiştiren işler birbirini bekler; iş bitmeden sıradaki cümle başlamaz.
| iş | ayar |
|---|---|
| `fare` | yer: fare oraya gider |
| `tikla` | yer: gider ve basar; `'calistir'` kodu gerçekten çalıştırır (adımın tetiğiyle) |
| `ekle` | satır, metin: o satırın altına yeni satır yazar (girintiyi sen yaz) |
| `yaz` | satır, metin: satırın sonuna yazar |
| `arasina` | satır, önündeki metin, eklenecek |
| `degistir` | satır, eski, yeni: seçip üstüne yazar |
| `renksec` | satır, önündeki metin, harf: renk düğmesinden § rengini koyar |
| `kod` | satır dizisi: bütün kodu bir anda koyar |
| `sec` | ilk satır, son satır: fareyle seçer |
| `odak` | `[satırlar]` ya da `null`: satırları aydınlatır |
| `oku` | `[satırlar]`, sn: sırayla aydınlatır |
| `etiket` | yer, yazı, renk (`mavi yesil pembe turuncu sari mor`), bitiş zamanı |
| `isaret` | yer, bitiş zamanı: yanıp sönen çerçeve (öğrenci sırasındaysa kalır) |
| `kutla` | yer: konfeti |
| `duzen` | düzen adı |
| `kamera` | `{x, z, yon, egim}`, sn, başlangıç |
| `olay` | `{tur: 'sagtik'}`, `{tur: 'sohbet', yazi}`, `{tur: 'giris'}`...: oyuncunun işi |
| `sohbetyaz` | metin: oyunun altındaki sohbet / komut kutusuna yazıp Enter |
| `panelbas` `panelyaz` `panelsec` | yol, (metin / değer): panelde basar, yazar, seçer |
| `panelkapat` | paneli kapatır |

Yerler: `'5:p.send'` (5. satırdaki metin), `editor calistir basaal oyun sohbet sohbetKutusu hotbar defter sonuc hata tetik gorev denetim metin goster renk simge-ac simge-kapat simge-tirnak simge-virgul` (editörün üstündeki düğmeler), taşıma ve listede `parca-0 kutu-0 madde-0`, panelde `panel:<yol>`. Panel yolları sayfadaki `data-p` değerleridir (`tools/site/bootcamp/OKU.md` ve `mpanel*.js`): `panelAc f6 kapat kaydet calistir + ad tamam adlandir sil bolum/scripts kayit/<ad> blok+ durum+ bitti blokSag blokSol giris gunluk cagir/<npc> ayar/can ayar/egil ayar/gece tetik/<tür> gun ilerlet`... (oyunun altındakiler panel kapalıyken ve kod adımında da geçerlidir; aynı adlı düğmelerin ikincisi `panel:tetik/blok#2`). Panel açıkken editör işleri paneldeki script editörüne gider.

### Tahta parçaları (`perde.gorsel`, 1920x1080)
Hepsinde `an`/`goster`/`gir` görünme, `son`/`gizle` kaybolma zamanı.
- `{t:'buyuk', y, yazi, punto, r, alt, altAn, an, son}` ortada büyük yazı; `{t:'etiket', x, y, yazi, an, r}`
- `{t:'maddeler', x, y, w, baslik, simge:'numara|kup|onay', r, punto, maddeler:[[yazı, an]]}`
- `{t:'parcali', x, y, w, punto, parcalar:[[kod, açıklama, an, renk, 'ust'?]]}` bir satırı parçalarına ayırır; uzun komşu açıklamalardan birine `'ust'`
- `{t:'kod', x, y, w, punto, satirlar, an, son}`; `{t:'kagit', x, y, w, baslik, isler:[[yazı, an]]}` yapılacaklar kâğıdı
- `{t:'kutu', x, y, boy, ad, deger:[[an, 'değer'], ...], r, not}` değişken kutusu: değer değişince eskisi çıkar yenisi girer
- `{t:'duzelt', x, y, w, baslik, yanlis, dogru, an, duzelt}` yanlıştan doğruya; `{t:'hatamesaji', x, y, w, yazi, turkce, an, cevir}` hata yazısı ve Türkçesi
- `{t:'oyun', x, y, w, h, ad, bak:[[kare, x, z, yon, egim]], canlilar: KOY3, sohbet:[[an, yazı]], aksiyon, baslik:[an, yazı], esyalar}` oyun penceresi; üç küçük pencere için `UCLU([...])`

### Görevler
`gorevler[n]`: `dogru`, `ipucu` (sırayla), `goster` ("Ben göstereyim" sahnesi; sonucu dersin çözümüyle aynı olmalı), `baska: false` (başka yol övgüsü olmasın), `tani` (hata kodu yerine başka cevap, `null` ise genel cevap), `soru` (şık sırasıyla cevaplar).
- `durum`: göreve özel yanlışlar, ilk uyan söylenir. `{kod, yok, sohbet, neden, hata, ad, yer: '~metin', yazi, iyi}`; düzenli ifadeler büyük küçük harfe bakmaz. `hata: true` yalnız kod hata verdiyse, `null` ikisinde de, yazılmazsa yalnız hatasız çalışınca. Panel dersinde `'oyunda'`: script oyunda hata verdi ama sebep kodda değil (dünya eski modülü tutuyor gibi); `kod` ve `neden` ile daraltılır. `iyi: true` yolun yarısıdır, olumsuz ses çalmaz. Panelde `kod` bütün kurulumun JSON yazısıdır (tırnaklar `\"` olur).
- Panel görevinde `kilavuz`: yapılacak işler sırayla `{ad, bitti}`. İpucu düğmesi ve uzun duraklama, öğrencinin kaldığı ilk bitmemiş işi söyler. `bitti` koşulu (ya da biri yeten koşullar dizisi): `{panel: yol}` ekranda, `{acik: true}`, `{kod}`/`{yok}` kurulumda geçiyor/geçmiyor (harf duyarlı), `{yapti: '^calistir:ad'}` (silinen dosya: `'^silindi:.*/ad\\.json$'`). `kod`: scriptin doğru hâli (metin ya da `{ad: metin}`), hatalar buna göre çözümlenir.
- Taşımada `tasi: {parçaNo: cevap}` yanlış kutuya konan parçanın cevabı (doğru kutuyu söylemez, düşündürür). `dene` içinde `['tasi', parça, kutu]` (ikisi de 1'den başlar) ile denenir. Listede yalnız `dogru`.

Hata kodları: `bos bostirnak degismedi disarida egik eksik fazla harf hata hicsohbet mainyok nokta parantez sonsuz suslu taninmadi tirnak yorumda`. Bunların genel cevabı `ortak.mjs` içinde hazır. Aynı hata ikinci kez olursa ipucu, üçüncüde "ben göstereyim" önerilir.

`dene: {adım: [[beklenen cevap, kod satırları | şık no | panel işleri], ...]}`: gerçek sayfada denenecek yanlışlar. Panel işleri `[['bas', yol], ['yaz', yol, metin], ['sec', yol, değer], ['kod', satırlar], ['calistir'], ['sohbet', metin], ['ipucu']]`; kod adımında da kullanılır (önce `kod`, sonra bir düğme). Aynı adımda sıra ile, aynı sayfada denenir; doğru cevap en sonda. Aynı cevap bir adımda bir kez denenir (ikincisi ipucuna döner).

## Metin kuralları
- Sıcak, sakin, kısa. Öğrenci hiç kod bilmiyor: yeni sözcük ilk geçtiğinde günlük hayattan karşılığıyla anlatılır. Yazıda duran metni okumak yok; söylenen, ekranda olanı gösterir.
- Bir dersin konuşması cevaplar hariç 4 ile 5 dakika. Cevap 1 ya da 2 cümle: ne olduğu ve sıradaki tek adım. Azarlama yok.
- Cümle "Önce" ile başlamaz (yanlış okunuyor). Cümle en çok 210 harf. Konuşmada tire, ok, § ve kod işareti yok.
- İngilizce sözcük ve tek harf için okunuş yazılır: main meyn, function fankşın, p pe, c ce, F6 ef altı. `send` olduğu gibi okunur. Emirleri adıyla söylemek yerine işini söyle: "gönderme satırı", "adı isteyen emir".
- Kod, sayfadaki ders dosyasıyla birebir aynıdır. Emir adları dersten kopyalanır, uydurulmaz.
- Ses mono 48 kbit/s; ders kesinleşmeden `<slug>.json` ve ses depoya konmaz: sitede dersi açan bu dosyadır.

## Denemeler
`export PYTHON=... ANLATIM_SES=...` sonra:
1. `node dene/denetle.mjs <slug>`: zamanlar, adlar, işaret edilen metinler, kurallar. "sorun yok" demeli.
2. `node yap.mjs --taslak --yalniz-ders <slug>`: sessiz sürüm (`--yalniz-ders` yönetmeni yeniden derlemez).
3. `DERS=<slug> node dene/cevap.cjs [tel]`: `dene` listesi.
4. `DERS=<slug> KARE=2 node dene/bastan.cjs mas 2`: dersi bir öğrenci gibi baştan sona bitirir, 2 sn'de bir kare çeker. `BASLA=<sahne>` oradan başlar. `python3 dene/pafta.py <slug>m 5 420 1-40` kareleri `.gecici/kare/_<önek>.jpg` dosyasında birleştirir.
5. `dene/hepsi.sh <cevap|bastan> <mas|tel> [ders...]`: üçer üçer bütün dersler, özet satırlar ekrana, ayrıntı `.gecici/dene/` altına.
