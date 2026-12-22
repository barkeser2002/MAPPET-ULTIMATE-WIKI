# Örnek: Athena kasa kırma

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](athena-kasa-kirma-4.md)

## Kod (devam)

```javascript
function dene(c, p, ui, s)
{
    var sonuc = karsilastir(s.sifre, s.secim);
    var isaret = new Array(sonuc.yerinde + 1).join("+") + new Array(sonuc.baska + 1).join("o");

    ui.text("g_" + s.deneme, s.secim.join(" ") + "    " + (isaret === "" ? "yok" : isaret));
    ui.color("g_" + s.deneme, sonuc.yerinde === HANE ? "green" : "text");
    s.deneme++;
    s.ceza = Date.now() + CEZA_SN * 1000;    // ekranı kapatıp açarak yeni hak alınamaz
    ui.text("hak", "Kalan hak: " + (HAK - s.deneme));

    if (sonuc.yerinde === HANE)
    {
        s.bitti = true;
        p.getStates().setNumber("kasa_acildi", 1);
        ui.close();
        p.playStaticSound("minecraft:block.iron_door.open", 1, 1);
        basarili(c, p);
    }
    else if (s.deneme >= HAK)
    {
        s.bitti = true;
        ui.close();
        basarisiz(c, p);
    }
    else p.playStaticSound("minecraft:block.note.bass", 0.6, 0.8);
}
```

## Geliştirme fikirleri

- Alarmda nöbetçi NPC çağırmak.
- Maymuncuk eşyasını harcatmak.

## İlgili sayfalar

- [Rehber: Athena UI kavramları](../../rehberler/athena-arayuz/kavramlar.md)
- [Zamanlama çubuğu](zamanlama-cubugu.md)
- [Örnek: anahtarlı kapı](../sunucu-rp/anahtarli-kapi.md)
