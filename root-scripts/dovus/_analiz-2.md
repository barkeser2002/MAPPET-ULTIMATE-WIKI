# dovus.js — analiz

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 2/10 · [önceki](_analiz.md) · [sonraki](_analiz-3.md)

## Başlatma: [dovusBaslat()](dovusBaslat.md)
1. İki oyuncu arasındaki yatay eksen `u`, orta nokta `O` ve yan eksen `s` hesaplanır.
2. [alanOlc()](alanOlc.md) eksen boyunca boş alanı ölçer (ileri 9, geri 5 blok); oran `gerekliAlan` altındaysa mesajla çıkılır.
3. İki oyuncunun morph'u SNBT metni olarak yedeklenir ([morphMetni()](morphMetni.md)) ve poz tabanına ayrıştırılır ([tabanHazirla()](tabanHazirla.md)).
4. Rastgele 6 haneli jeton üretilir; iki oyuncuya `dv_aktif = 1`, `dv_tok = jeton` yazılır ve `resistance` verilir.
5. Sahnenin tüm durumu tek `S` nesnesinde tutulur; `c.scheduleScript(1, dongu)` döngüyü başlatır; döngü içeride de `1` yazdığı için 2 tick'te bir döner.

## Her adım: `dongu(ctx)` ([dovusBaslat()](dovusBaslat-2.md))
1. Oyuncular adlarıyla yeniden bulunur ([oyuncuAl()](oyuncuAl.md)); biri yoksa sahne toparlanır.
2. İkisinin `dv_tok` değeri jetonla karşılaştırılır; uymuyorsa iptal sayılır.
3. [kareHesapla()](kareHesapla.md) her dövüşçü için konum, yükseklik, yön sapması ve pozu verir; [zeminBul()](zeminBul.md) zemini bulur.
4. `setPosition`, `setFallDistance(0)`, `setRotations` uygulanır; poz [nbtUret()](nbtUret.md) ile morph'a yazılır.
5. O adıma ait `EVENTS` ve içinde bulunulan `WINDOWS` çalıştırılır.
6. `TE + 1`: başlatan serbest kalır. `TE + faint`: hedef uyanır. `TE + faint + 44`: [dovusBitir()](dovusBitir.md).
7. Hata olursa günlüğe yazılır ve sahne yine [dovusBitir()](dovusBitir.md) ile toparlanır.

Teknik notları: [teknikler](../../teknikler/index.md).
