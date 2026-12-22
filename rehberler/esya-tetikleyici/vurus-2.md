# Rehber: Vuruş tetikleyicisi: AttackEntity

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](vurus.md)

## Vuruş sayarak açılan yetenek

Sunucu kuralı sersemletme türü yeteneklerin ilk vuruşta değil, birkaç vuruştan sonra kullanılmasını ister. Bunu eşyanın kendisi uygulayabilir: vuruşları hedef başına say, eşik dolunca etkiyi ver.

```javascript
var ESIK = 3, PENCERE_MS = 8000;

function main(c)
{
    var kurban = c.getSubject(), vuran = c.getObject();

    if (!vuran || !vuran.isPlayer() || !kurban || !kurban.isLivingBase()) return;

    var st = vuran.getStates();
    var simdi = Date.now();
    var ayni = String(st.getString("sers_hedef")) === String(kurban.getUniqueId());
    var taze = simdi - st.getNumber("sers_zaman") < PENCERE_MS;
    var sayi = (ayni && taze) ? st.getNumber("sers_sayi") + 1 : 1;

    st.setString("sers_hedef", String(kurban.getUniqueId()));
    st.setNumber("sers_zaman", simdi);
    st.setNumber("sers_sayi", sayi);

    if (sayi < ESIK)
    {
        vuran.sendActionBar("§7Vuruş " + sayi + "/" + ESIK);
        return;
    }

    st.setNumber("sers_sayi", 0);
    kurban.applyPotion(mappet.getPotion("slowness"), 60, 6, false);
    vuran.sendActionBar("§eSersemletildi: §f" + kurban.getName());
}
```

Sayaç vuranın state'inde durur ve hedef değişince ya da 8 saniye vuruş gelmeyince sıfırlanır. Hasarı biriktirme ve gelen hasarı yakalama [hasar rehberinde](../hasar/index.md).

Kaynak scriptler: [`DeicideFreeze.js`](../../scripts/DeicideFreeze/index.md), `darbeemilimi.js`
