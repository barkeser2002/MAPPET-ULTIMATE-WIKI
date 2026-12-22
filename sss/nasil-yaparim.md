# SSS: Nasıl yaparım

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/6 · [sonraki](nasil-yaparim-2.md)

Aradığın işi bul, çağrıyı kopyala, ayrıntısı için bağlantıya git. Örneklerde `p` oyuncu, `c` olay nesnesi, `dunya` ise `c.getWorld()` sonucudur.

## Oyuncu

- **Canını nasıl doldururum?** `p.setHp(p.getMaxHp());` [hasar verme ve iyileştirme](../rehberler/hasar/hasar-verme.md)
- **Açlığını nasıl doldururum?** `p.setHunger(20);` [oyuncu ve varlık](../kopya-kagidi/oyuncu-ve-varlik.md)
- **Nasıl ışınlarım?** `p.setPosition(x, y, z);` [ışınlanma](../rehberler/hareket/isinlanma.md)
- **Nasıl uçururum?** `p.setFlyingEnabled(true);` [hız ve uçuş](../rehberler/hareket/hiz-ve-ucus.md)
- **Nasıl hızlandırırım?** `p.setModifier("generic.movementSpeed", 0.05);` yarı kat hızlandırır, `0` geri alır. [hız ve uçuş](../rehberler/hareket/hiz-ve-ucus.md)
- **Oyun modunu nasıl değiştiririm?** `p.setGameMode(1);` 0 hayatta kalma, 1 yaratıcı, 2 macera, 3 izleyici.
- **Baktığı yöne nasıl fırlatırım?** `var v = p.getLook(); p.setMotion(v.x * 2, v.y * 2, v.z * 2);` [atılma](../rehberler/hareket/atilma-ve-firlatma.md)
- **Yerinde nasıl dondururum?** `p.lockPosition(x, y, z);` ve bitince `p.unlockPosition();` [dondurma](../rehberler/hareket/dondurma.md)
- **Doğma noktasını nasıl ayarlarım?** `p.setSpawnPoint(x, y, z);`
- **Seviye nasıl veririm?** `p.setXp(p.getXpLevel() + 5, 0);`
- **Eğilip eğilmediğini nasıl anlarım?** `p.isSneaking()`; aynı eşyaya ikinci iş vermenin kolay yoludur.
- **Herkese aynı işi nasıl yaparım?** `c.getServer().getAllPlayers()` listesini gez. [dizi ve tekrar dersi](../calismalar/ilk-adimlar/tekrar-ve-diziler.md)
- **Bir oyuncuyu adıyla nasıl bulurum?** `c.getServer().getPlayer("Ad")`; çevrimdışıysa `null`. [isimle bulma](../rehberler/hedefleme/secici-ile-bulma.md)
