# Örnek: Meslek seçme menüsü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](meslek-menusu.md) · [sonraki](meslek-menusu-3.md)

## Kod (devam)

```javascript
// izinli: true olanı oyuncu kendisi seçemez, yönetici verir
var MESLEKLER = [
    { id: "madenci", ad: "Madenci", aciklama: "Maden kırdıkça kazanır.", izinli: false },
    { id: "oduncu",  ad: "Oduncu",  aciklama: "Odun kestikçe kazanır.",  izinli: false },
    { id: "ciftci",  ad: "Çiftçi",  aciklama: "Olgun ürün biçer.",       izinli: false },
    { id: "avci",    ad: "Avcı",    aciklama: "Canavar avlar.",          izinli: false },
    { id: "taksi",   ad: "Taksici", aciklama: "Çağrılara gider.",        izinli: false },
    { id: "polis",   ad: "Polis",   aciklama: "Düzeni sağlar.",          izinli: true },
    { id: "doktor",  ad: "Doktor",  aciklama: "Yaralıları kaldırır.",    izinli: true }
];

function bul(id)
{
    for (var i = 0; i < MESLEKLER.length; i++) if (MESLEKLER[i].id === id) return MESLEKLER[i];

    return null;
}

function simdiki(p)
{
    return bul(String(p.getStates().getString(MESLEK)));
}

function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var ben = simdiki(p), ui = mappet.createUI(c, "handler").background();

    ui.label("§6§lİŞ BULMA KURUMU").rx(0.5, -120).ry(0.5, -110).wh(240, 14);
    ui.label("§7Mesleğin: §f" + (ben ? ben.ad : "yok")).rx(0.5, -120).ry(0.5, -94).wh(240, 14);

    for (var i = 0; i < MESLEKLER.length; i++)
    {
        var m = MESLEKLER[i];

        ui.button((m.izinli ? "§8" : "§f") + m.ad + " §7- " + m.aciklama).id("m_" + m.id)
            .enabled(!m.izinli && m !== ben).rx(0.5, -120).ry(0.5, -76 + i * 22).wh(240, 20);
    }

    ui.button("§cİşten ayrıl").id("ayril").enabled(ben !== null).rx(0.5, -120).ry(0.5, -70 + MESLEKLER.length * 22).wh(240, 20);

    p.openUI(ui, true);
}
```
