# simbiyotkubbe.js — fazAktif() (satır 479)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](fazAktif.md)

```javascript
    if (now - num(st, "kb.t_dmg", 0) >= plan[1] * 1000)
    {
        st.setNumber("kb.t_dmg", now);

        var toplam = num(st, "kb.hasar", 0);

        for (i = 0; i < ps.length; i++)
        {
            if (muafMi(ps[i], st)) continue;

            var hp = 0;

            try { hp = Number(ps[i].getHp()); } catch (err2) { }

            var dmg = plan[0] * carpan;

            if (!ayar.lethal) dmg = Math.min(dmg, Math.max(0, hp - 1));

            if (dmg <= 0) continue;

            try { ps[i].damage(dmg); toplam += dmg; } catch (err3) { }

            ses(ps[i], "minecraft:entity.player.hurt_freeze", 0.5, 1.0);

            try { if (Math.random() < 0.4) ps[i].send(SS + "b\u2744 " + SS + "7So\u011fuktan donuyorsun..."); } catch (e4) { }
        }

        st.setNumber("kb.hasar", toplam);
    }

    // aktif mesaj + ortam sesi
    for (i = 0; i < ps.length; i++)
    {
        if (!muafMi(ps[i], st) && now % 2000 < 260) hudMesaji(ps[i], st, gecen, bitis, now);
    }

    if (now - num(st, "kb.t_amb", 0) > AYAR.sesAralikSn * 1000)
    {
        st.setNumber("kb.t_amb", now);

        var sesler = [["minecraft:ambient.cave", 0.7, 0.6], ["minecraft:entity.wither.ambient", 0.3, 0.5],
            ["minecraft:entity.lightning.thunder", 0.4, 0.7], ["minecraft:block.portal.ambient", 0.5, 0.5], ["minecraft:entity.enderdragon.growl", 0.2, 0.5]];

        for (i = 0; i < ps.length; i++)
        {
            var s = sesler[Math.floor(Math.random() * sesler.length)];

            ses(ps[i], s[0], s[1], s[2]);
        }
    }

    return 4;
}
```
