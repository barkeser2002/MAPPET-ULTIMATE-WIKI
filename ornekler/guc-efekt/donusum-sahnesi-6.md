# Örnek: Dönüşüm sahnesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](donusum-sahnesi-5.md) · [sonraki](donusum-sahnesi-7.md)

```javascript
function geriDon(p)
{
    var sureTick = AYAR.yorgunluk * 20;

    morphGeriVer(p);

    for (var i = 0; i < AYAR.gucler.length; i++) p.removePotion(mappet.getPotion(AYAR.gucler[i][0]));

    p.applyPotion(mappet.getPotion("weakness"), sureTick, 1, true);
    p.applyPotion(mappet.getPotion("slowness"), sureTick, 0, true);

    fx(p.getWorld(), "cloud", govde(p), 25, 0.4, 0.05);
    ses(p.getWorld(), "block.fire.extinguish", p.getPosition(), 0.8, 0.8);
    p.sendActionBar("§7Güç tükendi");
}

function morphGeriVer(p)
{
    var st = p.getStates();

    if (!st.has("donusum_eski")) return;

    var eski = st.getString("donusum_eski");

    morphTak(p, eski === "yok" ? "" : eski);

    if (eski === "yok" && p.getMorph()) return;     // dar yerde morph çıkmaz; kayıt kalır, giriste yeniden denenir

    st.reset("donusum_eski");
}

function giris(c)
{
    var p = oyuncu(c);

    if (p && !FORM[String(p.getName())]) morphGeriVer(p);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `tekTik`, `govde`, `hedefMi`, `canlilar`, `savur`, `fx`, `toz`, `nokta`, `halka`, `ses`, `cubuk`, `morphMetni`, `morphTak`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
