# Kopya kâğıdı: En çok kullanılan çağrılar

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](en-cok-kullanilanlar-2.md)

Yüklenen 198 scriptte hangi API çağrısının kaç scriptte geçtiği sayıldı. Liste "önce neyi öğrenmeliyim" sorusunun cevabıdır: üstteki dokuz çağrıyı bilen, scriptlerin çoğunu okuyabilir.

## Hemen her scriptte

| Çağrı | Script | Ne verir |
| --- | --- | --- |
| `c.getSubject()` | 173 | Olayı tetikleyen varlık |
| `getPosition()` | 159 | Konum: `.x`, `.y`, `.z` |
| `getName()` | 144 | Ad |
| `isPlayer()` | 138 | Varlık oyuncu mu |
| `p.send(...)` | 136 | Sohbete mesaj |
| `c.scheduleScript(...)` | 136 | Gecikmeli çağrı, döngü |
| `c.getWorld()` | 132 | Dünya: blok, parçacık, ses, varlık arama |
| `getStates()` | 127 | Kalıcı kayıt |
| `c.getServer()` | 126 | Bütün oyuncular, sunucu state'i |

## Scriptlerin yarısında

| Çağrı | Script | Konu |
| --- | --- | --- |
| `getPlayer(...)` | 105 | Oyuncuyu bulma |
| `setNumber`, `getNumber` | 104, 102 | [State](state.md) |
| `playSound(...)` | 97 | [Ses](../rehberler/efektler/ses-calma.md) |
| `getString`, `setString` | 86, 74 | State ve arayüz verisi |
| `mappet.createUI`, `openUI` | 86, 85 | [Arayüz](arayuz.md) |
| `getUIContext()`, `getLast()` | 84, 82 | Handler |
| `.id(...)`, `.wh(...)` | 84, 85 | Bileşen adı ve boyutu |
