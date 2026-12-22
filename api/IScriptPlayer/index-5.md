# IScriptPlayer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](index-4.md)

## Görev, fraksiyon, sahne ve komut

- [`getQuests`](getQuests.md): Oyuncunun görev listesini döndürür
- [`getFactions`](getFactions.md): Oyuncunun fraksiyon adlarını Java `Set` olarak döndürür
- [`playScene`](playScene.md): Oyuncuya Aperture kamera sahnesi oynatır
- [`stopScene`](stopScene.md): Oynayan Aperture kamera sahnesini durdurur
- [`executeCommand`](executeCommand.md): Komutu oyuncu yazmış gibi çalıştırır; oyuncunun kendi yetkisi geçerlidir
- [`getSkin`](getSkin.md): Oyuncu skin'inin kaynak adresini döndürür (`minecraft:skins/...`)
- [`getMinecraftPlayer`](getMinecraftPlayer.md): Ham Minecraft oyuncu nesnesini (`EntityPlayerMP`) döndürür

## Yeni sürüm: ses dosyası çalma

- [`playStaticAudio`](playStaticAudio.md): Ses dosyasını yalnızca bu oyuncuya, konumsuz çalar

## Yeni sürüm: tuş bypass

- [`setHotkeyOverride`](setHotkeyOverride.md): Açıkken, tetikleyici atanmış tuşlar oyuncuda yalnızca tetikleyiciyi çalıştırır; tuşun Minecraft işlevi kapanır
- [`isHotkeyOverride`](isHotkeyOverride.md): Tuş bypass'ının sunucu tarafında açık olup olmadığını söyler

## Yeni sürüm: Athena UI

- [`hasAthenaUI`](hasAthenaUI.md): Oyuncunun istemcisinde Athena UI (1.6.0 ve üstü) var mı, söyler
- [`openAthenaUI`](openAthenaUI.md): `mappet.createAthenaUI` ile kurulan tuvali açar; açık olan tuvalin yerini alır
- [`getAthenaUI`](getAthenaUI.md): Son açılan Athena tuvalinin bağlamını (IAthenaUIContext) döndürür; hiç açılmadıysa `null`
- [`closeAthenaUI`](closeAthenaUI.md): Oyuncunun Athena tuvalini kapatır
