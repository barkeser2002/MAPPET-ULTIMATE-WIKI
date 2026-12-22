# Kod okuma K8: Baş eğdirme (Obey.js ve UnObey.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](bas-egdirme-2.md)

**Düzey:** orta · **Süre:** 25 dk · **Script:** [Obey.js](../../scripts/Obey/index.md), [UnObey.js](../../scripts/UnObey/index.md) (46 ve 8 satır) · **Önce yap:** [O2](../orta/sureli-dondurma.md)

Oyuncuyu yerine kilitleyip başını yavaşça yere eğdiren iki script. Kısa ama iki fonksiyonun, state'in ve zamanlamanın birbirine nasıl bağlandığını iyi gösterir.

## Sorular

1. Baş kaç adımda yere iner? Toplam ne kadar sürer?
2. `obey_pitch` neden değişkende değil state'te duruyor? Neden `setNumber` değil `setString`?
3. `s.executeScript("Obey.js", "tick", c)` çağrısındaki üçüncü argüman neden var?
4. Dosyanın adını `Egil.js` yaparsan ne bozulur? Hata görür müsün?
5. Oyuncu gökyüzüne bakarken script çalışırsa ilk tick'te ne görünür?
6. Baş inerken UnObey çalışırsa ne olur? Adım adım izle.
7. Obey bir saniye arayla iki kez çalışırsa hareket nasıl görünür?
