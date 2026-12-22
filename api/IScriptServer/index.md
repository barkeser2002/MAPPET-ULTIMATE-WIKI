# IScriptServer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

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

- [`getWorld`](getWorld.md): Boyut numarasıyla dünyayı döndürür: 0 normal dünya, -1 Nether, 1 End
- [`getStates`](getStates.md): Sunucu geneli state'leri döndürür
- [`getMinecraftServer`](getMinecraftServer.md): Ham Minecraft sunucu nesnesini döndürür

## Script çalıştırma

- [`executeScript`](executeScript.md): Başka bir scripti hemen çalıştırır

## Yeni sürüm: tuş tetikleyicileri

- [`getHotkeys`](getHotkeys.md): Sunucu ayarlarında tetikleyici atanmış tuşların kodlarını liste olarak döndürür
- [`getHotkeyScript`](getHotkeyScript.md): Tuşa bağlı scriptin adını döndürür
- [`getHotkeyFunction`](getHotkeyFunction.md): Tuşa bağlı fonksiyonun adını döndürür
- [`setHotkey`](setHotkey.md): Tuşa script tetikleyicisi atar; ayar panelini açmadan tuş kurmanın yoludur
- [`removeHotkey`](removeHotkey.md): Tuşun tetikleyicisini siler
