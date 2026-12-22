# Örnek: Ses tahtası

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](ses-tahtasi-2.md)

**Düzey:** başlangıç · **Fonksiyon:** `main`

**Tam dosya:** [ses-tahtasi.js](../../raw/ornekler/arayuz-minioyun/ses-tahtasi.js) (82 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Script yazarken doğru sesi bulmak için küçük bir araç. Listeden seçince ses çalar, “Kodu yaz” o sesin hazır kod satırını sohbete yazar.

![Ses tahtası taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/ses-tahtasi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `SESLER` | Listelenen ses adları, `minecraft:` ön eki olmadan |

## Nasıl çalışır

- Süzgeç listeyi yeniler ve ilk satırı seçer; `data.setString` sunucudaki seçimi de değiştirir.
- Sesi yalnızca menüyü açan duyar: `playStaticSound` oyuncuya özeldir.
