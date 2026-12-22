# Örnek: Pusula şeridi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](pusula.md) · [sonraki](pusula-3.md)

## Kod

```javascript
// PUSULA ŞERİDİ - Bakış yönüne göre kayan K-D-G-B şeridi ve işaretlenen noktaya yön.
// Kurulum: main -> tuş (aç/kapa), isaretle -> başka bir tuş (bulunduğun yeri işaretler, yeniden basınca siler),
//          giris -> player_login tetikleyicisi (açık bırakıldıysa girişte yeniden başlar).

var ADIM = 15;                               // şeritteki iki işaret arası derece
var YARIM = 6;                               // ortanın her iki yanındaki işaret sayısı
var ARALIK = 3;                              // kaç tick'te bir yenilensin

// Minecraft'ta yaw 0 güney, 90 batı, 180 kuzey, 270 doğudur
var HARF = { 0: "G", 45: "GB", 90: "B", 135: "KB", 180: "§cK", 225: "KD", 270: "D", 315: "GD" };

function dereceye(a) { return ((a % 360) + 360) % 360; }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (st.getNumber("pusula_acik") === 1)
    {
        st.setNumber("pusula_acik", 0);
        p.sendActionBar("");
        return;
    }

    var jeton = Math.floor(Math.random() * 1000000000);

    st.setNumber("pusula_acik", 1);
    st.setNumber("pusula_jeton", jeton);
    dongu(c, String(p.getName()), jeton);
}

// Oyundan çıkınca döngü durur ama "açık" bilgisi kalır; girişte kaldığı yerden sürdür
function giris(c)
{
    var st = c.getSubject().getStates();

    if (st.getNumber("pusula_acik") !== 1) return;

    st.setNumber("pusula_acik", 0);
    main(c);
}
```
