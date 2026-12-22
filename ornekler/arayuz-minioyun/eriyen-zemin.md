# Örnek: Eriyen zemin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](eriyen-zemin-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`, `iptal`

**Tam dosya:** [eriyen-zemin.js](../../raw/ornekler/arayuz-minioyun/eriyen-zemin.js) (259 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

TNT Run kurallı oyun. Üst üste katlarda koşarsın, bastığın bloklar arkandan erir. Oyun bitince zemin aynen geri gelir.

![Eriyen zemin taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/eriyen-zemin.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- Üst üste düz katlar kur, en alta boşluk bırak. Köşeleri ve katların y değerlerini ayarlara yaz.
- `main` ve `iptal` fonksiyonlarını yetkili tuşlarına bağla.
- Oyuncular zemine çıkınca `main` ile başlat.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `X1`, `Z1`, `X2`, `Z2`, `KAT` | Zeminin köşeleri (en çok 31x31) ve katlar |
| `DUSUS_Y`, `CIKIS` | Eleme yüksekliği ve elenenlerin yeri |
| `GECIKME` | Basınca kaç tick sonra düşsün |
| `UYARI` | Kızaran blok; zeminde bu bloktan olmasın |

## Nasıl çalışır

- Bütün katlar başlarken sunucu durumuna yazılır. Sunucu kapansa bile `iptal` zemini onarır.
- Onarımı arenanın yanında çalıştır: uzaktaki, yüklenmemiş bölgeye blok konmaz.
- Oyuncunun dört köşesinin altına bakılır, kenarda durmak kurtarmaz.
