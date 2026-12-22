# amasyalimentalhistory.js — ekranAyar() (satır 1912)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranAyar-2.md)

```javascript
// =====================================================================
//   EKRAN: MAKİNE AYARLARI
// =====================================================================
function ekranAyar(B)
{
    var c = B.c, p = B.p;
    var sahip = sahipMi(p);
    var st = PS(p);

    kart(B, CX, 36, 176, 208, "ERİŞİM", C_ALTIN);

    if (!AYAR.operatorYonetimi)
    {
        yazi(B, "§aMakineyi sadece §f" + SAHIPLER.join(", ") + " §akullanabilir.\n\n§8Başkalarına yetki vermek için dosyanın başındaki §fAYAR.operatorYonetimi §8değerini §ftrue §8yap.", CX + 10, 52, 162, 100);
    }
    else
    {
        var ops = operatorler(c);
        var om = "§f" + SAHIPLER.join(", ") + " §8(sahip)\n";

        for (var i = 0; i < AYAR.operatorler.length; i++) om += "§f" + AYAR.operatorler[i] + " §8(ayar)\n";
        for (var j = 0; j < ops.length; j++) om += "§f" + ops[j] + "\n";

        yazi(B, om, CX + 10, 52, 162, 70);

        if (sahip)
        {
            etiket(B, "Oyuncu adı", CX + 10, 124, 160, C_SOLUK);
            kutu(B, "f_op", CX + 10, 136, 156, 16);
            dugme(B, "Yetki Ver", "a_op_ver", CX + 8, 158, 78, 16, C_YESIL);
            dugme(B, "Yetki Al", "a_op_al", CX + 90, 158, 78, 16, C_KIRMIZI);
        }
    }

    var yansit = Number(st.getNumber("mh_yansit")) === 1;
```
