# Örnek: Eriyen zemin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/8 · [önceki](eriyen-zemin-4.md) · [sonraki](eriyen-zemin-6.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!yetkiliMi(p)) return;
    if (oku()) { p.send("§eOyun zaten sürüyor. Bitirmek için iptal fonksiyonunu çalıştır."); return; }

    if (c.getServer().getStates().has("eriyen_zemin"))
    {
        onar(c, 0);
        p.send("§eÖnceki oyundan kalan zemin onarılıyor. Arenanın yanında dur ve birazdan yeniden dene.");
        return;
    }

    if ((X2 - X1 + 1) * (Z2 - Z1 + 1) > 961) { p.send("§cZemin çok büyük: en çok 31x31."); return; }

    var liste = c.getServer().getAllPlayers(), s = { oyuncu: [], izleyen: [], sil: [], t: 0, bas: 0, jeton: String(Math.random()) };

    for (var i = 0; i < liste.size(); i++) if (icerde(liste.get(i))) s.oyuncu.push(String(liste.get(i).getName()));

    if (s.oyuncu.length < EN_AZ) { p.send("§eZeminde en az " + EN_AZ + " oyuncu olmalı."); return; }

    s.izleyen = s.oyuncu.slice();
    sakla(c);
    yaz(s);
    geriSay(c, HAZIRLIK, s.jeton);
}

// Düşen, uçan, arenadan çıkan ya da boyut değiştiren elenir
function disarida(o)
{
    var k = o.getPosition();

    return o.getDimension() !== BOYUT || o.isFlying() || k.y < DUSUS_Y || k.x < X1 - 1 || k.x > X2 + 2 || k.z < Z1 - 1 || k.z > Z2 + 2;
}

function herkese(c, s, is)
{
    for (var i = 0; i < s.izleyen.length; i++)
    {
        var o = c.getServer().getPlayer(s.izleyen[i]);

        if (o) is(o);
    }
}

function baslik(o, ust, alt, sure)
{
    o.sendTitleDurations(0, sure, 4);
    o.sendTitle(ust);
    o.sendSubtitle(alt);
}
```
