# Kod okuma K4: Zincir kanca (zincirkanca.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](zincir-kanca-2.md) · [sonraki](zincir-kanca-4.md)

5. Dokuz: kilit değişmiş; oyunculardan biri geçersiz (çıkmış, ölmüş, boyut değiştirmiş, bineğe binmiş); hedef eğilmiş; menzilden çıkmış; yanına varmış; engel çıkmış; hedef takılmış; 40 tick dolmuş; hata fırlamış. İlki dışında hepsi `finish` çağırır. İlkinde çağırmamak doğrudur: kilit artık bu kancanın değildir.
6. Hedefin art arda kaç tick yerinden kıpırdamadığını. İki tick arasındaki yer değiştirmenin karesi 0.0016'dan küçükse (0.04 blok) sayaç artar, değilse sıfırlanır. 6 tick üst üste kıpırdamayan hedef bir yere sıkışmıştır ve zincir bırakılır.
7. `speed = (yatay uzaklık - 1.2) * 0.20`, 0.25 ile 0.95 arasına sıkıştırılmış: uzakta hızlı, yaklaştıkça yavaş; hedef atanın içinden geçip öbür tarafa fırlamaz. `lift`, atan yukarıdayken (1.1 bloktan fazla) arada engel varsa ya da hedef neredeyse altındaysa açılır: yatay hız kısılır, dikey hız 0.66 yapılır ve hedef önce yukarı kaldırılır.
8. Oyunun "hızı değişti, istemcilere bildir" alanını elle işaretliyor; alanın sunucudaki karışık adıyla. `setMotion` oyuncuda hız paketini zaten gönderdiği için bu bir güvencedir. Riski: ad oyunun bu sürümüne özeldir ve `getMinecraftPlayer()` ham oyun nesnesidir; başka sürümde sessizce işe yaramaz, bkz. [Minecraft nesneleri](../../rehberler/java/minecraft-nesneleri.md).
9. `var sag = Math.sin(t * Math.PI) * 0.13;` ve bunun `y` değerinden çıkarılması. `t` 0'dan 1'e giderken sinüs uçlarda 0, ortada 1 olur; zincirin ortası 0.13 blok aşağı sarkar.
