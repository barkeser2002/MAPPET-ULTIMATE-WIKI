# Proje P6: Parkur

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](parkur.md) · [sonraki](parkur-3.md)

## Adım 2: başlatma

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var jeton = p.getStates().add("parkur_jeton", 1);
    var kosu = { ad: String(p.getName()), jeton: jeton, bas: Date.now(), sira: 1 };

    geriAl(p, NOKTA[0]);
    p.sendTitle("§aBaşla!");
    dongu(c, kosu);
}

function geriAl(p, n)
{
    p.setMotion(0, 0, 0);
    p.setPosition(n.x, n.y, n.z);
    p.setFallDistance(0);
}
```

`sira: 1` "gidilecek nokta 1 numara" demektir; 0 numaradan, başlangıçtan zaten geçildi. Yeniden başlatmak jetonu artırır ve eski koşunun döngüsünü bitirir.

## Adım 3: koşu döngüsü

```javascript
function dongu(c, k)
{
    var p = c.getServer().getPlayer(k.ad);

    if (!p || p.getStates().getNumber("parkur_jeton") !== k.jeton) return;

    var gecen = Date.now() - k.bas;

    if (p.getPosition().y < DUSME_Y)
    {
        geriAl(p, NOKTA[k.sira - 1]);
        p.playStaticSound("minecraft:entity.villager.no", 1, 1);
    }
    else if (yakin(p, NOKTA[k.sira]))
    {
        if (k.sira === NOKTA.length - 1) { bitir(c, p, gecen); return; }

        k.sira++;
        p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1);
        p.sendTitle("§e" + (k.sira - 1) + "/" + (NOKTA.length - 1));
    }

    p.sendActionBar("§f" + sureYaz(gecen) + " §7- hedef " + k.sira + "/" + (NOKTA.length - 1));
    c.scheduleScript(1, function (e) { dongu(e, k); });
}
```

Döngü 2 tick'te bir döner (içeriden 1 + 1): koşan oyuncu 2 tick'te yarım bloktan biraz fazla yol alır, 1,6 blokluk yarıçapı atlayamaz. Her tick'e indirmek gereksiz, 10 tick'e çıkarmak yetersiz olurdu.

Düşünce süre durmaz. Bu bir oyun kararıdır; ceza süresi eklemek istersen `k.bas` değerini geriye al.
