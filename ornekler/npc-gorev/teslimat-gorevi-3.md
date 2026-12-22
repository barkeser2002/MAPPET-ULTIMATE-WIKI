# Örnek: Süreli teslimat

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](teslimat-gorevi-2.md) · [sonraki](teslimat-gorevi-4.md)

## Kod (devamı)

```javascript
function alici(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var st = p.getStates();
    var bitis = st.getNumber("teslimat.bitis");

    if (bitis === 0) { soyle(p, ALICI, "Şehirden haber bekliyorum, bir postacı gelecekti."); return; }

    if (bitis < Date.now())
    {
        basarisiz(p);
        soyle(p, ALICI, "Artık çok geç, gemi kalktı...");
        return;
    }

    var yer = mektupYeri(p);

    if (yer < 0) { soyle(p, ALICI, "Mektup nerede? Üstünü ara."); return; }

    var oran = (bitis - Date.now()) / (SURE_SN * 1000);     // kalan sürenin oranı
    var adet = ODUL.az + Math.round((ODUL.cok - ODUL.az) * oran);

    p.getInventory().removeStack(yer);
    temizle(st);
    st.add("teslimat.sayi", 1);

    p.giveItem(mappet.createItem(ODUL.esya, adet), true, true);
    p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    soyle(p, ALICI, oran > 0.5 ? "Bu ne hız! Al, fazlasıyla hak ettin." : "Tam vaktinde. Sağ olasın.");
}

function basarisiz(p)
{
    var yer = mektupYeri(p);

    if (yer >= 0) p.getInventory().removeStack(yer);

    temizle(p.getStates());
}

function temizle(st)
{
    st.reset("teslimat.kod");
    st.reset("teslimat.bitis");
    st.setNumber("teslimat.bekle", Date.now() + BEKLEME_SN * 1000);
}

// Oyuncunun kendi mektubunun envanterdeki yeri, yoksa -1
function mektupYeri(p)
{
    var kod = String(p.getStates().getString("teslimat.kod"));
    var env = p.getInventory();

    for (var i = 0; kod && i < env.size(); i++)
    {
        var y = env.getStack(i);

        if (!y.isEmpty() && y.hasData() && String(y.getData().getString("teslimat")) === kod) return i;
    }

    return -1;
}
```
