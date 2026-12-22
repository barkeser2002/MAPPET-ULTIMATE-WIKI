# IScriptEntity

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 5/10 · [önceki](index-4.md) · [sonraki](index-6.md)

## Can ve hasar

- [`getHp`](getHp.md): Canı döndürür; oyuncuda olağan üst sınır 20'dir (10 kalp)
- [`setHp`](setHp.md): Canı ayarlar; en yüksek candan büyük değer kırpılır
- [`getMaxHp`](getMaxHp.md): En yüksek can değerini döndürür
- [`setMaxHp`](setMaxHp.md): En yüksek canı değiştirir (20 = 10 kalp)
- [`damage`](damage.md): Kaynağı olmayan hasar verir; zırh ve yaratıcı mod korumaz
- [`damageAs`](damageAs.md): Hasarı, saldıran `entity` imiş gibi verir: NPC'ler ona döner, öldürme ona yazılır
- [`damageWithItemsAs`](damageWithItemsAs.md): Oyuncu elindeki eşyayla vurmuş gibi hasar verir; silahın hasarı, büyüleri ve bekleme süresi hesaba katılır
- [`kill`](kill.md): Varlığı öldürür (`/kill` gibi); ölüm animasyonu ve eşya düşmesi gerçekleşir
- [`remove`](remove.md): Varlığı ölüm efekti ve eşya düşmesi olmadan yok eder
- [`isBurning`](isBurning.md): Yanıyor mu, söyler
- [`setBurning`](setBurning.md): Varlığı verilen **saniye** kadar yakar; 0 ateşi söndürür
