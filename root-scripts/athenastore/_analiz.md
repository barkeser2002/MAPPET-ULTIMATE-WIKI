# athenastore.js — analiz

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Soldan ürün seçilir, sağda gömülü piksel resmi ve açıklaması görünür. Fiyat soran oyuncunun adı kaydedilir ve satıcı girince bekleyen talep sayısını görür.

## Giriş noktaları
- [main()](main.md): mağazayı açar.
- [talepler()](talepler.md): satıcıya gelen talepleri listeler.
- [talepTemizle()](talepTemizle.md): talep listesini temizler.
- [girisBildirimi()](girisBildirimi.md): oyuncu girişi tetikleyicisi.
- [magazaHandler()](magazaHandler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `SATICI` (`"SaticiAdi"`): Fiyat soran oyuncuların haber verdiği kişi
- `TALEP_AKTIF` (`true`): false: haber verme düğmesi görünmez
- `TALEP_BEKLEME_SN` (`60`): Aynı oyuncunun iki talebi arası bekleme
- `YONETICILER` (`[]`): Satıcı dışında talepleri görebilecekler. Örn: ["oyuncuadi"]
- `ST_SEC` (`"athena_sec"`): Oyuncu state: seçili ürün
- `ST_KAT` (`"athena_kat"`): Oyuncu state: sekme (tum / Aksesuar / Büyük Model / fav)
- `ST_FAV` (`"athena_fav"`): Oyuncu state: favoriler (JSON)
- `ST_MOD` (`"athena_3d"`): Oyuncu state: 1 = 3D önizleme
- `ST_MSG` (`"athena_msg"`): Oyuncu state: bir kerelik durum mesajı
- `ST_SAYFA` (`"athena_sayfa"`): Oyuncu state: liste sayfası
- `ST_TALEP` (`"athena_talep_son"`): Oyuncu state: son talep zamanı
- `K_TALEP` (`"athena_talepler"`): Sunucu state: talep kayıtları (JSON)

## Dikkat
- `SATICI` ve `YONETICILER` değerlerini kendi sunucunuza göre yazın.
- Ürün resimlerinin verisi (`GORSELLER`) sayfada kısaltıldı; tamamı ham dosyadadır.
- Yayınlanan kopyada satıcı adı `SaticiAdi` yer tutucusuyla değiştirildi.
