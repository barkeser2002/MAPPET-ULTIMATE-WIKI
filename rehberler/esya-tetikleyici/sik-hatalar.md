# Rehber: Scriptli eşyalarda sık hatalar

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sik-hatalar-2.md)

Aşağıdaki hataların hepsi arşivdeki gerçek eşyalarda sayıldı. Çoğu sessizdir: eşya hata mesajı vermez, yalnızca beklenen şeyi yapmaz.

## Komutta yazım hatası

`effect` komutlarının 65'inde etki adı `strenght` ya da `strentgh` diye yazılmış. Minecraft bu adı tanımaz, komut başarısız olur ve oyuncu hiçbir şey görmez.

Önlem: komutu önce sohbete yazıp dene, çalıştığını görünce bloğa yapıştır. Doğru adlar [parçacık, ses ve iksir adları](../../kopya-kagidi/efekt-adlari.md) sayfasında.

## Yalnızca havaya tıklama

702 eşyada yalnızca `InteractWithAir` dolu. Oyuncu yere, duvara ya da birine bakarken eşya çalışmaz. Çözüm ve ayrıntı: [sağ tıkın üç tetikleyicisi](sag-tik.md).

## Geri alınmayan etki

`StoppedHolding` yalnızca eşyadan boş yuvaya geçince çalışır. Etkiyi 9999 saniye verip bırakınca silmeye güvenen eşyada oyuncu başka eşyaya geçerek etkiyi üzerinde tutabilir. Arşivde `strength` etkisi 2.264 komutta veriliyor, `effect ... clear` ise 691 komutta. Çözüm: [tutma tetikleyicileri](tutma.md) sayfasındaki tazeleme yöntemi.

## Vuruşta yanlış kişi

`AttackEntity` içinde `@s` ve subject vurulandır. "Vurunca kendime hız ver" diye `effect @s speed` yazan eşya hızı rakibe verir. Ayrıntı: [vuruş tetikleyicisi](vurus.md).

## Elle yazılmış oyuncu adı

`mp script exec` komutlarının 36'sında hedef olarak bir oyuncu adı yazılmış. Eşya başkasına geçtiğinde script yine o oyuncu için çalışır. `@s` kullan.
