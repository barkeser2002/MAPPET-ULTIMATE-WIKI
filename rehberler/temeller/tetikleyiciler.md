# Rehber: Tetikleyiciler ve gönderdikleri değerler

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tetikleyiciler-2.md)

Sunucu tetikleyicileri Mappet panelinde Ayarlar altında kurulur. Tetikleyici, scripte `c.getValue` ile okunan değerler gönderir. Aşağıdaki liste Mappet kaynak kodundan (`EventHandler.java`, `ServerSettings.java`) çıkarıldı.

- `player_chat`: `message`. Subject yazan oyuncu.
- `entity_damaged`: `damage`, `damageType`, `attacker`. Subject hasar alan, object saldıran.
- `entity_attacked`: `damage`, `damageType`. Hasar uygulanmadan önce çalışır.
- `block_break`, `block_place`: `block`, `meta`, `x`, `y`, `z`.
- `block_interact`: `block`, `meta`, `x`, `y`, `z`, `hand`.
- `block_click`, `player_item_interact`: `x`, `y`, `z`, `hand`.
- `player_entity_interact`: `hand`. Object tıklanan varlık.
- `living_knockback`: `strength`, `ratioX`, `ratioZ`.
- `player_login`, `player_logout`, `player_death`, `player_respawn`, `entity_death`, `server_load`, `server_tick`: ek değer yok, subject ilgili varlık.

`hand` değeri `"main"` ya da `"off"` olur. `entity_death` olayında object öldürendir. Eşyaya (scripted item) bağlı tetikleyicilerin kendi değerleri vardır: [tetikleyici değerleri](../esya-tetikleyici/tetikleyici-degerleri.md).

Olayı iptal etmek için `c.cancel()` çağrılır. Sohbette mesajı gizler, hasarda hasarı siler, blok kırmada kırmayı engeller.

```javascript
function main(c)
{
    var hasar = c.getValue("damage");

    if (hasar && hasar > 0) hasarAlindi(c, hasar);   // entity_damaged
    else elleTetiklendi(c);                          // eşya ya da tuş
}
```

Bu kalıpla tek script hem tetikleyiciye hem bir tuşa bağlanabilir: değer varsa tetikleyiciden, yoksa elle çalıştırılmıştır. `darbeemilimi.js` hasarı böyle biriktirir, `SuperDuyma.js` ve `YaziStiliByPolat.js` aynı ayrımı `message` ile yapar.
