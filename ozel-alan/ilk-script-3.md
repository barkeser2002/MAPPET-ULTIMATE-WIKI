# Özel alan: İlk script

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 3/3 · [önceki](ilk-script-2.md)

## Editörde neler var

Editör, ortak script editörünün aynısıdır.

- `?` simgesi **Script belgeleri** penceresini açar. Kod tamamlama da aynıdır.
- [Sürüm geçmişi](../rehberler/temeller/surum-gecmisi.md) ve [.js dosyasından yükleme](../rehberler/temeller/js-dosyasi.md) özel scriptlerde de vardır.
- Sol alttaki **Benzersiz** ve **Genel kütüphane** seçenekleri ile **Kütüphaneleri yönet...** simgesi ortak scriptlerdeki anlamlarını korur.
- Dişli simgesi yalnız özel alanda vardır: **Script ayarları** penceresini açar. Tuş, zamanlayıcı ve olaylar oradadır, bkz. [olaylar ve tuşlar](olaylar-ve-tuslar.md).

`print()` çıktısı ve hatalar yalnız senin konsoluna gelir, bkz. [konsol mesajları](sinirlar-2.md).

## Ad nerede aranır

Özel script bir script, HUD ya da arayüz adı verdiğinde ad önce kendi alanında, bulunmazsa ortak dosyalarda aranır. Kütüphaneler ve [`require`](../yenilikler/script/require.md) için de böyledir.

Aynı adda iki dosya varsa kendi dosyan kullanılır.

## Hangi JavaScript

Yazım kuralları ortak scriptteki gibidir. Özel script buna ek olarak ok fonksiyonlarını, `for (x of liste)` döngüsünü, `Map` ve `Object.assign` gibi yeni yazımları da anlar. Ortak script bunları anlamaz.

Kodunun iki tarafta da çalışmasını istiyorsan yalnız [ES5](../kopya-kagidi/es5-karsiliklari.md) yaz. Bu bölümdeki örneklerin hepsi öyledir. `class` ve `...` ile yayma iki tarafta da çalışmaz.
