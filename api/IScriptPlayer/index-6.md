# IScriptPlayer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](index-5.md)

## Yeni sürüm: tuş bypass

- [`setHotkeyOverride`](setHotkeyOverride.md): Açıkken, tetikleyici atanmış tuşlar oyuncuda yalnızca tetikleyiciyi çalıştırır; tuşun Minecraft işlevi kapanır
- [`isHotkeyOverride`](isHotkeyOverride.md): Tuş bypass'ının sunucu tarafında açık olup olmadığını söyler

## Yeni sürüm: Athena UI

- [`hasAthenaUI`](hasAthenaUI.md): Oyuncunun istemcisinde Athena UI (1.6.0 ve üstü) var mı, söyler
- [`openAthenaUI`](openAthenaUI.md): `mappet.createAthenaUI` ile kurulan tuvali açar; açık olan tuvalin yerini alır
- [`getAthenaUI`](getAthenaUI.md): Son açılan Athena tuvalinin bağlamını (IAthenaUIContext) döndürür; hiç açılmadıysa `null`
- [`closeAthenaUI`](closeAthenaUI.md): Oyuncunun Athena tuvalini kapatır
