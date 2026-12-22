# Örnek: Athena oyuncu listesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](athena-oyuncu-listesi-3.md)

## Kod (devam)

```javascript
function handler(c)
{
    if (String(c.getValue("kind")) !== "button") return;

    var p = c.getSubject(), id = String(c.getValue("id")), s = oku(p);

    if (id === "kapat") { p.closeAthenaUI(); return; }

    if (id === "geri") s.sayfa--;
    else if (id === "ileri") s.sayfa++;
    else if (id.indexOf("s_") === 0)
    {
        var ad = adlar(c)[s.sayfa * SATIR + Number(id.substring(2))];

        if (!ad) return;

        s.secili = ad;
    }
    else if (id === "git" && yetkiliMi(p))
    {
        var o = c.getServer().getPlayer(s.secili);

        if (!o || o.getDimension() !== p.getDimension()) return;

        var k = o.getPosition();

        p.closeAthenaUI();
        p.setPosition(k.x, k.y, k.z);
        return;
    }

    yaz(p, s);
    doldur(c, p);
}
```

## Geliştirme fikirleri

- “Yanıma çağır” ve “Dondur” düğmeleri eklemek.
- Listeyi bölüme ya da rütbeye göre sıralamak.

## İlgili sayfalar

- [Rehber: Athena UI kavramları](../../rehberler/athena-arayuz/kavramlar.md)
- [Rehber: oyuncu seçme listesi](../../rehberler/arayuz/oyuncu-secici.md)
- [Rehber: yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md)
- [Rehber: ışınlanma](../../rehberler/hareket/isinlanma.md)
