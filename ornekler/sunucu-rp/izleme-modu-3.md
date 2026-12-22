# Örnek: İzleme modu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](izleme-modu-2.md) · [sonraki](izleme-modu-4.md)

## Kod (devam)

```javascript
function bitir(p)
{
    var ham = String(p.getStates().getString(ANAHTAR));

    if (!ham) { p.send("§7İzleme modunda değilsin."); return; }

    var o = JSON.parse(ham);

    if (p.getDimension() !== o.boyut) p.setDimension(o.boyut);

    p.dismount();
    p.setPosition(o.x, o.y, o.z);
    p.setGameMode(o.mod);
    p.setFallDistance(0);
    p.getStates().reset(ANAHTAR);
    p.send("§aİzleme bitti.");
}

// İzlerken çıkan yetkili, tekrar girince eski yerine döner
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !String(p.getStates().getString(ANAHTAR))) return;

    var ad = String(p.getName());

    // Giriş tamamlanmadan ışınlama; yarım saniye içinde tekrar çıkarsa kayıt durur, sonraki girişte döner
    c.scheduleScript(10, function (e)
    {
        var q = e.getServer().getPlayer(ad);

        if (q && String(q.getStates().getString(ANAHTAR))) bitir(q);
    });
}

// Yetkisi izlerken alınan kişi izleyici modunda kalmasın
function denetle(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i);

        if (String(p.getStates().getString(ANAHTAR)) && !yetkili(p)) bitir(p);
    }
}
```

## Ayarlar

- `ANAHTAR`: dönüş yerini tutan oyuncu state'i. Değiştirmen gerekmez.

## Nasıl çalışır

- Dönüş yeri bellekte değil oyuncunun `rp_izleme` state'inde durur. Yetkili izlerken çıksa ya da sunucu kapansa bile `giris` onu geri döndürür.
- İzlerken başka bir hedefe geçersen ilk kayıt korunur. Kayıt yenilenseydi `!izle bitir` seni evine değil önceki hedefin yanına götürürdü.
