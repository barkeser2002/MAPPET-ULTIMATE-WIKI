# Örnek: Oyuncudan oyuncuya fatura

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](fatura-2.md) · [sonraki](fatura-4.md)

## Kod (devam)

```javascript
function faturaAl(p)
{
    var f = bekleyen(p);

    mappet.set("fatura." + p.getUniqueId(), "");        // tek kullanımlık

    return f;
}

function ode(c, p)
{
    var f = faturaAl(p);

    if (!f) { p.send("§7Bekleyen faturan yok ya da süresi doldu."); return; }

    var kesen = c.getServer().getEntity(f.kesen), st = p.getStates();

    if (!kesen) { p.send("§cFaturayı kesen oyundan çıkmış."); return; }
    if (st.getNumber(PARA) < f.tutar) { p.send("§cParan yetmiyor."); kesen.send("§c" + p.getName() + " ödeyemedi."); return; }

    st.setNumber(PARA, st.getNumber(PARA) - f.tutar);
    kesen.getStates().setNumber(PARA, kesen.getStates().getNumber(PARA) + f.tutar);
    p.send("§aÖdendi: " + f.tutar + " TL (" + f.aciklama + ")");
    kesen.send("§a" + p.getName() + " ödedi: +" + f.tutar + " TL");
}

function reddet(c, p)
{
    var f = faturaAl(p), kesen = f ? c.getServer().getEntity(f.kesen) : null;

    p.send(f ? "§7Fatura reddedildi." : "§7Bekleyen faturan yok.");

    if (kesen) kesen.send("§c" + p.getName() + " faturayı reddetti.");
}
```

## Ayarlar

- `SURE_MS`: faturanın geçerli olduğu süre. 60000 bir dakikadır.
- `UZAKLIK`: müşteri en çok kaç blok uzakta olabilir.

## Nasıl çalışır

- Düğme, `run_command` tıklama olayıdır. Tıklayınca oyuncu `!ode` yazmış gibi olur ve aynı script yeniden çalışır.
- Fatura `mappet.set` ile bellekte tutulur, çünkü bir dakika yaşar. Sunucu yeniden başlarsa silinir.
- Müşterinin bekleyen faturası varken ikinci fatura kesilemez. Kesilebilseydi, müşteri küçük faturayı öderken araya büyük bir fatura sokulabilirdi.
- `faturaAl` kaydı okurken siler. Düğmeye iki kez basmak iki kez ödetmez.
