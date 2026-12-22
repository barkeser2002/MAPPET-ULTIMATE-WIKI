# Örnek: Kronometre

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](kronometre.md) · [sonraki](kronometre-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), s = oku(ad);

    if (s) { bitir(p, ad, s); return; }

    s = { bas: Date.now(), turlar: [] };
    mappet.set("krono." + ad, JSON.stringify(s));
    p.playStaticSound("minecraft:block.note.pling", 0.7, 1.5);
    dongu(c, ad, s.bas);
}

function dongu(c, ad, bas)
{
    var p = c.getServer().getPlayer(ad), s = oku(ad);

    // Başlangıç zamanı aynı zamanda jetondur: yeni kronometre eski döngüyü durdurur
    if (!s || s.bas !== bas) return;
    if (!p) { mappet.set("krono." + ad, null); return; }     // oyundan çıktı: ölçümü sil

    var enIyi = p.getStates().getNumber("krono_eniyi");

    p.sendActionBar("§f§l" + sureYaz(Date.now() - bas)
        + (s.turlar.length > 0 ? " §7tur " + (s.turlar.length + 1) : "")
        + (enIyi > 0 ? " §8en iyi " + sureYaz(enIyi) : ""));
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, bas); });
}

function tur(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), s = oku(ad);

    if (!s) return;

    var gecen = Date.now() - s.bas;
    var onceki = s.turlar.length > 0 ? s.turlar[s.turlar.length - 1] : 0;

    s.turlar.push(gecen);
    mappet.set("krono." + ad, JSON.stringify(s));
    p.send("§7Tur " + s.turlar.length + ": §f" + sureYaz(gecen - onceki) + " §8(toplam " + sureYaz(gecen) + ")");
    p.playStaticSound("minecraft:block.note.hat", 0.7, 1.2);
}
```
