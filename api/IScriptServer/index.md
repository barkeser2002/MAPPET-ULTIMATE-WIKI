# IScriptServer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](index-2.md)

Sunucu: oyuncu ve varlık arama, başka dünyalara erişim, genel state'ler ve başka script çalıştırma.

- Nasıl alınır: `c.getServer()`
- Özgün İngilizce Javadoc: [ai/api/IScriptServer.txt](../../ai/api/IScriptServer.txt)

## Oyuncular ve varlıklar

- [`getAllPlayers`](getAllPlayers.md): Çevrim içi bütün oyuncuları Java listesi olarak döndürür: `size()` ve `get(i)` ile gezilir
- [`getPlayer`](getPlayer.md): Oyuncuyu adıyla bulur; çevrim içi değilse `null` döner
- [`isOnline`](isOnline.md): Bu addaki oyuncu çevrim içi mi, söyler
- [`getEntity`](getEntity.md): Varlığı benzersiz kimliğiyle (UUID) bulur
- [`getEntities`](getEntities.md): Komutlardaki hedef seçiciyle (`@a`, `@e[...]`) varlıkları bulur
- [`entityExists`](entityExists.md): Verilen UUID'li varlık şu anda var mı, söyler

## Dünya ve state

- [`getWorld`](getWorld.md): Dünyayı boyut numarasıyla ya da Mappet boyutunun kimliğiyle döndürür
- [`getStates`](getStates.md): Sunucu geneli state'leri döndürür
- [`getMinecraftServer`](getMinecraftServer.md): Ham Minecraft sunucu nesnesini döndürür

## Script çalıştırma

- [`executeScript`](executeScript.md): Başka bir scripti hemen çalıştırır

## Yeni sürüm: Mappet boyutları

- [`hasMappetDimension`](hasMappetDimension.md): Bu kimlikte bir Mappet boyutu tanımlı mı, söyler
- [`getMappetDimensionIds`](getMappetDimensionIds.md): Tanımlı bütün Mappet boyutlarının kimliklerini alfabetik sırayla listeler
- [`initializeDimension`](initializeDimension.md): Mappet boyutunu oyuncu göndermeden önce yükler; hazırsa `true` döner
