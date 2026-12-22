# Örnek: Bakım modu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](bakim-modu-2.md) · [sonraki](bakim-modu-4.md)

## Kod (devam)

```javascript
function bosalt(c)
{
    var hepsi = c.getServer().getAllPlayers(), adlar = [];

    // Atma sırasında liste değişir: önce adları topla
    for (var i = 0; i < hepsi.size(); i++) if (!yetkili(hepsi.get(i))) adlar.push(String(hepsi.get(i).getName()));

    adlar.forEach(function (ad) { c.executeCommand("kick " + ad + " " + MESAJ); });
}

function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || c.getServer().getStates().getNumber(ANAHTAR) !== 1) return;

    if (yetkili(p)) { p.send("§c[Bakım] §7Bakım modu açık."); return; }

    var ad = String(p.getName());

    // Giriş tamamlanmadan atma; bu arada bakım bitmiş olabilir
    c.scheduleScript(10, function (e)
    {
        var acik = e.getServer().getStates().getNumber(ANAHTAR) === 1;

        if (acik && e.getServer().getPlayer(ad)) e.executeCommand("kick " + ad + " " + MESAJ);
    });
}
```

## Ayarlar

- `MESAJ`: atılan oyuncunun gördüğü yazı. Bu metin komuta gittiği için içine oyuncunun yazdığı bir şeyi koyma.
- `ANAHTAR`: bakım durumunu tutan sunucu state'i.

## Nasıl çalışır

- Durum sunucu state'inde durduğu için yeniden başlatma bakımı kapatmaz. İşin bitince `!bakim kapat` yazmayı unutma.
- Her geri sayımın `bakim.tur` numarası vardır. Yeni bir sayım başlayınca numara değişir ve eskisi durur. Bu olmasaydı bakımı kapatıp yeniden açtığında eski sayım oyuncuları erken atabilirdi.
- `kick` komutuna yalnız sunucudan okunan oyuncu adı ve sabit `MESAJ` girer. `c.executeCommand` metnindeki `${...}` değerlendirildiği için oyuncu yazısını komuta eklemek tehlikelidir.
