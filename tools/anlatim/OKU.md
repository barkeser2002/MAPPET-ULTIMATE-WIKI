# Sayfanın kendisi ders olsun: yönetmen ve ders biçimi

Oynatıcı kutusu yok. `yonetmen.js` ders sayfasının kendisini yönetir: ses, sayfadaki gerçek editör, gerçek oyun, sanal fare ve canlandırmalar aynı saatle ilerler. Öğrencinin yapması gereken yerde anlatım durur, ne yaptığına göre cevap verir, sonra devam eder.

Çıktı `bootcamp/anlatim/` klasörüdür, elle düzenlenmez. Sayfa tarafındaki yüzey `tools/site/tema/bootcamp/yuzey.js` dosyasındadır.

## Klasörler
- `ders/<slug>.mjs`: dersin akışı, görevleri, derse özel cevapları. `ders/ortak.mjs`: bütün derslerin ortak cevapları. `ders/sahne/`: derslerin kullandığı hazır canlandırmalar.
- `src/yonetmen/`: `index.ts` akış, `ses.ts` ve `saat.ts` ses ve saat, `katman.ts` fare, etiket, halka, `cubuk.ts` alt çubuk, `perde.tsx` Remotion canlandırması, `odak.ts` telefon kamerası, `tani.ts` hata çözümleyici.
- `src/parca/`, `src/Katmanlar.tsx`: canlandırma parçaları. `src/zamanlama.ts`: zaman yazımı.
- `ses/seslendir.py` cümleleri üretir, `ses/tatlar.py` cilalar, `ses/paket.py` sahne sahne dosyalar.
- `dene/`: yerel sunucu ve tarayıcı denemeleri.

## Sıra
1. `npm install`, sonra `node yap.mjs --taslak`: sessiz, tahmini zamanla dener.
2. `node yap.mjs --metin <slug> ortak`, sonra `python ses/seslendir.py <slug>` ve `python ses/seslendir.py ortak`. Var olan cümle yeniden üretilmez. Aynı anda tek ses üretimi çalışsın (8 GB bellek).
3. `node yap.mjs`: derler, sesleri paketler. Ses kısmı `PYTHON` ile verilen Python'u kullanır.
4. Kökte `python3 tools/site/uret.py --aramasiz`, burada `python3 dene/sunucu.py`. `node dene/dene.cjs mas 1 30 3 a` kare çeker, `node dene/dallar.cjs <iki|goster|uc|soru|bosta|gez|dokun> [tel]` öğrenci davranışlarını dener. `Q='?duz'` 3B kapalı, `SESSIZ=1` sessiz dener.

Ses örneği ve ham sesler depoda durmaz: `ANLATIM_REF` örneğin, `ANLATIM_SES` üretilen parçaların klasörüdür. Cila için LSP, Zam ve Dragonfly VST3 eklentileri `/usr/lib/vst3` altında kurulu olmalı.

## Ders dosyası
`akis` sahne listesidir. Sahne: `ad`, `bolum` (üstte görünen ad), `c` cümleler (`'metin'` ya da `['altyazı', 'okunuş' | null, önce bekleme sn]`), `on`/`art` başta ve sonda boşluk (sn), `duzen` (`esit oyun kod tahta soru`), `gosteri: true` anlatıcı gösterirken, `kod`, `ortam`, `adim`, `kisim` (`sonuc` | `anlat`), `perde: {gorsel}` canlandırma, `i` sayfadaki işler.
- `gorev: n` sıra öğrencide, `soru: n` şıklı soru, `dokun` kodda bir yere dokunma, `atla: 'hata'` öğrenci o hatayı zaten yaşadıysa sahne atlanır, `bitis` ders sonu.
- İş: `['@cümle:sözcük+kare', 'iş', ...]`. İşler: `fare tikla yaz ekle degistir sec kod odak oku etiket isaret duzen kutla sohbet kamera`. Sözcük söylendiği an iş başlar, iş bitmeden sıradaki cümle başlamaz.

`gorevler[n]`: `dogru`, `ipucu` (sırayla), `goster` ("Ben göstereyim" sahnesi), `baska: false` (başka yol övgüsü olmasın), `tani` (hata kodu yerine başka cevap, `null` ise genel cevap), `soru` (şık başına cevap).

Hata kodları: `bos bostirnak degismedi disarida egik eksik fazla harf hata hicsohbet mainyok nokta parantez sonsuz suslu taninmadi tirnak yorumda`. Aynı hata ikinci kez olursa ipucu, üçüncüde "ben göstereyim" önerilir.

## Metin kuralları
Cümle "Önce" ile başlamaz (yanlış okunuyor). İngilizce sözcüğe okunuş yazılır. Kod sayfadaki ders dosyasıyla aynı olmalı. Ses mono 48 kbit/s; ders kesinleşmeden ses depoya konmaz.
