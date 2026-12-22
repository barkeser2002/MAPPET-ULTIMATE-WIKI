# Örnek: Sıcak patates

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](sicak-patates-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`, `iptal`, `vurus`, `sagTik`

**Tam dosya:** [sicak-patates.js](../../raw/ornekler/arayuz-minioyun/sicak-patates.js) (218 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Rastgele birine patates verilir. Vurarak ya da sağ tıklayarak başkasına geçer, fitilin ne zaman biteceği söylenmez. Son kalan kazanır.

![Sıcak patates taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/sicak-patates.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- Alanın köşelerini `ALAN` içine yaz.
- `main` ve `iptal` fonksiyonlarını yetkili tuşlarına bağla.
- `vurus` fonksiyonunu `entity_attacked`, `sagTik` fonksiyonunu `player_entity_interact` tetikleyicisine ekle.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `ALAN`, `BOYUT`, `CIKIS` | Alan, dünyası ve elenenlerin yeri |
| `FITIL_EN_AZ`, `FITIL_EN_COK` | Patlama süresi (saniye) |
| `KORUMA` | Alan kişinin geri veremediği süre (ms) |

## Nasıl çalışır

- Tek döngü çalışır, işleri zaman damgaları belirler.
- Oyuncular arası vuruş iptal edilir, kimse hasar almaz.
- Vuruş olayı sunucunun PvP ayarına bağlı olabilir. Patates vurarak geçmiyorsa sağ tık dene.
