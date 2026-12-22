# Hata avı H20: Rekoru hep kıran oyuncu

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sifir-yok-sanma.md)

## Ders

- "Kayıt var mı" sorusunu değere değil `st.has("anahtar")` çağrısına sor.
- Aynı karışıklık yazıda: `getString` yokken boş yazı döner. Boş yazı geçerli bir değer olabiliyorsa yine `has` gerekir.
- Koşulda sayıyı tek başına kullanırken dikkat: `if (st.getNumber("puan"))` 0 puanda yanlış çıkar.
- Yeni bir hesapla denemek bu hatayı hemen gösterir. Kendi hesabında kayıt zaten vardır.
