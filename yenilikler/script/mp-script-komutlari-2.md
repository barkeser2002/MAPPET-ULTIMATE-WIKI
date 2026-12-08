# /mp script komutları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](mp-script-komutlari.md) · [sonraki](mp-script-komutlari-3.md)

| Komut | Sözdizimi | Ne yapar |
|---|---|---|
| `exec` | `/mp script exec <target> <id> [function] [data]` | Scripti hedef oyuncular üzerinde (`~` ise sunucu üzerinde) çalıştırır. `function` yoksa `main` çağrılır. `data` NBT olarak olaya verilir. |
| `engines` | `/mp script engines` | Bulunan script motorlarını listeler. |
| `dts` | `/mp script dts` | Script belgelerinden TypeScript tanımlarını `config/mappet/mappet.d.ts` dosyasına yazar. |

Varsayılan (`ScriptManager`):

- `disable` ve `exec` (durdurulmuş scriptte) hata verir; `eval` durdurulmuş kontrolünü atlar (bkz. Sınırlar).
- `list` ve `errors` oyuncuya en fazla 50 satır gösterir; konsol hepsini görür.
- `eval` oyuncuya 2000 karakterden fazla çıktı göstermez.

### Çıktı örnekleri (lang: tr_TR)

| Durum | Mesaj (kısaltılmış) |
|---|---|
| `list` başlığı | `Scriptler: <sayı>, durdurulmuş: <sayı>.` |
| Satır, hatasız | `- <id>` |
| Satır, hatalı | `- <id> (<n> hata)` |
| Satır, durdurulmuş | `- <id> (<n> hata, durduruldu)` |
| `errors` boş | `Sunucu açıldığından beri script hatası yok.` |
| `errors <id>` satırı | `<n> sn önce, <fonksiyon>() satır <satır>: <mesaj>` (mesaj 200 karakterde kesilir) |
| `enable` | `<id> scripti yeniden çalışıyor; hata sayısı sıfırlandı.` |
| `disable` | `<id> scripti ... sunucu yeniden başlayana kadar durduruldu.` |
| `reload` | `<id> scripti diskten yeniden yüklendi; hata sayısı sıfırlandı.` |
| `dts` | `Script API türleri <yol> dosyasına yazıldı.` |
