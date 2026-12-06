# Rehber: Süreli illüzyon: kendini kopyalayan NPC

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](illuzyon-2.md)

İllüzyon gücü oyuncunun olduğu yere, onun görünüşünü taşıyan bir NPC bırakır. NPC bir süre sonra kendiliğinden kaybolur.

Kopyayı üretme:

```javascript
function main(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();
    var npc = c.getWorld().spawnNpc("illusion", "default", pos.x, pos.y, pos.z);

    if (!npc) { p.send("§c'illusion' adlı NPC şablonu yok."); return; }

    var morph = p.getMorph();

    if (morph != null) npc.setMorph(morph);

    npc.setRotations(p.getPitch(), p.getYaw(), p.getYawHead());
    npc.setHp(p.getHp());
    npc.setMainItem(p.getMainItem());
}
```

Morph, bakış yönü, can ve eldeki eşya kopyalanınca illüzyon ilk bakışta gerçeğinden ayırt edilemez.

Süreyi NPC'nin kendisi sayar. Şablonun "her tick" tetikleyicisine küçük bir script bağlanır; bu scriptte özne NPC'dir:

```javascript
// lokiiluzyontick: NPC şablonunun tick tetikleyicisine bağlı
function main(c)
{
    var n = c.getSubject();
    var s = n.getStates();

    s.add("t", 1);

    if (s.getNumber("t") >= 200) n.remove();      // 200 tick = 10 saniye
}
```

Bu kalıbın üstünlüğü: sayaç NPC'nin kendi state'inde durur. Üreten script yeniden yüklense, oyuncu çıksa, sunucu yeniden başlasa bile NPC kaldığı yerden saymaya devam eder ve arkada unutulmuş illüzyon kalmaz. Aynı işi üreten scriptten `scheduleScript` ile yapmak daha kısa görünür, ama zamanlama kaybolursa NPC sonsuza kadar kalır.

İllüzyonu inandırıcı yapma:

- Şablonda yapay zekâyı aç, boşta dolaşmayı kapat; vurulunca tepki verir ama rastgele gezinmez.
