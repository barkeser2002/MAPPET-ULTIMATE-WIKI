# kilikdegistirme.js — handler() (satır 51)

[← kilikdegistirme.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
                tag.setString("Skin",url);
                var updated=mappet.createMorph(tag);
                s.setMorph(updated);
                s.send("\u00a7aSkin guncellendi");
            }else{
                var manual=mappet.createMorph('{Name:"blockbuster.fred_3d",Skin:"'+url+'",ForcedSettings:0b}');
                s.setMorph(manual);
                s.send("\u00a7aSkin manuel eklendi");
            }
        }else{
            s.send("\u00a7cSkin URL girin");
        }
    }
    
    if(last==="btn_copy"){
        var selected=mappet.get("__selectedPlayer__");
        if(selected&&selected!==""){
            if (selected.toLowerCase() === "astro") {
                s.send("§castro'nun kılığını kopyalayamazsın!");
                return;
            }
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
