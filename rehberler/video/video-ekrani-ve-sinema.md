# Rehber: Video ekranı ve sinema

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](video-ekrani-ve-sinema-2.md)

İki ayrı özellik var. **Video ekranı**, dünyaya koyduğun bir bloktur; yanından geçen herkes aynı filmi görür. **Sinema** ise hazır salonları olan ayrı bir boyuttur; oyuncular oraya gidip birlikte film izler. Yalnız bir oyuncunun ekranında video açmak için: [oyuncunun ekranında video oynat](ekranda-video.md).

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

En kısa yol: video ekranı bloğunu koy, koordinatını yaz.

```
/mp video 100 65 -20 play https://youtu.be/...
```

Sinemaya gitmek için oyuncu sohbete `/sinema` yazar.

## Video ekranı bloğu

Blok yaratıcı envanterde **Mappet** sekmesindedir: **Video ekranı** (`mappet:video_screen`). Hayatta kalma kipinde kırılmaz.

Ayarlamak için bloğa ya da görüntüsüne sağ tıkla. Yaratıcı kipte olman ve güvenlik panelinde **Tetikleyici ve blok düzenleyicileri** (`blocks`) iznin olması gerekir.

| Bölüm | Ayarlar |
| --- | --- |
| **Film** | Link; Videolar iznin varsa **Kayıtlı videolar**; **Oynat**, **Duraklat**, **Durdur** |
| **Boyut** | **Genişlik**, **Yükseklik**, **Yüksekliği 16:9 yap** |
| **Konum** | **Sağa** ve **Yukarı** (-32 ile 32), **Öne** (-8 ile 8) |
| **Ses** | **Ses düzeyi**, **Mesafe**, **Tekrarla** |

Varsayılan ekran 4 × 2.25 bloktur, sesi 16 bloktan duyulur.

| Sınır | Değer |
| --- | --- |
| Genişlik ve yükseklik | 1 ile 12 blok; üst sınır `video.max_size` |
| Ses mesafesi | en çok 32 blok; üst sınır `video.max_radius` |
| Kalite | en çok 480p |
| Aynı anda oynayan film | Oyuncu başına en yakın 2 ekran. Oyuncunun kendi ekranında video varsa o da birini doldurur. |
