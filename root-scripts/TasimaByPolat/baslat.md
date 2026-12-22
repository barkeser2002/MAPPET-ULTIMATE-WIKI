# TasimaByPolat.js — baslat() (satır 72)

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](baslat-2.md)

```javascript
// ---------- BAŞLAT ----------
function baslat(c, player, states) {
    // 1) Üzerindeki morph
    var benimMorph = player.getMorph();

    if (benimMorph == null && !KENDINI_BU_MORPHA_DONUSTUR) {
        return;
    }

    // 2) En yakın oyuncu
    var hedef = enYakinOyuncu(c, player);

    if (hedef == null) {
        return;
    }

    // Hedefin morphu olmayabilir (düz oyuncu). Bu durumda anchor'a parça eklenmez,
    // ama gamemode ve teleport işlemleri yine de yapılır.
    var hedefMorph = hedef.getMorph();

    // 3) Eski morphunu kaydet (durdurunca geri yüklenecek). Morph yoksa boş metin.
    var eskiMorph = benimMorph != null ? "" + benimMorph.toNBT().toString() : "";

    // 4) NBT'leri hazırla
    var kokMetni = KENDINI_BU_MORPHA_DONUSTUR ? OYUNCU_MORPHU_NBT : eskiMorph;
    var kok = mappet.createCompound(kokMetni);
    var hedefNbt = hedefMorph != null ? mappet.createCompound("" + hedefMorph.toNBT().toString()) : null;

    if (kok == null || (hedefMorph != null && hedefNbt == null)) {
        return;
    }

    // Senin morphuna poz uygula
    if (OYUNCU_POZU_UYGULA) {
        kok.setCompound("CustomPose", mappet.createCompound(OYUNCU_POZU_NBT));
    }

    // Hedefin morphuna sabit anchor pozunu uygula
    if (ANCHOR_POZU_UYGULA && hedefNbt != null) {
        hedefNbt.setCompound("CustomPose", mappet.createCompound(ANCHOR_POZU_NBT));
    }

    // 5) Mevcut body part'ları AYNEN koru, sonuna yeni bir anchor parçası ekle
    var parcaMetinleri = [];

    if (kok.has("BodyParts")) {
        var parcalar = kok.getList("BodyParts");
```
