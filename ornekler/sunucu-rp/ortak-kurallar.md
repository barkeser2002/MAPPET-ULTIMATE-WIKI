# Sunucu ve roleplay: ortak kurallar

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ortak-kurallar-2.md)

Bu bölümdeki scriptler tek başına çalışır, ama birlikte kurulunca aynı state'leri paylaşır. Kurmadan önce buradaki kuralları bir kez oku.

## Scripti kurma

1. Mappet panelinde scriptler bölümünde yeni bir script aç. Adı sayfadaki dosya adıyla aynı olsun, `.js` yazma.
2. Kodu yapıştır, en üstteki `var` ayarlarını kendi sunucuna göre değiştir.
3. Ayarlarda sayfanın söylediği tetikleyiciye bir script bloğu ekle, script adını ve fonksiyonu yaz.
4. `server_tick` bloklarında `Frequency` alanını doldur. 20 yazarsan saniyede bir çalışır. Varsayılan 1'dir: script her tick çalışır ve sunucuyu boşuna yorar.

Scriptin `Unique` ayarı açık kalsın (yeni scriptte zaten açıktır): [ayar dosyası](../../rehberler/temeller/ayar-dosyasi.md).

## Paylaşılan state'ler

| State | Ne tutar | Yazan |
| --- | --- | --- |
| `rp_para` | cüzdandaki para | [cuzdan](cuzdan.md) ve paralı bütün örnekler |
| `rp_banka` | bankadaki para | [banka](banka.md) |
| `rp_yetkili` | 1 ise yönetici komutları açık | [yetkili-ver](yetkili-ver.md) ya da konsol |
| `rp_meslek` | `madenci`, `polis`, `doktor` gibi | [meslek-menusu](meslek-menusu.md) |
| `rp_mesai` | 1 ise görevde | [mesai-maas](mesai-maas.md) |
| `rp_afk` | 1 ise oyuncu uzakta | [afk-durumu](afk-durumu.md) |
| `rp_ad`, `rp_soyad` | rol adı | [kimlik-karti](kimlik-karti.md) |

Bunlar oyuncunun state'leridir. `rp_bekleyen.<uuid>` ise sunucu state'idir: çevrimdışı oyuncuya giden para orada bekler, oyuncu girince `cuzdan` aktarır.

## İlk yetkili

Yönetici komutları `rp_yetkili` state'ine sunucuda bakar. İlk yetkiliyi konsoldan ekle, sonrakileri `!yetki ver` ile ekleyebilirsin:

```
/mp state set <oyuncu> rp_yetkili 1
```
