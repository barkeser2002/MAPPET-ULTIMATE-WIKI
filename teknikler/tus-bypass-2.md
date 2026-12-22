# Tuş bypass: tetikleyici tuşlarını Minecraft'tan almak

[← Teknikler](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](tus-bypass.md)

## Nereye konur
- Mod açılınca (HUD açılmadan önce): `tusBypass(p, true)`.
- Mod kapanınca: `tusBypass(p, false)`.
- Giriş tetikleyicisinde (`player_login`): mod açıksa `true`, kapalıysa `false`. İstemci sunucudan çıkınca bypass'ı unutur; bu yüzden girişte yeniden açılır.

Örnek: doom.js [tusBypass()](../root-scripts/doom/tusBypass.md), [baslat()](../root-scripts/doom/baslat.md), [durdur()](../root-scripts/doom/durdur.md), [giris()](../root-scripts/doom/giris.md).

## Dikkat
- Yalnızca Tuş tetikleyicileri listesindeki tuşlar bastırılır. Doom'un tuşları (örneğin R, F, G, Q, E) o listede olmalıdır.
- Listedeki BÜTÜN tuşlar bastırılır, başka scriptin tetikleyicisi olsa bile: istemci tetikleyicinin koşulunu bilmez.
- Oyuncu Mappet ayarlarında "Sunucu tuşlarımı devralabilsin" seçeneğini kapatırsa bypass onda açılmaz. Tetikleyiciler yine çalışır, vanilla işlevler de çalışır.
- ESC, F1, F3, ekran görüntüsü ve tam ekran tuşları hiçbir zaman bastırılmaz. Fare düğmeleri 1.3.13'ten beri tetikleyici olabilir ve bastırılır; tekerlek çevirme bastırılmaz.
- `Keyboard.isKeyDown` ile klavyeyi doğrudan okuyan modlar etkilenmez.
