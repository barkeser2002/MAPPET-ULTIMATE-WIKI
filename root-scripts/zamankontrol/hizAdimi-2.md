# zamankontrol.js — hizAdimi() (satır 1425)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hizAdimi.md)

```javascript
            if (yavas) efektVer(e, "mining_fatigue", 11, tier.kazma);
            else efektVer(e, "haste", 11, tier.kazma);
        }
        else if (e.isLivingBase())
        {
            if (yavas) efektVer(e, "slowness", 11, tier.pot);
            else efektVer(e, "speed", 11, tier.pot);
        }
        else
        {
            var mo = e.getMotion();
            var hx = sinirla(mo.x * tier.motion, maksYatay);
            var hy = sinirla(mo.y * tier.motion, maksDikey);
            var hz = sinirla(mo.z * tier.motion, maksYatay);

            e.addMotion(hx - mo.x, hy - mo.y, hz - mo.z);
        }
    }

    // yarıçap dışına çıkanları eski hızına döndür
    var ks = anahtarlar(D.get("hiz"));

    for (var k = 0; k < ks.length; k++)
    {
        var son = D.get("hiz").get(ks[k]);

        if (son !== sayac)
        {
            var dis = varlikBul(c, ks[k]);

            if (dis) hizSifirlaVarlik(dis);

            D.get("hiz").remove(ks[k]);
        }
    }

    // dünya saati
    if (tier.zaman < 0)
    {
        if (sayac % (-tier.zaman) !== 0) w.setTime(w.getTime() - 1);
    }
    else
    {
        w.setTime(w.getTime() + tier.zaman);
    }

    c.scheduleScript("zsHiz", 1);
}
```
