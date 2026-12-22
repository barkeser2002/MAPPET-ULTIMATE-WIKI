# Örnek: Dalga savaşı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](dalga-savasi.md) · [sonraki](dalga-savasi-3.md)

## Kod (devamı)

```javascript
function basla(c)
{
    var npc = c.getSubject(), p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;
    if (oku()) { p.send("§6[Komutan] §fSavaş sürüyor, yerini al!"); return; }

    yaz({ dalga: -1, bekle: ARA_SN, dusman: [], toplam: 0 });
    c.send("§c⚔ " + p.getName() + " savunma çanını çaldı! Köyü korumak isteyen meydana gelsin.");
    dongu(c);
}

// Saniyede bir çalışır; savaş bitince kendini yeniden planlamaz
function dongu(c)
{
    var s = oku();

    if (!s) return;

    var ekip = savunanlar(c);

    if (s.dalga >= 0 && ekip.length === 0) { bitir(c, s, false); return; }

    if (s.bekle > 0)
    {
        s.bekle--;
        herkese(ekip, "§eSıradaki dalga: §f" + s.bekle + " sn");

        if (s.bekle === 0) dalgaCikar(c, s, ekip);
    }
    else
    {
        s.dusman = yasayanlar(c, s.dusman);
        herkese(ekip, "§cDalga " + (s.dalga + 1) + "/" + DALGALAR.length + " §7| §fkalan düşman: " + s.dusman.length);

        if (s.dusman.length === 0)
        {
            if (s.dalga === DALGALAR.length - 1) { bitir(c, s, true); return; }

            s.bekle = ARA_SN;

            for (var i = 0; i < ekip.length; i++) ekip[i].send("§aDalga temizlendi! Yaralarınızı sarın.");
        }
    }

    yaz(s);
    c.scheduleScript("dongu", 20);
}
```
