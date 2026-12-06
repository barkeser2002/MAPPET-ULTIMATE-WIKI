# Rehber: Scripti eşyaya bağlama

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](scripti-baglama-2.md)

Script bloğunun dört alanı vardır:

- `Script`: dosya adı, uzantısıyla (`TP.js`).
- `Function`: çağrılacak fonksiyon. Boş bırakılırsa `main` çalışır. Arşivdeki 500 script bloğunun 499'unda boştur.
- `CustomData`: scripte gönderilecek ek değerler, NBT biçiminde.
- `Inline` ve `Code`: dosya yerine bloğun içine yazılmış kısa kod. Arşivde hiç kullanılmamış.

Script, tetikleyicinin olay nesnesini alır; yani subject, object ve değerler [tetikleyici tablosundaki](tetikleyici-degerleri.md) gibidir.

## Bir dosya, birden çok eşya

`Function` alanı sayesinde bir setin bütün yetenekleri tek dosyada durabilir:

```javascript
function atil(c)   { var p = oyuncu(c); if (p) atilmaYap(c, p); }
function kalkan(c) { var p = oyuncu(c); if (p) kalkanAc(c, p); }
function sifa(c)   { var p = oyuncu(c); if (p) iyilestir(c, p); }

function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
}
```

Birinci eşyanın bloğuna `Function: atil`, ikincisine `kalkan` yazılır. Ortak yardımcılar ve ortak bekleme süresi tek yerde kalır. Tam örnek: [yetenek seti projesi](../../calismalar/projeler/yetenek-seti.md).

## CustomData ile ayar gönderme

Aynı script farklı eşyalarda farklı güçte çalışacaksa değerleri blokta ver. `CustomData` alanına `{guc:8,renk:"kirmizi"}` yazılırsa script bunları `c.getValue` ile okur:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var guc = Number(c.getValue("guc")) || 4;        // verilmediyse 4
    var renk = String(c.getValue("renk") || "beyaz");

    p.send("§7Güç: §f" + guc + " §7renk: §f" + renk);
}
```
