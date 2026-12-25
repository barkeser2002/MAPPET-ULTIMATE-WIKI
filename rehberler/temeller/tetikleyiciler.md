# Rehber: Tetikleyiciler ve gönderdikleri değerler

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](tetikleyiciler-2.md)

Genel tetikleyiciler Mappet panelinde Sunucu ayarları altında kurulur; yeni sürümde [scriptle de](../icerik-kurulumu/sunucu-ayari.md) kurulabilir. Tetikleyici, scripte `c.getValue("ad")` ile okunan değerler gönderir. Liste Mappet'in kaynak koduna göre hazırlandı.

Olay iptal edilebiliyorsa `c.cancel()` onu durdurur: sohbette mesajı gizler, hasarda hasarı siler, blok kırmada kırmayı engeller. Hangilerinin iptal edilebildiği [kopya kâğıdında](../../kopya-kagidi/tetikleyiciler.md). Yazmayan yerde subject, işi yapan oyuncudur ve object boştur.

## Oyuncu

- `player_chat`: `message`.
- `player_command`: `command` (adı), `arguments` (kalanı, tek metin). Ayrıntı: [player_command](../../yenilikler/script/player-command.md) (Aralık 2026 Mappet'i).
- `player_login`, `player_logout`, `player_respawn`, `player_journal`: ek değer yok.
- `player_dimension_change`: `from`, `to` (boyut numaraları). Aralık 2026 Mappet'i.
- `player_death`: `damageType`, varsa `killer` (öldüren varlık; okla öldüyse oku atan). Subject ölen oyuncu, object öldüren varlık; düşme gibi ölümlerde object boştur.
- `player_item_pickup`: `item`, `entityItem`. `player_item_toss`: yalnızca `entityItem`.
- `player_item_interact`: `x`, `y`, `z` (oyuncunun durduğu yer), `hand`. Eşyayla sağ tık.
- `player_entity_interact`, `player_entity_leash`: `hand`. Object tıklanan ya da tasma takılan varlık.
- `player_lmb`, `player_rmb`: ek değer yok. Yalnızca boşluğa tıklayınca çalışır; `player_rmb` ayrıca elin boş olmasını ister.
- `player_open_container`, `player_close_container`: `inventory`, tek sandıkta ayrıca `x`, `y`, `z`. Ayrıntısı: [kap açma ve bloğa sol tık](tetikleyiciler-3.md).
