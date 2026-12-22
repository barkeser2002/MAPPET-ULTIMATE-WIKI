# Çalışma İ4: Tek döngü, çok bölge

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](tek-dongu-2.md) · [sonraki](tek-dongu-4.md)

```javascript
function tur(c)
{
    var w = c.getWorld(), liste = bolgeler(), kalan = [], simdi = Date.now();

    mappet.set(NABIZ, Number(w.getTotalTime()));

    for (var i = 0; i < liste.length; i++)
    {
        if (liste[i].bitis <= simdi) continue;

        kalan.push(liste[i]);

        try { bolgeIsle(w, liste[i]); }
        catch (e) { mappet.getLogger().error("sifa bolgesi: " + e); }
    }

    mappet.set(LISTE, JSON.stringify(kalan));

    if (kalan.length === 0) { mappet.set(NABIZ, 0); return; }

    c.scheduleScript(ARALIK - 1, function (e) { tur(e); });
}

function bolgeIsle(w, b)
{
    var tip = mappet.getParticleType("happyVillager");

    for (var i = 0; i < 16; i++)
    {
        var aci = i / 16 * Math.PI * 2;

        w.spawnParticles(tip, false, b.x + Math.cos(aci) * b.r, b.y + 0.1, b.z + Math.sin(aci) * b.r, 1, 0, 0, 0, 0);
    }

    var icindekiler = w.getEntities(b.x, b.y, b.z, b.r);

    for (var k = 0; k < icindekiler.size(); k++)
    {
        var e = icindekiler.get(k);

        if (e.isPlayer() && e.getHp() > 0 && e.getHp() < e.getMaxHp()) e.setHp(Math.min(e.getMaxHp(), e.getHp() + 1));
    }
}
```

## Neden böyle

- Bölge bir kayıttır, bir süreç değil. Kurmak listeye satır eklemektir; bitirmek satırı listeden düşmektir. İşi yapan tek döngü, o an listede ne varsa onu gezer.
- Döngü hiçbir oyuncuya bağlı değil: `tur` özneye hiç bakmaz. Bölgeyi kuran oyuncu çıksa da döngü döner. Zamanlanan fonksiyonlar özne çıkınca iptal olmaz; yalnızca `getSubject()` geçersizleşir.
- `donguyuSagla` her kurulumda çağrılır ve çoğu zaman hiçbir şey yapmaz. Nabız iki turdan eskiyse döngü ölmüştür ve yenisi kurulur; tazeyse dokunulmaz. Sonuç: en çok bir döngü, en az bir döngü.
