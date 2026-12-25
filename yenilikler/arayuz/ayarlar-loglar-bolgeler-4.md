# Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](ayarlar-loglar-bolgeler-3.md) · [sonraki](ayarlar-loglar-bolgeler-5.md)

- `offset` `-1` ise yukarı, `1` ise aşağı; öğe komşusuyla yer değiştirir (`Collections.swap`).
- Dönüş: öğe taşındıysa `true`.
- Öğe listede yoksa (hiçbir şey seçili değil), hedef yer listenin dışındaysa veya `offset == 0` ise hiçbir şey yapmaz ve `false` döner. `list == null` ise de `false` döner.
- Kullanım yeri: yalnızca koşul modeli panelindeki Yukarı/Aşağı düğmeleri (`ListMoves.move(this.tile.list, current, -1 / 1)`). Taşıma sonrası liste yeniden doldurulur ve taşınan öğe yeniden seçilir.
- Birim testi: `src/test/java/mchorse/mappet/utils/ListMovesTest.java`.

## Log paketleme (LogChunker)

Sunucu `latest.log` satırlarını `LogChunker.chunk(lines, 16000)` ile paketlere böler ve her paketi ayrı `PacketLogs` olarak gönderir.

- Kayıt: `[` ile başlayan satır ve onu izleyen `[` ile başlamayan devam satırları (stack trace gibi). Kayıtlar bölünmez; bir paketin sınırını aşacak kayıt yeni pakete geçer.
- Her satır paket içinde `\r` ile biter (istemci `\r` ile böler).
- Tek başına paket sınırından büyük kayıt, sınıra kadar kısaltılır ve sonuna `" ..."` eklenir. Hiçbir satır atılmaz.
- Eski davranış: paket dolunca sığmayan satır gönderilmeden atılıyordu; 16 KB'tan uzun tek satır paketi bozuyordu.

## Script API

Loglar, Bölgeler ve Koşul modelleri için ayrı bir script API'si yoktur. Sunucu ayarlarındaki tuşları script de kurabilir: [setHotkey](../../api/IScriptServer/setHotkey.md). 1.3.38 ve üstünde tetikleyicilere de adım ekler: [sunucu ayarı](../../rehberler/icerik-kurulumu/sunucu-ayari.md).

## Ayarlar ve komutlar

Ayarlar, McLib ayar ekranında `Mappet` yapılandırmasında (kategori.anahtar):
