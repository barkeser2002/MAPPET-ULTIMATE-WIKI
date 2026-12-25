# Rehber: Oyuncunun ekranında video oynat

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](ekranda-video-2.md)

Videoyu bir adla kaydedersin, sonra o adı komutla ya da scriptle oynatırsın. Video bütün ekranı kaplayabilir ya da köşede küçük durabilir. Dünyaya konan ekran ayrı konudur: [video ekranı ve sinema](video-ekrani-ve-sinema.md).

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

## En kısa çalışan yol

Script videoyu `tanitim` adıyla kaydeder ve scripti çalıştıran oyuncuda oynatır. `Url` değerini kendi linkinle değiştir.

```javascript
function main(c)
{
    c.getServer().getVideos().set("tanitim", {
        Url: "https://youtu.be/...",
        Title: "Tanıtım",
        Fullscreen: false,
        X: 0.8,
        Y: 0.2,
        Width: 0.3
    });

    c.getPlayer().playVideo("tanitim");
}
```

Kayıt kalıcıdır, bir kez yapman yeter. Sonraki scriptlerde yalnız `playVideo("tanitim")` satırı kalır. Kayıtlı videoyu komutla da oynatabilirsin:

```
/mp video show @a tanitim
/mp video close @a
```

## Panelden kaydet

Mappet panelinde **Videolar** sekmesini aç. Sekmeyi görmek için güvenlik panelindeki **Videolar** izni (`videos`) gerekir.

| Bölüm | İçindekiler |
| --- | --- |
| **Film** | **Link**, **Başlık**, **Önizle** (oynarken **Duraklat** ve **Devam** olur), **Durdur** |
| **Ekrandaki yeri** | **Tam ekran**; kapalıyken **Yatay**, **Dikey**, **Genişlik** |
| **Seçenekler** | **Ses düzeyi**, **Tekrarla**, **F1'de gizle**, **Genel** |

**Önizle** videoyu senin ekranında gerçek yerinde gösterir. Linki yayına almadan önce burada dene: oyuncunun ekranında yükleniyor ya da hata yazısı çıkmaz, açılmayan video hiç görünmez.
