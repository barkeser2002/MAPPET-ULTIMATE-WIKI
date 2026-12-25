# IScriptPlayer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](index-4.md) · [sonraki](index-6.md)

## Görev, fraksiyon, sahne ve komut

- [`getQuests`](getQuests.md): Oyuncunun görev listesini döndürür
- [`getFactions`](getFactions.md): Oyuncunun fraksiyon adlarını Java `Set` olarak döndürür
- [`playScene`](playScene.md): Oyuncuya Aperture kamera sahnesi oynatır
- [`stopScene`](stopScene.md): Oynayan Aperture kamera sahnesini durdurur
- [`executeCommand`](executeCommand.md): Komutu oyuncu yazmış gibi çalıştırır; oyuncunun kendi yetkisi geçerlidir
- [`getSkin`](getSkin.md): Oyuncu skin'inin kaynak adresini döndürür (`minecraft:skins/...`)
- [`getMinecraftPlayer`](getMinecraftPlayer.md): Ham Minecraft oyuncu nesnesini (`EntityPlayerMP`) döndürür

## Yeni sürüm: Mappet boyutları

- [`teleportToDimension`](teleportToDimension.md): Oyuncuyu kimliği verilen Mappet boyutunun doğma noktasına ışınlar
- [`teleportBack`](teleportBack.md): Oyuncuyu `teleportToDimension` ile ayrıldığı yere geri götürür ve dönüş noktasını siler
- [`hasDimensionReturnPoint`](hasDimensionReturnPoint.md): Oyuncunun `teleportBack` ile dönebileceği kayıtlı bir yer var mı, söyler
- [`teleportToOverworld`](teleportToOverworld.md): Oyuncuyu normal dünyanın (boyut 0) doğma noktasına ışınlar

## Yeni sürüm: ekranda video

- [`playVideo`](playVideo.md): Paneldeki Videolar sekmesinde kayıtlı videoyu oyuncunun ekranında oynatır
- [`closeVideo`](closeVideo.md): Oyuncunun ekranındaki videoyu kapatır
- [`getVideo`](getVideo.md): Oyuncunun ekranında oynayan videonun adını döndürür; video yoksa boş metin gelir

## Yeni sürüm: ses dosyası çalma

- [`playStaticAudio`](playStaticAudio.md): Ses dosyasını yalnızca bu oyuncuya, konumsuz çalar
