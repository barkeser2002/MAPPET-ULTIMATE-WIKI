# NPCPolat.js — vur() (satır 726)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Gerçek hasar: ÖNCELİK artık garantili Mappet hasarında (damageAs).
// Eskiden önce NPC'nin kendi saldırısı (attackEntityAsMob) deneniyordu;
// bu fonksiyon NPC'nin "Attack Damage" özelliği ayarlanmamışsa hata
// VERMEDEN 0 hasarla "başarılı" dönebiliyordu, bu yüzden botlar hedefe
// yaklaşıp vuruyormuş gibi görünse de can hiç düşmüyordu. Artık direkt
// bilinen bir hasar miktarı (Kuvvet ayarı ya da VARSAYILAN_HASAR) uygulanıyor.
function vur(bot, hedef)
{
    var hasar = (KUVVET_DEGER > 0) ? KUVVET_DEGER : VARSAYILAN_HASAR;

    // 1) Garantili hasar: Mappet'in damageAs fonksiyonu
    try
    {
        var oncekiCan = hedef.getHp();

        hedef.damageAs(bot, hasar);

        // damageAs sessizce işe yaramadıysa (can hiç değişmediyse) alttaki
        // yedeklere düş; değiştiyse başarılı say ve çık
        if (hedef.getHp() < oncekiCan || hedef.getHp() <= 0) return;
    }
    catch (err) {}

    // 2) Yedek: NPC'nin kendi saldırısı (attackEntityAsMob) - bazı
    // sürümlerde damageAs çalışmazsa bu devreye girer
    try
    {
        if (bot.getMinecraftEntity().func_70652_k(hedef.getMinecraftEntity())) return;
    }
    catch (err) {}

    // 3) Son çare: canı doğrudan düşür
    try
    {
        hedef.setHp(Math.max(0, hedef.getHp() - hasar));
    }
    catch (err) {}
}
```
