# Örnek: Athena diyalog

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](athena-diyalog-3.md)

## Kod (devam)

```javascript
function yazdir(c, ad, satir, no, harf, jeton)
{
    var p = c.getServer().getPlayer(ad), d = durum(ad), ui = p ? p.getAthenaUI() : null;

    // Oyuncu seçim yapıp başka sahneye geçtiyse jeton değişmiştir
    if (!ui || ui.isClosed() || !d || d.jeton !== jeton) return;

    ui.text("m_" + no, satir[no].substring(0, harf));

    if (harf >= satir[no].length) { no++; harf = 0; }        // satır bitti, sonrakine geç
    if (no >= satir.length) return;
    if (harf % 9 === 0) p.playStaticSound("minecraft:block.note.hat", 0.15, 1.6);

    c.scheduleScript(1, function (x) { yazdir(x, ad, satir, no, harf + HIZ, jeton); });
}

function handler(c)
{
    if (String(c.getValue("kind")) !== "button") return;

    var p = c.getSubject(), d = durum(p.getName());

    if (!d || !SAHNE[d.sahne]) return;

    var s = SAHNE[d.sahne].secenek[Number(String(c.getValue("id")).substring(2))];

    if (!s) return;
    if (s.yap) s.yap(c, p);

    if (s.git === "") p.closeAthenaUI();
    else ac(c, p, s.git);
}
```

## Geliştirme fikirleri

- Göreve göre farklı ilk sahne açmak.
- Tıklayınca yazının tamamını göstermek.

## İlgili sayfalar

- [Rehber: Athena UI kavramları](../../rehberler/athena-arayuz/kavramlar.md)
- [Rehber: Athena UI sık hatalar](../../rehberler/athena-arayuz/sik-hatalar.md)
- [Rehber konusu: NPC yönetimi](../../rehberler/npc/index.md)
