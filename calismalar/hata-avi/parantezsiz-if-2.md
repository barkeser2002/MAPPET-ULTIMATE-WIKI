# Hata avı H21: Bedelsiz satın alma

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](parantezsiz-if.md)

## Ders

- Tek cümlelik `if` aynı satırda bitiyorsa parantezsiz yazılabilir: `if (!p) return;`. Alt satıra geçtiğin anda parantez aç.
- Aynı kural `for`, `while` ve `else` için de geçerli.
- "Hata yok ama devamı çalışmıyor" belirtisinde erken `return` ara. Hızlı yol: şüphelendiğin satırlardan önce `p.send("1")`, `p.send("2")` yaz ve hangisinin gelmediğine bak.
- Bir satırı sonradan eklerken bu hataya düşmek kolaydır: önce tek satırlık `if` vardı, araya mesaj eklendi.
