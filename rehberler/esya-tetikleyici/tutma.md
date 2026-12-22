# Rehber: Elde tutma tetikleyicileri

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tutma-2.md)

Üç tetikleyici eşyanın elde durmasına bağlıdır:

- `StartedHolding`: eşya ele geldiğinde bir kez.
- `StoppedHolding`: eşya elden çıktığında bir kez.
- `OnHolderTick`: eşya ana elde ya da öbür elde durduğu sürece her tick, yani saniyede 20 kez.

Arşivde `StartedHolding` ve `StoppedHolding` 566 eşyada çift olarak kullanılmış: ele alınca etki ver, bırakınca geri al. En sık iki kullanım güç etkisi (ele alınca `effect @s minecraft:strength 9999 4 true`, bırakınca `effect @s minecraft:strength 0`) ve HUD göstergesidir (ele alınca `mp hud setup`, bırakınca `mp hud close`).

## Çiftin çalışmadığı durum

Mappet kaynağında iki tetikleyicinin koşulu dardır:

- `StartedHolding` yalnızca **boş** bir yuvadan eşyalı yuvaya geçilince çalışır.
- `StoppedHolding` yalnızca eşyalı yuvadan **boş** yuvaya geçilince çalışır.

Oyuncu güç kılıcından doğrudan başka bir eşyaya geçerse (yan yana iki dolu yuva) `StoppedHolding` çalışmaz ve etki üzerinde kalır. Aynı şekilde dolu bir yuvadan kılıca geçince `StartedHolding` çalışmaz.

İkisi zırh yuvalarını da dinler: scriptli bir göğüslüğü boş yuvaya giymek `StartedHolding`, çıkarmak `StoppedHolding` çalıştırır.

Buna güvenen eşyalar için iki çıkış yolu var:

- Etkiyi kısa süreli ver ve tick ile tazele: `OnHolderTick` içine sıklığı 20 olan `effect @s minecraft:strength 2 4 true`. Eşya elden çıkınca etki iki saniyede kendiliğinden biter, geri alma bloğu gerekmez.
- Denetimi scripte taşı: aşağıdaki gibi, eldeki eşyaya her saniye bakan bir döngü.

## OnHolderTick ile script

Her tick script çalıştırmak pahalıdır; sıklığı 10 ya da 20 yap ve scripti kısa tut. Arşivde bu tetikleyici 95 eşyada, hemen hepsinde iki komutla kullanılmış.
