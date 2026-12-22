# Örnek: Başvuru formu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](basvuru-formu-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`, `incele`, `giris`

**Tam dosya:** [basvuru-formu.js](../../raw/ornekler/arayuz-minioyun/basvuru-formu.js) (180 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Yetkili ya da ekip başvurusu için iki ekran: oyuncunun doldurduğu form ve yetkilinin inceleme listesi. Sonuç oyuncuya hemen, çevrimdışıysa ilk girişte söylenir.

![Başvuru formu taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/basvuru-formu.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu oyuncuların tuşuna ya da NPC'ye, `incele` fonksiyonunu yetkili tuşuna bağla.
- `giris` fonksiyonunu `player_login` tetikleyicisine ekle.
- `YETKILILER` listesine adları küçük harfle yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `YETKILILER` | Başvuruları görebilenler |
| `DENEYIM` | Deneyim listesinin seçenekleri |
| `EN_AZ_YAZI` | “Neden” alanının en az harf sayısı |
| `denetle` | Alan kuralları (yaş sınırı burada) |

## Nasıl çalışır

- Alanlar sunucuda denetlenir, ilk hata formun altında yazar.
- İki yetkili aynı başvuruyu açarsa ilk karar geçerlidir.
- Oyuncunun yazdığı `[` işareti korunur; menü yazılarında renk koduna dönüşür.
