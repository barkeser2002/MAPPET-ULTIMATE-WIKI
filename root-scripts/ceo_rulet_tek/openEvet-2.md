# ceo_rulet_tek.js — openEvet() (satır 430)

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](openEvet.md)

```javascript
                var fx=uc.get('confetti');fx.removeAll();
                for(j=0;j<32;j++)box(fx,(j*61+frame*(j%2?1:-1)+896)%448,(j*17+frame*3)%206,3,5,j%3===0?GOLD:(j%3===1?BLUE:0xffff7eae));
                if(frame===35){particles(pl,'fireworksSpark',40);particles(pl,'totem',24);hologram(pl);sound(pl,'minecraft:entity.firework.blast',1);sound(pl,'minecraft:entity.villager.yes',1);}
                var note=frame-35;
                if(note===0||note===3||note===6||note===9||note===15)sound(pl,'minecraft:block.note.harp',0.7+Math.min(note,9)*0.08);
                if(note===9)sound(pl,'minecraft:block.note.bell',1.4);
                if(note%10===0){particles(pl,'heart',3);particles(pl,'note',4);particles(pl,'fireworksSpark',8);sound(pl,'minecraft:entity.firework.twinkle',1+note/120);}
            }
        }
        uc.sendToPlayer();
        if(frame<95)cx.scheduleScript(2,tick);else finished=true;
    }
    c.scheduleScript(2,tick);
}
```
