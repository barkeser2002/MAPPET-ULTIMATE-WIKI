# Örnek: Boss sunağı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](boss-sunagi-2.md) · [sonraki](boss-sunagi-4.md)

## Kod (devamı)

```javascript
function sayim(c)
{
    var kalan = Number(mappet.get("sunak.kalan"));
    var dunya = c.getWorld();
    var x = DOGUS.x, y = DOGUS.y, z = DOGUS.z;

    if (kalan <= 0) { dogur(c); return; }

    dunya.playSound("minecraft:block.note.basedrum", x, y, z, 3, 0.5 + (SAYIM_SN - kalan) * 0.1);
    dunya.spawnParticles(mappet.getParticleType("flame"), true, x, y + 1, z, 60, 0.5 * kalan, 1, 0.5 * kalan, 0.02);
    mappet.set("sunak.kalan", kalan - 1);
    c.scheduleScript("sayim", 20);
}

function dogur(c)
{
    mappet.set("sunak.sayim", false);
    c.executeCommand("summon minecraft:lightning_bolt " + DOGUS.x + " " + DOGUS.y + " " + DOGUS.z);

    var boss = c.getWorld().spawnNpc(BOSS, DOGUS.x, DOGUS.y, DOGUS.z);

    if (!boss)
    {
        c.send("§cPanelde \"" + BOSS + "\" adında bir NPC yok.");
        return;
    }

    c.getServer().getStates().setString("sunak.boss", boss.getUniqueId());
}

function bossOldu(c)
{
    var st = c.getServer().getStates();

    st.setString("sunak.boss", "");
    st.setNumber("sunak.hazir", Date.now() + BEKLEME_DK * 60000);
    c.send("§6✹ " + BOSS_ADI + " yenildi. Sunak " + BEKLEME_DK + " dakika sonra yeniden yakılabilir.");
}

function sure(ms)
{
    var sn = Math.ceil(ms / 1000);

    return Math.floor(sn / 60) + " dk " + (sn % 60) + " sn";
}
```

## Ayarlar

- `SUNAK`: tıklanan blok. `DOGUS`: bossun çıktığı yer.
- `BOSS`: NPC'nin panel kimliği.
- `ANAHTAR`, `BEKLEME_DK`, `SAYIM_SN`.
