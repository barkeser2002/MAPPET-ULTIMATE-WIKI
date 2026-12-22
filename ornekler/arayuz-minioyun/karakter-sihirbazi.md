# Örnek: Karakter sihirbazı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](karakter-sihirbazi-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`

**Tam dosya:** [karakter-sihirbazi.js](../../raw/ornekler/arayuz-minioyun/karakter-sihirbazi.js) (167 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Karakter oluşturma ekranı. Oyuncu ad ve soyad yazar, sınıf seçer, beş ek puan dağıtır ve özeti onaylar. Menüyü kapatıp açınca kaldığı adımdan sürer.

![Karakter sihirbazı taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/karakter-sihirbazi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa, NPC'ye ya da `player_login` tetikleyicisine bağla.
- Sonuç oyuncu durumundadır: `krk_ad`, `krk_sinif`, `krk_puan_0` ile `krk_puan_2`.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `SINIFLAR` | Sınıf adı, açıklaması ve başlangıç puanları |
| `OZELLIK` | Puan adları |
| `DAGIT` | Oyuncunun dağıtacağı ek puan |

## Nasıl çalışır

- Taslak bellekte durur; her adım menüyü baştan kurar, geri dönünce yazılanlar kaybolmaz.
- Ad yalnızca harflerden oluşur ve ilk harfi Türkçeye uygun büyütülür.
- Karakter bir kez kurulur; ikinci kez açınca yalnızca bilgisi yazılır.
