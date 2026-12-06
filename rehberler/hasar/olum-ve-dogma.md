# Rehber: Ölüm ve yeniden doğma akışı

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](olum-ve-dogma-2.md)

Ölümle ilgili üç tetikleyici var: `player_death` (öldüğü an), `player_respawn` (yeniden doğduğu an) ve `entity_death` (her canlı için). Ölüm cezası, eşya koruma ve özel doğma noktası bunlarla kurulur.

Ölüm anında oyuncu henüz doğmamıştır. Işınlama, eşya verme ve etki uygulama gibi işleri ya `player_respawn` içinde yap ya da ölüm işlevinden kısa aralıklarla "canlandı mı" diye bakan bir bekleme kur:

```javascript
// player_death tetikleyicisi
function oldu(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();
    var st = p.getStates();

    st.setString("olum_yer", pos.x + "," + pos.y + "," + pos.z + "," + p.getDimension());
    st.add("olum_sayisi", 1);

    c.scheduleScript("canlaninca", 10);
}

function canlaninca(c)
{
    var p = c.getSubject();

    if (!p) return;                                         // çıktı
    if (p.getHp() <= 0) { c.scheduleScript("canlaninca", 10); return; }

    // artık hayatta: ışınla, eşya ver, etki uygula
}
```

[`codemandeath.js`](../../root-scripts/codemandeath/index.md) ölen oyuncuyu bir süre "hapse" alır: öldüğü yerin 1000 blok üstünde, kör halde bekletir; süre dolunca geri bırakır. İlk ölüm 1 dakika, her ölüm 1 dakika fazlası, en çok 10 dakika. İşlevleri şu tetikleyicilere bağlanır:

- `main`, `player_death`: süreyi hesaplar, dönüş noktasını kaydeder, hapsi başlatır.
- `cikis`, `player_logout`: kalan süreyi kaydeder.
- `giris`, `player_login`: kalan süre varsa hapsi sürdürür.
- `iptal`, `reset`, `resetall`: yöneticinin elle çalıştırdığı çıkarma ve sıfırlama işlevleri.

Scriptin başındaki sürüm notları bu tür bir sistemde nelerin ters gittiğinin iyi bir listesidir:
