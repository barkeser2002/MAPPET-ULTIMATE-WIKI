# KafaEyByPolat.js — main() (satır 100)

[← KafaEyByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
    if (Number(states.getNumber(K_AKTIF)) === 1)
    {
        // Zaten eğikti -> KALK
        c.setValue("faz", "kalk");
        c.setValue("baslangicPitch", Number(states.getNumber(K_PITCH)));
    }
    else
    {
        // Eğik değildi -> EĞİL (bakış yönünü ve eski pitch'i hatırla)
        states.setNumber(K_AKTIF, 1);
        states.setNumber(K_YAW, Number(hedef.getYaw()));
        states.setNumber(K_PX, Number(hedef.getPosition().x));
        states.setNumber(K_PY, Number(hedef.getPosition().y));
        states.setNumber(K_PZ, Number(hedef.getPosition().z));
        states.setNumber(K_PITCH0, Number(hedef.getPitch()));
        states.setNumber(K_PITCH, Number(hedef.getPitch()));

        c.setValue("faz", "egil");
        c.setValue("baslangicPitch", Number(hedef.getPitch()));
    }

    c.setValue("ilk", true);
    c.setValue("sahipAd", String(player.getName()));
    c.scheduleScript("animTick", 1);
}
```
