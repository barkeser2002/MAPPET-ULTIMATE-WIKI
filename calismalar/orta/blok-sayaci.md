# Çalışma O9: Madenci sayacı ve ödül eşikleri

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](blok-sayaci-2.md)

**Düzey:** orta · **Süre:** 30 dk · **Önce oku:** [tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md), [rekor ve sayaç](../../rehberler/veri-saklama/rekor-ve-sayac.md) · **Önceki:** [B9](../baslangic/ilk-giris.md)

## Görev

Oyuncunun kırdığı madenleri sayan bir script yaz:

- Yalnızca kömür, demir, altın ve elmas cevheri sayılsın. Her birinin puanı farklı olsun.
- Puan aksiyon çubuğunda görünsün.
- 100, 500 ve 2000 puana ulaşınca **bir kerelik** ödül verilsin.
- Yaratıcı kipte kırılan bloklar sayılmasın.

## İpuçları

- `block_break` tetikleyicisinde kırılan bloğun kimliği `c.getValue("block")` ile gelir.
- "500'e tam eşit mi" diye sorma: puanlar 5'er 5'er artıyorsa 500'ün üstünden atlanabilir. Eklemeden önceki ve sonraki değeri karşılaştır.
- `st.add` toplamı yazar ve yeni değeri döndürür.
