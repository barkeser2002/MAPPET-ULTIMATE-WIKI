# Rehber: NPC davranışını ayarlama

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](npc-davranis.md) · [sonraki](npc-davranis-3.md)

```javascript
npc.clearEntityPatrols();
npc.addEntityPatrol(100, 64, 200, 1.0, true, "");
npc.addEntityPatrol(110, 64, 200, 1.0, true, "");
npc.addEntityPatrol(110, 64, 210, 1.0, true, "");
```

Değerler: konum, hız, noktalar bitince başa dönsün mü, noktaya varınca çalışacak komut (boş bırakılabilir).

Durum değiştirme: şablonda birden çok durum tanımlıysa (sakin, öfkeli) script aralarında geçiş yapar. Durum, NPC'nin bütün ayar takımıdır: morph, hız, hasar, hizip.

```javascript
npc.setNpcState("ofkeli");
```

Belirli bir noktaya yürütme: API'de doğrudan "şuraya yürü" yoktur. [`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md) oyunun yol bulucusuna erişir:

```javascript
function yolBulucu(npc)
{
    var e = npc.getMappetNpc();

    return typeof e.getNavigator === "function" ? e.getNavigator() : e.func_70661_as();
}

function yuru(npc, nokta, hiz)
{
    var yol = yolBulucu(npc);

    return typeof yol.tryMoveToXYZ === "function"
        ? yol.tryMoveToXYZ(nokta.x, nokta.y, nokta.z, hiz)
        : yol.func_75492_a(nokta.x, nokta.y, nokta.z, hiz);
}

function dur(npc)
{
    var yol = yolBulucu(npc);

    if (typeof yol.clearPath === "function") yol.clearPath();
    else yol.func_75499_g();
}
```

İki ad birden denenmesinin nedeni: sunucuda yöntemler karışık adlarıyla (`func_...`) bulunur, geliştirme ortamında okunur adlarıyla. Ayrıntı [Java sınıfları](../java/java-type.md) sayfasında. Yol bulucuya gerek kalmadan kısa mesafe taşıma için `npc.moveTo("quad_out", 30, x, y, z, true)` da kullanılabilir.
