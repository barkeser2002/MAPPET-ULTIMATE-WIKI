# codemanskilltree.js — analiz

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](_analiz-2.md) · [sonraki](_analiz-4.md)

## Veri
- Oyuncu state'i: `st_puan` (harcanmamış puan) ve `st_acik` (açık düğüm kimlikleri). [veriOku()](veriOku.md) hiç yazmaz, [veriYaz()](veriYaz.md) yalnızca değişiklikte yazar.
- Sunucu state'inde oyuncunun UUID'siyle bir yedek tutulur ([yedekYaz()](yedekYaz.md), [yedekOku()](yedekOku.md)); oyuncu state'i kaybolursa [hazirla()](hazirla.md) yedekten geri yükler.
- `resetall` bir sayaç artırır; sayacı eski kalan oyuncu girişte sıfırlanır. Çevrimdışı oyuncular böyle sıfırlanır.
- Arayüz durumu (seçili düğüm, sekme, ekran ölçüsü) ayrı state anahtarlarındadır ([stYaz()](stYaz.md), [stEkranOku()](stEkranOku.md)).

## Etkiler
1. [istatistik()](istatistik.md) açık düğümlerin toplamını her seferinde sıfırdan hesaplar.
2. Can, hasar ve hız nitelik değiştiricisiyle verilir ([modAyarla()](modAyarla.md), `setModifier`); iksir kullanılmadığı için süt içmek silmez.
3. Kazma hızı, direnç, yenilenme ve gece görüşü iksirle verilir ([iksirVer()](iksirVer.md)); 30 saniyelik etki 10 saniyede bir yenilenir.
4. [bakimOyuncu()](bakimOyuncu.md) tek oyuncunun eksiklerini tamamlar. [donguBaslat()](donguBaslat.md) tek bir genel döngü kurar; [donguAdim()](donguAdim.md) 2 saniyede bir çevrimiçi herkesi gezer.
5. Oyuncu morph'luyken ek can morph'un HP değerine yazılır ([canAyarla()](canAyarla.md), [morphHpYaz()](morphHpYaz.md)); taban ve ek değer state'te tutulur ki ikinci kez eklenmesin.
