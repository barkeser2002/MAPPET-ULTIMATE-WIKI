# Örnek: Yılan

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](yilan-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`

**Tam dosya:** [yilan.js](../../raw/ornekler/arayuz-minioyun/yilan.js) (168 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Yemi topla, duvara ve kendine çarpma. Rekor oyuncuda saklanır.

![Yılan taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/yilan.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla. Oyun ok tuşları ya da WASD ile oynanır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `EN`, `BOY`, `KARE` | Tahtanın ölçüsü ve kare boyu |
| `YAVAS`, `HIZLI` | İki adım arası tick: başta ve en hızlıda |
| `DUVAR` | `false` ise kenardan çıkan karşı taraftan girer |

## Nasıl çalışır

- Basılan yönler sıraya girer, her adımda biri kullanılır. Hızlı iki dönüş kaybolmaz.
- Tam geri dönüş sayılmaz.
- Kuyruk önce çekilir, kuyruğun boşalttığı kareye girilebilir.

## Kod

```javascript
// YILAN - Ok tuşları ya da WASD ile oynanan klasik yılan. Yedikçe uzar ve hızlanır.
// Kurulum: main fonksiyonunu bir tuşa bağla.

var EN = 20, BOY = 14, KARE = 12;            // tahta ölçüsü (kare) ve kare boyu (piksel)
var YAVAS = 5, HIZLI = 2;                    // iki adım arası tick: başta ve en sonda
var DUVAR = true;                            // false: kenardan çıkan karşı taraftan girer
var YON = { yukari: [0, -1], asagi: [0, 1], sol: [-1, 0], sag: [1, 0] };
var TUS = [[200, "yukari"], [17, "yukari"], [208, "asagi"], [31, "asagi"], [203, "sol"], [30, "sol"], [205, "sag"], [32, "sag"]];

function oku(ad)
{
    var ham = mappet.get("yilan." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}
```
