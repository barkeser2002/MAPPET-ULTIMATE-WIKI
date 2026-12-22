# Örnek: Athena ışıkları söndür

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](athena-isiklar-3.md)

## Kod (devam)

```javascript
function handler(c)
{
    if (String(c.getValue("kind")) !== "button") return;

    var p = c.getSubject(), id = String(c.getValue("id")), ad = String(p.getName());

    if (id === "kapat") { p.closeAthenaUI(); return; }
    if (id === "yeni") { yeniOyun(p); return; }

    var s = oku(ad);

    if (!s || s.bitti) return;

    var ui = p.getAthenaUI(), degisen = bas(s.tahta, Number(id.substring(2)));

    s.hamle++;

    for (var i = 0; i < degisen.length; i++) lamba(ui, s.tahta, degisen[i]);     // yalnızca değişen lambalar

    ui.text("hamle", "Hamle: " + s.hamle);
    p.playStaticSound("minecraft:block.note.hat", 0.5, 1.2);

    if (yananSayisi(s.tahta) === 0)
    {
        var st = p.getStates(), rekor = st.getNumber("isiklar_rekor");

        s.bitti = true;
        ui.text("durum", "Hepsi söndü!");
        p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1);

        if (rekor === 0 || s.hamle < rekor) { st.setNumber("isiklar_rekor", s.hamle); ui.text("rekor", "Yeni rekor: " + s.hamle); }
    }

    yaz(ad, s);
}
```

## Geliştirme fikirleri

- Çözülünce kapı açan bir sır odası kilidi yapmak.
- Seviye seviye büyüyen tahta.

## İlgili sayfalar

- [Rehber: Athena UI kavramları](../../rehberler/athena-arayuz/kavramlar.md)
- [Rehber: ızgara oyunu](../../rehberler/oyunlar/izgara-oyunu.md)
- [Örnek: anahtarlı kapı](../sunucu-rp/anahtarli-kapi.md)
