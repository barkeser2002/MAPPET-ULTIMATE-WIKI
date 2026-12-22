# Örnek: Süreli teslimat

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](teslimat-gorevi.md) · [sonraki](teslimat-gorevi-3.md)

## Kod (devamı)

```javascript
function gonderen(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var st = p.getStates();
    var bitis = st.getNumber("teslimat.bitis");

    if (bitis > Date.now())
    {
        soyle(p, GONDEREN, mektupYeri(p) >= 0 ? "Hâlâ burada mısın? Süren işliyor!" : "Mektubu kaybettin mi?! Eyvah...");
        return;
    }

    if (bitis > 0)
    {
        basarisiz(p);
        soyle(p, GONDEREN, "Geç kaldın. Mektubu geri ver.");
        return;
    }

    if (st.getNumber("teslimat.bekle") > Date.now())
    {
        soyle(p, GONDEREN, "Şimdilik gidecek mektup yok.");
        return;
    }

    var kod = "m" + Math.floor(Math.random() * 1000000);
    var mektup = mappet.createItem("minecraft:paper");

    mektup.setDisplayName("§eMühürlü Mektup");
    mektup.addLore("§7Alıcı: " + ALICI);

    var veri = mektup.getData();

    veri.setString("teslimat", kod);                        // adı aynı olan başka kâğıt kabul edilmez
    mektup.setData(veri);

    st.setString("teslimat.kod", kod);
    st.setNumber("teslimat.bitis", Date.now() + SURE_SN * 1000);
    p.giveItem(mektup, true, true);
    soyle(p, GONDEREN, "Bu mektup acele. Götüreceğin kişi: " + ALICI + ". " + Math.floor(SURE_SN / 60) + " dakikan var, koş!");
}
```
