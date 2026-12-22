# Örnek: Hesap makinesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](hesap-makinesi-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [hesap-makinesi.js](../../raw/ornekler/arayuz-minioyun/hesap-makinesi.js) (137 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Dört işlem, yüzde ve işaret değiştirme yapan hesap makinesi. Düğmelerle ya da klavyeyle kullanılır.

![Hesap makinesi taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/hesap-makinesi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da eşyaya bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `TUSLAR` | Düğmelerin sırası |
| `KLAVYE` | Klavye kodu ve karşılığı |

## Nasıl çalışır

- Düğmeler döngüyle çizilir; yer, sıra numarasından `% 4` ve `Math.floor(i / 4)` ile bulunur.
- Klavye ve düğme aynı `bas` fonksiyonuna gider, hesap tek yerde durur.
- Sonuç 10 basamağa yuvarlanır, `0.1 + 0.2` ekranda `0.3` olur.
