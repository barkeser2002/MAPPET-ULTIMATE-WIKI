# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 4/9 · [önceki](_analiz-3.md) · [sonraki](_analiz-5.md)

- `tusBypass`: mod açıkken tetikleyici tuşlarının Minecraft işlevini kapatır (yeni Mappet ister, aşağıya bak).
- `ucusHiz`, `ucusBedel`: üç hız kademesi ve saniyelik Tech bedeli.
- `isinBlokKir`, `isinOnarSn`, `isinKirma`: Death Ray'in blok kırması, kırılan blokların geri gelme süresi ve kırılmayan bloklar.
- `botSablon`, `botSayi`, `botSure`, `botCan`, `botHasar`: Doombot.
- Öteki yeteneklerin hasar, menzil ve süre değerleri kendi başlıkları altındadır.

## Nasıl çalışır
1. [baslat()](baslat.md) `doom_acik` durumunu 1 yapar, rastgele bir jeton üretip hem oyuncunun `RT` kaydına hem `doom_jeton` durumuna yazar ve döngüyü kurar.
2. [cekirdek()](cekirdek.md) `c.scheduleScript(1, ...)` ile kendini yeniden planlar. Zamanlanmış işin içinden yazılan `1` iki tick demektir ([neden](../../ornekler/guc-efekt/dongu-suresi.md)); mod bu yüzden 2 tick'te bir adım atar, tick ya da saniye yazan ayarlar (bekleme, enerji, süreler) iki kat uzun sürer. Yazan hız için `0` kullan. On adımda bir oyuncuyu adıyla yeniden bulur; oyuncu çıkmışsa, mod kapanmışsa ya da `doom_jeton` başka bir döngüye geçmişse çekilir.
3. [adim()](adim.md) her adımda enerjiyi yeniler, her yeteneğin `...Adim` fonksiyonunu [calis()](calis.md) içinden çağırır ve HUD'u günceller. Bir yeteneğin hatası ötekileri durdurmaz.
4. Bağlanan fonksiyonlar tek satırdır: [tek()](tek.md) oyuncuyu alır, [kullan()](kullan.md) [hazirla()](hazirla.md) ile yetkiyi, modu ve döngüyü denetler, sonra `YF` haritasındaki asıl yetenek fonksiyonunu (`yBlink`, `yShock` ve ötekiler) çağırır.
5. Enerji ve bekleme [yeter()](yeter.md), [harca()](harca.md), [bekle()](bekle.md) ve [kalanBekleme()](kalanBekleme.md) ile yönetilir.
