# Örnek: Başvuru formu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](basvuru-formu-5.md)

## Kod (devam)

```javascript
function inceleIsle(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");
    var liste = hepsi(c);
    var b = kendi(liste, String(ctx.getData().getString("secili")));

    if (!b) return;
    if (son === "secili") { ctx.get("ozet").label(ozet(b)); return; }
    if (son !== "onay" && son !== "red") return;

    if (b.durum !== "bekliyor") { incele(c); return; }       // başka bir yetkili önce davranmış

    b.durum = son;

    var oyuncu = c.getServer().getPlayer(b.ad);

    if (oyuncu) { bildir(oyuncu, b); b.bildirildi = true; }

    hepsiniYaz(c, liste);
    incele(c);                                       // listeyi yenile
}

function bildir(p, b) { p.send(b.durum === "onay" ? "§aBaşvurun onaylandı!" : "§cBaşvurun reddedildi."); }

function giris(c)
{
    var p = c.getSubject();
    var liste = hepsi(c);
    var b = kendi(liste, String(p.getName()));

    if (!b || b.durum === "bekliyor" || b.bildirildi) return;

    bildir(p, b);
    b.bildirildi = true;
    hepsiniYaz(c, liste);
}
```

## Geliştirme fikirleri

- Onaylanınca rütbe veren bir komut çalıştırmak.
- Reddedilene yeniden başvuru için bekleme süresi koymak.

## İlgili sayfalar

- [Rehber: bileşenler ve değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
- [Rehber: JSON ile veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Rehber: yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md)
- [Rehber: state temelleri](../../rehberler/veri-saklama/state-temelleri.md)
