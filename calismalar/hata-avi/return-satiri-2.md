# Hata avı H19: Boş dönen fonksiyon

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](return-satiri.md)

## Ders

- `return` ile döndürdüğün şey aynı satırda başlamalı.
- Uzun toplamda da geçerli: `return a` yazıp alt satıra `+ b` koymak sorun çıkarmaz (cümle bitmemiş görünür), ama `return` yazıp alt satıra `a + b` koymak boş döner.
- Kaygılanmak istemiyorsan önce değişkene koy, sonra döndür: `var ayar = { ... }; return ayar;`
- "undefined" hatasında hata satırına değil, o değeri **üreten** fonksiyona bak.
