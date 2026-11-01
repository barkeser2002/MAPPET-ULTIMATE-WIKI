# satranc.js — hamleListesi() (satır 87)

[← satranc.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hamleListesi-2.md)

```javascript
function hamleListesi(tahta, pos, enPasant)
{
    var tas = tahta[pos];
    if (tas === "") return [];
    var renk = tas.charAt(0);
    var tip = tas.charAt(1);
    var r = row(pos);
    var c = col(pos);
    var hamleler = [];

    function ekle(nr, nc)
    {
        if (nr < 0 || nr >= 8 || nc < 0 || nc >= 8) return false;
        var hedef = tahta[idx(nr, nc)];
        if (hedef !== "" && hedef.charAt(0) === renk) return false;
        hamleler.push(idx(nr, nc));
        return hedef === "";
    }

    function kaydir(dr, dc)
    {
        var nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8)
        {
            var hedef = tahta[idx(nr, nc)];
            if (hedef !== "")
            {
                if (hedef.charAt(0) !== renk) hamleler.push(idx(nr, nc));
                break;
            }
            hamleler.push(idx(nr, nc));
            nr += dr; nc += dc;
        }
    }

    if (tip === "P")
    {
        var yon = renk === "B" ? -1 : 1;
        var baslangic = renk === "B" ? 6 : 1;
        if (r + yon >= 0 && r + yon < 8 && tahta[idx(r + yon, c)] === "")
        {
            hamleler.push(idx(r + yon, c));
            if (r === baslangic && tahta[idx(r + yon * 2, c)] === "")
                hamleler.push(idx(r + yon * 2, c));
        }
        for (var dc = -1; dc <= 1; dc += 2)
        {
            var nc = c + dc;
            var nr = r + yon;
            if (nc >= 0 && nc < 8 && nr >= 0 && nr < 8)
            {
                var hedef = tahta[idx(nr, nc)];
                if (hedef !== "" && hedef.charAt(0) !== renk)
                    hamleler.push(idx(nr, nc));
```
