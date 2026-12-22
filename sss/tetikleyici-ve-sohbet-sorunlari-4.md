# SSS: Tetikleyici ve sohbet sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 4/5 · [önceki](tetikleyici-ve-sohbet-sorunlari-3.md) · [sonraki](tetikleyici-ve-sohbet-sorunlari-5.md)

## İptal ettim ama iş yine de oldu

- `c.cancel()` yalnızca olayın kendi anında işler. Zamanlanmış fonksiyonun içinde çağırmak geç kalmaktır.
- Olmuş bitmiş bir şeyi bildiren tetikleyiciler (giriş, çıkış, yeniden doğma) iptal edilmez. Girişi reddetmek isteyen, oyuncuyu ayrıca atmalıdır.
- Yanlış tetikleyicidir: düşme hasarını iptal etmek için `entity_damaged`, saldırıyı baştan durdurmak için `entity_attacked` gerekir.

## Eğik çizgiyle yazılan komut player_chat'e gelmiyor

Doğru davranış budur: `/` ile başlayan her şey komut sayılır ve sohbete hiç uğramaz. Kendi komutların için `!git`, `.ev` gibi başka bir işaret seç ([sohbet komutu](../rehberler/sohbet-ve-komut/sohbet-komutu.md)).

## Büyük harfle yazınca komut tanınmıyor

`toLowerCase()` ile küçült. Türkçede bir tuzak var: `I` harfi `i` olur, `ı` olmaz; "ISINLAN" yazan `ışınlan` komutunu tutturamaz. Komut adlarını ı, ş, ğ, ü, ö, ç harfleri olmadan seç ya da karşılaştırmadan önce sadeleştir ([bilgi yarışması](../calismalar/projeler/bilgi-yarismasi.md) içindeki `sade` fonksiyonu).

## server_tick ve server_load içinde oyuncu yok

Bu iki tetikleyicide `c.getSubject()` ve `c.getWorld()` boştur, çünkü olayı bir oyuncu başlatmaz. Dünyayı `c.getServer().getWorld(0)` ile al. Oyuncularla iş yapacaksan `c.getServer().getAllPlayers()` listesini gez. Sunucu açılırken bu liste de boştur; döngüyü `server_load` ile başlatıyorsan ilk turda kimse olmamasına hazırlıklı ol.
