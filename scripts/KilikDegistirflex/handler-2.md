# KilikDegistirflex.js — handler() (satır 23)

[← KilikDegistirflex.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
            s.send("\u00a7cSkin URL girin");
        }
    }
    if(last==="btn_copy"){
        var selected=mappet.get("__selectedPlayer__");
        if(selected&&selected!==""){
            var target=c.getServer().getPlayer(selected);
            if(target){
                var morph=target.getMorph();
                if(morph){
                    s.setMorph(morph);
                    s.send("\u00a7a"+selected+" kiligi kopyalandi");
                }else{
                    s.send("\u00a7cBu oyuncunun kiligi yok");
                }
            }else{
                s.send("\u00a7cOyuncu bulunamadi");
            }
        }else{
            s.send("\u00a7cOnce oyuncu sec");
        }
    }
}
```
