# Örnek: Deve cüce

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](deve-cuce-2.md)

**Düzey:** orta · **Fonksiyon:** `main`, `iptal`

**Tam dosya:** [deve-cuce.js](../../raw/ornekler/arayuz-minioyun/deve-cuce.js) (166 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Alandaki bütün oyuncularla oynanır. Her turda süre kısalır, beşinci turdan sonra “DEVE DEĞİL” gibi şaşırtmacalar gelir. Son kalan kazanır.

![Deve cüce taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/deve-cuce.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- Boş bir alan seç, köşelerini `ALAN` içine yaz.
- `main` ve `iptal` fonksiyonlarını yetkili tuşlarına bağla.
- Oyuncular alana girince `main` ile başlat.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `ALAN`, `BOYUT`, `CIKIS` | Alanın köşeleri, dünyası ve elenenlerin yeri |
| `ILK_SURE`, `EN_KISA` | Tepki süresi (tick) |
| `ZOR_TUR` | Şaşırtmacaların başladığı tur |
| `EN_AZ` | En az oyuncu |

## Nasıl çalışır

- Komuttan sonra süre dolunca `isSneaking()` bir kez denetlenir.
- Herkes birden yanılırsa kimse elenmez, tur tekrarlanır.
- Alandan çıkan elenir.
