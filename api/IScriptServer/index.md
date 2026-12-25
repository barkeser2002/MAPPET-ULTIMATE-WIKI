# IScriptServer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](index-2.md)

Sunucu: oyuncu ve varlık arama, başka dünyalara erişim, genel state'ler ve başka script çalıştırma. Yeni sürümde event, arayüz, HUD gibi kayıtlı içerikler ve sunucu tetikleri de buradan yönetilir.

- Nasıl alınır: `c.getServer()`
- Özgün İngilizce Javadoc: [ai/api/IScriptServer.txt](../../ai/api/IScriptServer.txt)

Yöntem grupları: [Oyuncular ve varlıklar](index.md) · [Dünya ve state](index.md) · [Script çalıştırma](index.md) · [Yeni sürüm: kayıtlı içerikler](index-2.md) · [Yeni sürüm: sunucu ayarları ve tetikler](index-2.md) · [Yeni sürüm: Mappet boyutları](index-2.md) · [Yeni sürüm: tuş tetikleyicileri](index-3.md)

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
