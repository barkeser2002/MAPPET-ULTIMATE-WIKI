# Çalışma O6: Genişleyen şok dalgası

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](genisleyen-halka-3.md)

- İtme yönü `(dx, dz) / uzak`, yani merkezden canlıya doğru uzunluğu 1 olan vektördür. Canlı tam merkezdeyse bölme sıfıra gider; o durumda sabit bir yön verilir.
- `damageAs` hasarı oyuncuya yazar: ölüm mesajı ve hedefin öfkesi ona yönelir. Oyuncu çıkmışsa `damage` ile sahipsiz hasar verilir.

## Kendini sına

1. Yükseklik farkı 2 bloktan fazla olan canlıları atla. Şu an tarama küre olduğu için üst kattakiler de vuruluyor.
2. Hasar merkezden uzaklaştıkça azalsın: merkezde 8, kenarda 2.
3. Dalgayı içe doğru çalıştır: 8 bloktan başlasın, küçülsün ve canlıları merkeze çeksin. İtme vektörünün işaretini değiştirmek yeterli mi?
4. Aynı anda üç dalga atılırsa ne olur? Her birinin kendi `S` nesnesi olduğunu ve birbirine karışmadığını doğrula.

Kaynak scriptler: `nukleerpat.js`, `GravitonCrush.js`, `pentagram.js`
