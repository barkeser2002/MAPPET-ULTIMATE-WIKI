# Örnek: Renk seçici

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](renk-secici-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [renk-secici.js](../../raw/ornekler/arayuz-minioyun/renk-secici.js) (102 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Menü çizerken renk kodu bulmak için. Önizleme canlı değişir; düğme aynı rengi grafik, düğme ve Athena UI biçimlerinde sohbete yazar.

![Renk seçici taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/renk-secici.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `HAZIR` | Alttaki hazır renkler |

## Nasıl çalışır

- Renk tek sayıya bit kaydırmayla paketlenir: `(a << 24) | (r << 16) | (g << 8) | b`. Sondaki `>>> 0` sayının eksi çıkmasını önler.
- Damalı zemin, saydam rengin nasıl duracağını gösterir.

## Kod

```javascript
// RENK SEÇİCİ - Kırmızı, yeşil, mavi ve opaklık ayarı; script kodunu sohbete yazar.
// Kurulum: main fonksiyonunu bir tuşa bağla. Menü çizerken renk kodu bulmak için kullan.

var W = 250, H = 176;
var KANAL = ["kirmizi", "yesil", "mavi", "opak"];
var HAZIR = [0xe5564f, 0xf0b23c, 0xfff176, 0x45c97a, 0x26c6da, 0x4f8cff, 0xa56bff, 0xff6fb5, 0xffffff, 0x8a93a6, 0x2b3344, 0x101318];

function onalti(n, uzunluk)
{
    var t = Number(n).toString(16);

    while (t.length < uzunluk) t = "0" + t;

    return t;
}

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }
```
