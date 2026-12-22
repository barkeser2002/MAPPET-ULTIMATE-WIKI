# Rehber: Tetikleyiciler ve gönderdikleri değerler

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](tetikleyiciler-2.md)

Genel tetikleyiciler Mappet panelinde Sunucu ayarları altında kurulur. Tetikleyici, scripte `c.getValue("ad")` ile okunan değerler gönderir. Liste Mappet kaynak kodundan (`EventHandler.java`, `ServerSettings.java`) çıkarıldı.

Olay iptal edilebiliyorsa `c.cancel()` onu durdurur: sohbette mesajı gizler, hasarda hasarı siler, blok kırmada kırmayı engeller. Yazmayan yerde subject, işi yapan oyuncudur ve object boştur.

## Oyuncu

- `player_chat`: `message`.
- `player_command`: `command` (adı), `arguments` (kalanı, tek metin). Ayrıntı: [player_command](../../yenilikler/script/player-command.md) (Aralık 2026 Mappet'i).
- `player_login`, `player_logout`, `player_respawn`, `player_journal`: ek değer yok.
- `player_dimension_change`: `from`, `to` (boyut numaraları). Aralık 2026 Mappet'i.
- `player_death`: `damageType`, varsa `killer`. Subject ölen oyuncu, object öldüren varlık; düşme gibi ölümlerde object boştur.
- `player_item_pickup`: `item`, `entityItem`. `player_item_toss`: yalnızca `entityItem`.
- `player_item_interact`: `x`, `y`, `z`, `hand`. Eşyayla sağ tık.
- `player_entity_interact`, `player_entity_leash`: `hand`. Object tıklanan ya da tasma takılan varlık.
- `player_lmb`, `player_rmb`: ek değer yok. Yalnızca boşluğa tıklayınca çalışır; `player_rmb` ayrıca elin boş olmasını ister.

## Blok

- `block_break`, `block_place`: `block`, `meta`, `x`, `y`, `z`.
- `block_interact` (sağ tık): `block`, `meta`, `x`, `y`, `z`, `hand`.
- `block_click` (sol tık): `x`, `y`, `z`, `hand`.

`hand` değeri `"main"` ya da `"off"` olur.
