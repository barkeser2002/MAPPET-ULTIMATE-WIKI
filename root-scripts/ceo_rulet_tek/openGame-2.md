# ceo_rulet_tek.js — openGame() (satır 233)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](openGame.md)

```javascript
                uc.get('status').label('§eSON VIRAJ • §fSonuc kilitleniyor...');
                if(frame===134)sound(pl,'minecraft:block.note.chime',1.4);
            }else{
                uc.get('status').label(ODULLER[r.prize].ad+' §fKAZANDIN!');
                if(frame===147){deliver(cx,pl,current);prizeBurst(pl,r);}
                celebrate(uc.get('fx'),r,frame-147);
                if(ODULLER[r.prize].ozel==='ceo')uc.get('h10_ceo_'+r.id).visible(true);
            }
            uc.sendToPlayer();
            if(frame>=190){finished=true;if(ODULLER[r.prize].ozel==='ceo'&&load(pl).status==='done')openSoru(cx,pl,r);return;}
            cx.scheduleScript(1,tick);
        }catch(e){finished=true;deliver(cx,pl,current);}
    }
    c.scheduleScript(1,tick);
}
```
