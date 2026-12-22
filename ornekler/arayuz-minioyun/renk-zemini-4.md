# Örnek: Renk zemini

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](renk-zemini-3.md) · [sonraki](renk-zemini-5.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!yetkiliMi(p)) return;
    if (oku()) { p.send("§eOyun zaten sürüyor. Bitirmek için iptal fonksiyonunu çalıştır."); return; }

    // Önceki oyun yarıda kaldıysa önce onar
    if (!geriKoy(c)) { p.send("§eEski zemin onarılamadı: arenanın yanında dur ve yeniden dene."); return; }

    var liste = c.getServer().getAllPlayers(), s = { oyuncu: [], izleyen: [], tur: 0, karo: [], renk: 0, jeton: String(Math.random()) };

    for (var i = 0; i < liste.size(); i++) if (icerde(liste.get(i))) s.oyuncu.push(String(liste.get(i).getName()));

    if (s.oyuncu.length < EN_AZ) { p.send("§eZeminde en az " + EN_AZ + " oyuncu olmalı."); return; }

    s.izleyen = s.oyuncu.slice();
    sakla(c);
    yeniTur(c, s);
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

// Karoları rastgele boyar. Seçilen renk zeminde kesinlikle vardır, çünkü boyanan bir karodan alınır.
function yeniTur(c, s)
{
    s.tur++;

    for (var i = 0; i < KARO * KARO; i++) s.karo[i] = Math.floor(Math.random() * RENK.length);

    s.renk = s.karo[Math.floor(Math.random() * s.karo.length)];
    yaz(s);
    boya(c, s, -1);

    var r = RENK[s.renk], sure = Math.max(EN_KISA, ILK_SURE - (s.tur - 1) * KISALMA), jeton = s.jeton;

    herkese(c, s, function (o) { baslik(o, r[2] + "§l" + r[1], "§7Tur " + s.tur, 30); });
    bekle(c, jeton, sure, sure);
}
```
