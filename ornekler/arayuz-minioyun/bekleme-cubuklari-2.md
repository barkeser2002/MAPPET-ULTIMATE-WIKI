# Örnek: Bekleme çubukları

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](bekleme-cubuklari.md) · [sonraki](bekleme-cubuklari-3.md)

## Kod (devam)

```javascript
// sure: saniye. yap: yetenek kullanılınca çalışan iş.
var YETENEK = {
    hiz:    { ad: "Hız",    renk: "§b", sure: 8,  yap: function (p) { iksir(p, "speed", 4, 2); } },
    kalkan: { ad: "Kalkan", renk: "§6", sure: 15, yap: function (p) { iksir(p, "resistance", 5, 2); } },
    can:    { ad: "Şifa",   renk: "§a", sure: 20, yap: function (p) { p.setHp(Math.min(p.getMaxHp(), p.getHp() + 8)); } }
};
var SIRA = ["hiz", "kalkan", "can"];

function iksir(p, ad, saniye, seviye) { p.applyPotion(mappet.getPotion(ad), saniye * 20, seviye - 1, false); }

function hiz(c) { kullan(c, "hiz"); }

function kalkan(c) { kullan(c, "kalkan"); }

function can(c) { kullan(c, "can"); }

// Bitiş zamanları gerçek saatle (ms) tutulur: { hiz: 1700000000000, ... }
function oku(ad)
{
    var ham = mappet.get("bekleme." + ad);

    return ham ? JSON.parse(String(ham)) : {};
}

function kullan(c, id)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), s = oku(ad), y = YETENEK[id];

    if (s[id] && s[id] > Date.now())
    {
        p.playStaticSound("minecraft:block.note.bass", 0.6, 0.6);
        return;                              // kalan süre zaten çubukta görünüyor
    }

    y.yap(p);
    s[id] = Date.now() + y.sure * 1000;
    mappet.set("bekleme." + ad, JSON.stringify(s));
    p.playStaticSound("minecraft:block.note.pling", 0.6, 1.6);

    // Döngü zaten çalışıyorsa ikincisini başlatma
    if (!mappet.get("bekleme.dongu." + ad)) goster(c, ad);
}
```
