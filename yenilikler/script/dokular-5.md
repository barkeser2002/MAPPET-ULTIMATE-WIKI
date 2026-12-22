# Doku kütüphanesi ve script doku API'si

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](dokular-4.md) · [sonraki](dokular-6.md)

- Morph ve diğer McLib yerleri web adreslerini (`http(s)://...`) ayrıca `UrlTextureHook` ile yakalar. Bu adresler sunucuya `loadForPlayer` üzerinden bildirilir ve sunucu kütüphaneye alır. Oyuncu bağlantı başına en çok `UrlAsks.MAX_URLS` adres bildirebilir.
- Kütüphanedeki resimler McLib'in doku seçicisinde de listelenir (`MappetTextureTree`). Oyuncu bunları elle seçebilir.
- `mp.tex:` adresi arayüz resminde, morph skin'inde ve HUD sprite'ında kullanılır. Oyun onu normal bir doku adı gibi görür, bu yüzden doku adı isteyen her alana yazılabilir.

## Ayarlar ve komutlar

Ayar ekranında kategori `textures` (Dokular). `textures.*` sınırları yalnız sunucu açılırken okunur; `max_side` ya da `max_megapixels` değiştiyse dokular o açılışta yeniden denetlenir. Tablodaki son iki ayar her indirmede okunur, yeniden başlatma gerekmez.

| Ayar yolu | Tür | Varsayılan | Aralık | Ne için |
|---|---|---|---|---|
| `textures.max_file_mb` | tam sayı | 8 | 1–64 | En büyük resim dosyası, MB |
| `textures.max_side` | tam sayı | 4096 | 16–8192 | En büyük kenar, piksel (animasyonda bir kare) |
| `textures.max_megapixels` | tam sayı | 8 | 1–64 | Bir dokudaki toplam piksel, milyon (tüm kareler) |
| `textures.max_downloads_mb` | tam sayı | 1024 | 64–65536 | `loadTexture` indirmeleri için disk, MB |
| `integrations.allow_lan_sound_urls` | açık/kapalı | kapalı | — | Yerel ağ adreslerine izin |
| `audio.allowed_hosts` | metin | boş | — | İndirme alan adı listesi (virgüllü). Boşsa her genel adres kabul edilir |
