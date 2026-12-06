# Hata avı H7: Diziye benzeyen liste

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](java-listesi-2.md)

**Düzey:** başlangıç · **Konu:** [yarıçap taraması](../../rehberler/hedefleme/yaricap-taramasi.md), [Java koleksiyonları](../../rehberler/java/java-koleksiyonlari.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var pos = p.getPosition();
    var yakin = c.getWorld().getEntities(pos.x, pos.y, pos.z, 8);

    var oyuncular = yakin.filter(function (e) { return e.isPlayer() && !e.isSame(p); });

    if (oyuncular.length === 0) { p.send("§7Yakında kimse yok."); return; }

    oyuncular.forEach(function (e) { e.applyPotion(mappet.getPotion("slowness"), 100, 1, false); });
    p.send("§a" + oyuncular.length + " oyuncu yavaşlatıldı.");
}
```

## Belirti

Yanında beş oyuncu varken bile hata veriyor: "filter bir fonksiyon değil". Hemen üstündeki satırlar sorunsuz çalıştığı için hatanın yeri şaşırtıyor: `yakin.length` yazınca doğru sayı çıkıyor, `yakin[0]` ilk varlığı veriyor.

## İpucu

`getEntities` ne döndürüyor? [IScriptWorld](../../api/IScriptWorld/index.md) sayfasındaki dönüş türüne bak. `length` çalışıyorsa bu onun dizi olduğunu gösterir mi?

## Neden

`getEntities` bir JavaScript dizisi değil, Java listesi (`List<IScriptEntity>`) döndürür. Nashorn kolaylık olsun diye Java listelerinde `length` ve `[i]` yazımını kabul eder; liste bu yüzden diziye benzer. Ama dizi değildir: `filter`, `map`, `slice`, `join`, `push` gibi dizi yöntemlerini taşımaz ve çağrılınca hata çıkar.

Aynı durum `getAllPlayers()`, `getStates().keys()`, `getLoreList()` gibi liste ya da küme döndüren her API çağrısında geçerlidir. Kümelerde (`keys()`) `[i]` de çalışmaz; onlar yalnızca gezilir.
