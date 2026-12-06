# Hata avı H5: Hızlanan efekt

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cift-dongu-2.md)

**Düzey:** orta · **Konu:** [aç/kapa](../../rehberler/zamanlama/ac-kapa.md) · **Önceki:** [B3](../baslangic/ac-kapa-bayragi.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (st.getNumber("hale_acik") === 1) { st.setNumber("hale_acik", 0); return; }

    st.setNumber("hale_acik", 1);
    dongu(c, String(p.getName()));
}

function dongu(c, ad)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getStates().getNumber("hale_acik") !== 1) return;

    var pos = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, pos.x, pos.y + 2.2, pos.z, 6, 0.3, 0, 0.3, 0);
    c.scheduleScript(10, function (e) { dongu(e, ad); });
}
```

## Belirti

Hale ilk açılışta düzgün. Oyuncu eşyaya hızlıca birkaç kez tıklayınca parçacıklar iki, üç katına çıkıyor. Kapatınca hepsi duruyor, açınca yine fazla geliyor; bazen sunucu yeniden başlayana kadar düzelmiyor.

## İpucu

Kapatmak döngüyü hemen durdurmaz; döngü bayrağa ancak bir sonraki turunda (en çok 10 tick sonra) bakar. O 10 tick içinde yeniden açılırsa ne olur?

## Neden

Kapat: bayrak 0 olur, ama eski döngünün bir sonraki turu zamanlanmış beklemektedir. Aç: bayrak 1 olur ve yeni bir döngü başlar. Eski döngünün bekleyen turu geldiğinde bayrağı 1 görür ve "kapatılmadım" diye devam eder. Artık iki döngü vardır. Her hızlı kapat-aç bir döngü daha ekler.

Bayrak yalnızca "açık mı" sorusunu cevaplar; "hangi döngü" sorusunu cevaplamaz.
