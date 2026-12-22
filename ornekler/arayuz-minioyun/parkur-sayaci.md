# Örnek: Parkur sayacı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](parkur-sayaci-2.md)

**Düzey:** orta · **Fonksiyon:** `main`, `yerYaz`, `birak`, `siralama`

**Tam dosya:** [parkur-sayaci.js](../../raw/ornekler/arayuz-minioyun/parkur-sayaci.js) (167 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Süre aksiyon çubuğunda akar. Her noktada en iyi koşuna göre farkın yazılır; düşünce son noktaya dönersin.

![Parkur sayacı taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/parkur-sayaci.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu başlangıçtaki basınç plakasına, bölgeye ya da tuşa bağla.
- Noktaların üstünde dururken `yerYaz` çalıştır, çıkan sayıları `KONTROL` ve `BITIS` içine yaz.
- `birak` ve `siralama` isteğe bağlı tuşlardır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `KONTROL`, `BITIS` | Sırayla geçilecek noktalar ve bitiş |
| `DUSUS_Y` | Altına inen son noktaya döner |
| `YARICAP` | Noktaya ne kadar yaklaşmak yeter |
| `UZAK` | Bu kadar uzaklaşan koşuyu bırakmış sayılır |

## Nasıl çalışır

- Noktalar sırayla geçilir, atlayan bitiremez. Uçmak koşuyu iptal eder.
- Düşüşte `setFallDistance(0)` hasarı önler.
- En iyi süreler sunucu durumunda tek tabloda durur, ilk on listelenir.
