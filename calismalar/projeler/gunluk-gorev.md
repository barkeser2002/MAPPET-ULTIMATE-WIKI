# Proje P8: Günlük görevler

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](gunluk-gorev-2.md)

**Düzey:** proje · **Süre:** 2,5 saat · **Önce oku:** [tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md), [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md) · **Önceki:** [O3](../orta/gunluk-odul.md), [O9](../orta/blok-sayaci.md)

## Ne yapacağız

Her gün değişen üç görev: "30 taş kır", "10 zombi öldür" gibi. İlerleme kendiliğinden sayılır, panelden bakılır, bitirince ödül alınır. Bütün oyuncular aynı gün aynı görevleri görür.

## Tasarım

- Görev havuzu tabloda: tür (`kir` ya da `oldur`), hedefin kimliği, adet, ödül.
- Günün görevleri **hesaplanır, saklanmaz**: gün numarası aynı olan herkes aynı üçlüyü bulur.
- Oyuncunun kaydı: `{ gun, ilerleme: [n, n, n], alindi: [f, f, f] }`. Gün değiştiyse kayıt sıfırlanır.
- Tetikleyiciler tek kapıya gider: `ilerlet(p, tur, kimlik)`.
