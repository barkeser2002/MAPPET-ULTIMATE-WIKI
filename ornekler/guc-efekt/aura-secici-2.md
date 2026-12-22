# Örnek: Aura seçici

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](aura-secici.md) · [sonraki](aura-secici-3.md)

```javascript
function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var ad = String(p.getName()), st = p.getStates();

    if (p.isSneaking())
    {
        delete ACIK[ad];
        st.reset("aura_acik");
        p.sendActionBar("§7Aura kapandı");
        return;
    }

    // açıksa sıradakine geç, kapalıysa son seçileni aç
    var no = st.getNumber("aura_no");

    if (ACIK[ad]) no = (no + 1) % AURALAR.length;

    st.setNumber("aura_no", no);
    st.setNumber("aura_acik", 1);
    p.sendActionBar("§7Aura: " + AURALAR[no].ad);

    if (!ACIK[ad]) baslat(c, p);
}

function giris(c)
{
    var p = oyuncu(c);

    if (p && p.getStates().getNumber("aura_acik") === 1) baslat(c, p);
}

function baslat(c, p)
{
    var ad = String(p.getName());

    SIRA = SIRA + 1;
    ACIK[ad] = SIRA;
    dongu(c, ad, SIRA, 0);
}

function dongu(c, ad, no, tick)
{
    var p = acikOyuncu(c, ad, no);

    if (!p) return;

    var aura = AURALAR[p.getStates().getNumber("aura_no") % AURALAR.length];

    if (p.getHp() > 0 && p.getGameMode() !== 3) aura.ciz(p.getWorld(), p.getPosition(), tick);

    c.scheduleScript(AYAR.tur - 1, function (ctx) { dongu(ctx, ad, no, tick + AYAR.tur); });
}

// Karşılıklı iki kol ayaktan başa dolanır
function sarmal(w, pos, t)
{
    for (var kol = 0; kol < 2; kol++)
    {
        var a = t * 0.25 + kol * Math.PI, y = (t * 0.05) % 2.1;

        toz(w, { x: pos.x + Math.cos(a) * 0.8, y: pos.y + y, z: pos.z + Math.sin(a) * 0.8 }, kol ? [0.2, 0.9, 1] : [0.1, 0.3, 1]);
    }
}
```
