# satranc.js — hamleListesi() (satır 87)

[← satranc.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hamleListesi.md)

```javascript
                if (enPasant === idx(nr, nc))
                    hamleler.push(idx(nr, nc));
            }
        }
    }
    else if (tip === "K") { kaydir(1,0); kaydir(-1,0); kaydir(0,1); kaydir(0,-1); }
    else if (tip === "A")
    {
        var atH = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
        for (var i = 0; i < atH.length; i++) ekle(r+atH[i][0], c+atH[i][1]);
    }
    else if (tip === "F") { kaydir(1,1); kaydir(1,-1); kaydir(-1,1); kaydir(-1,-1); }
    else if (tip === "V")
    {
        kaydir(1,0); kaydir(-1,0); kaydir(0,1); kaydir(0,-1);
        kaydir(1,1); kaydir(1,-1); kaydir(-1,1); kaydir(-1,-1);
    }
    else if (tip === "S")
    {
        var sahH = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
        for (var i = 0; i < sahH.length; i++) ekle(r+sahH[i][0], c+sahH[i][1]);
    }

    return hamleler;
}
```
