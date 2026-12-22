# Örnek: Kimlik kartı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](kimlik-karti-2.md)

`!kimlik` bir form açar, oyuncu roleplay adını, soyadını ve yaşını yazar. Script ona sıradaki kimlik numarasını verir. `!kimlik goster` kartı beş blok içindeki herkesin sohbetine yazar.

## Kurulum

1. `kimlik-karti` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `kimlik-karti`, fonksiyon `main`.

Denemek için `!kimlik` yaz, formu doldur, sonra `!kimlik goster` yaz. İlk kayıt ücretsizdir, sonraki değişiklikler cüzdandan ödenir.

## Kod

İndir: [kimlik-karti.js](../../raw/ornekler/sunucu-rp/kimlik-karti.js)

```javascript
// kimlik-karti.js: roleplay adı, yaş ve kimlik numarası; yakındakilere gösterme
// Tetikleyici: player_chat -> main   Komutlar: !kimlik, !kimlik goster

var UZAKLIK = 5;                   // kimliği kaç blok içindekiler görür
var DEGISTIRME_BEDELI = 1000;      // ilk kayıt ücretsizdir

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m === "!kimlik") { c.cancel(); form(c, p); }
    else if (m === "!kimlik goster" || m === "!kimlik göster") { c.cancel(); goster(c, p); }
}
```
