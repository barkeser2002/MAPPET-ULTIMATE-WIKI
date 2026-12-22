# Örnek: Gece dönüşümü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](gece-donusumu.md) · [sonraki](gece-donusumu-3.md)

```javascript
function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var st = p.getStates();

    insanOl(p, false);          // kurtsa önce eski haline döner

    if (st.has("lanet_eski"))
    {
        p.sendActionBar("§cBurası dar, açık bir yerde yeniden dene");
        return;
    }

    var no = acKapa(p, "Gece laneti");

    if (!no)
    {
        st.reset("lanet_acik");
        return;
    }

    st.setNumber("lanet_acik", 1);
    dongu(c, String(p.getName()), no);
}

function giris(c)
{
    var p = oyuncu(c);

    if (!p || p.getStates().getNumber("lanet_acik") !== 1) return;

    var ad = String(p.getName());

    SIRA = SIRA + 1;
    ACIK[ad] = SIRA;
    dongu(c, ad, SIRA);
}

function dongu(c, ad, no)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;

    var saat = p.getWorld().getTime() % 24000;
    var gece = p.getDimension() === 0 && saat >= AYAR.baslangic && saat < AYAR.bitis;
    var kurt = p.getStates().has("lanet_eski");         // eski morph saklandıysa şu an kurttur

    if (gece && !kurt) kurtOl(p);
    if (!gece && kurt) insanOl(p, true);
    if (gece) gucVer(p);

    c.scheduleScript(40, function (ctx) { dongu(ctx, ad, no); });
}

function gucVer(p)
{
    for (var i = 0; i < AYAR.gucler.length; i++)
    {
        // 15 saniye verilir, 2 saniyede bir tazelenir: gece bitince kendiliğinden söner
        p.applyPotion(mappet.getPotion(AYAR.gucler[i][0]), 300, AYAR.gucler[i][1], false);
    }
}

function kurtOl(p)
{
    p.getStates().setString("lanet_eski", morphMetni(p) || "yok");
    morphTak(p, AYAR.morph);

    duman(p);
    ses(p.getWorld(), "entity.wolf.howl", p.getPosition(), 3, 0.8);
    p.sendTitle("§4Ay yükseldi");
}
```
