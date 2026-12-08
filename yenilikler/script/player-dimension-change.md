# Oyuncu boyut değiştirdi tetikleyicisi (`player_dimension_change`)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](player-dimension-change-2.md)

Oyuncu başka bir boyuta (dünyaya) geçtikten sonra çalışan genel, sunucu çapında bir tetikleyicidir. Harita yapımcısı ve sunucu sahibi, her boyut değişikliğinde ortak bir script çalıştırmak için kullanır. Oyuncu tarafında bir şey görünmez.

## Nasıl kullanılır

- Tetikleyici sunucu ayarlarında (`ServerSettings`) tanımlıdır; kayıt anahtarı `player_dimension_change`dir.
- Tetikleyiciye bir ya da daha fazla blok (ör. script bloğu) eklenir. Boş ise hiçbir şey olmaz.
- Olay Forge'un `PlayerChangedDimensionEvent` olayından gelir ve yalnızca sunucuda, `EntityPlayerMP` oyuncular için işlenir.
- Tetikleyici iptal edilemez (olay iptal edilebilir değildir). Yani oyuncunun boyut değişikliğini engellemez.

## Ne zaman tetiklenir

Oyuncu bir boyuttan diğerine geçtiğinde, işleme sırası şöyledir (`EventHandler.onPlayerChangedDimension`):

1. Eski boyuttaki bölgelerden çıkış işlenir (`playerLeaves`).
2. Boyut kuralları uygulanır (`applyDimensionPlayerRules`).
3. Ayrıldığı Mappet boyutunun `leaveTrigger` tetikleyicisi çalışır (varsa).
4. **`player_dimension_change` tetikleyicisi çalışır** (yalnızca tetikleyici boş değilse).
5. Hedef boyut kara listede mi diye bakılır; kara listedeyse oyuncuya mesaj gösterilir ve geri ışınlanır.
6. Hedef boyuta ilk kez girilmişse `firstEnterTrigger` çalışır.

Sonuç: tetikleyici, oyuncu yeni boyutta olduğu anda (4. adım) çalışır. Kara liste adımından önce olduğu için, kara listedeki bir oyuncu için de tetiklenir.

## Script'e gelen değerler

Bağlam (`DataContext`) oyuncunun kendisi ile iki anahtar içerir. Script tarafında `c.getValue("...")` ile okunur:
