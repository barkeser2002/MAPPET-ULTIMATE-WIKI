# Örnek: Athena ayarlar menüsü

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](athena-ayarlar.md) · [sonraki](athena-ayarlar-3.md)

## Kod

```javascript
// KİŞİSEL AYARLAR - Tek ayar tablosu, iki arayüz: Athena varsa tuval, yoksa Mappet menüsü.
// Kurulum: main -> tuş, giris -> player_login ve player_respawn tetikleyicileri (ayarları yeniden uygular).
// Athena bölümü Mappet 1.3.18+ ve athena-ui 1.6.0+ ister; yedek menü her sürümde açılır.

// tur "sayi": alt-ust arası kaydırıcı, "acik": aç/kapa
var AYAR = [
    { id: "yurume", ad: "Yürüme hızı",  tur: "sayi", alt: 5, ust: 20, ilk: 10 },
    { id: "ucus",   ad: "Uçuş hızı",    tur: "sayi", alt: 2, ust: 20, ilk: 5 },
    { id: "gece",   ad: "Gece görüşü",  tur: "acik", ilk: 0 },
    { id: "ses",    ad: "Menü sesleri", tur: "acik", ilk: 1 }
];

function deger(p, a)
{
    var st = p.getStates();

    return st.has("ayar_" + a.id) ? st.getNumber("ayar_" + a.id) : a.ilk;
}

function bul(id)
{
    for (var i = 0; i < AYAR.length; i++) if (AYAR[i].id === id) return AYAR[i];

    return null;
}

function kaydet(p, a, v)
{
    if (a.tur === "sayi") v = Math.max(a.alt, Math.min(a.ust, Math.round(v)));

    p.getStates().setNumber("ayar_" + a.id, v);
    uygula(p, a.id, v);
}

// Ayarın oyundaki etkisi. Kaydırıcı sürüklenirken sık çağrılır: ağır iş koyma.
function uygula(p, id, v)
{
    if (id === "yurume") p.setWalkSpeed(v / 100);                    // Minecraft varsayılanı 0.1
    else if (id === "ucus") p.setFlySpeed(v / 100);                  // varsayılan 0.05
    else if (id === "gece")
    {
        var gorus = mappet.getPotion("night_vision");

        if (v === 1) p.applyPotion(gorus, 20 * 60 * 60, 0, false);   // 1 saat
        else p.removePotion(gorus);
    }
}
```
