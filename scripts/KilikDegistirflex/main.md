# KilikDegistirflex.js — main() (satır 1)

[← KilikDegistirflex.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c){
    var s=c.getSubject();
    var ui=mappet.createUI(c,"handler").background();
    mappet.set("__selectedPlayer__","");
    mappet.set("__skinUrl__","");
    var players=c.getServer().getAllPlayers();
    var names=[];
    for(var i=0;i<players.size();i++){names.push(players.get(i).getName());}
    var skinInput=ui.textbox("",2048).id("skinUrl");
    skinInput.x(10).y(40).wh(300,20);
    var applyBtn=ui.button("Skin Uygula").id("btn_apply");
    applyBtn.x(10).y(70).wh(140,20);
    var morphDisplay=ui.morph(mappet.createMorph('{Name:"blockbuster.fred_3d",ForcedSettings:0b}'),false).id("morphDisplay");
    morphDisplay.x(330).y(30).wh(110,170);
    var list=ui.stringList(names,-1).id("playerList");
    list.x(10).y(110).wh(300,150);
    var copyBtn=ui.button("Kiligi Kopyala").id("btn_copy");
    copyBtn.x(10).y(270).wh(180,20);
    var lbl=ui.label("Secili: Yok").id("lbl_selected");
    lbl.x(10).y(300).wh(300,20).color(0x5555FF);
    s.openUI(ui);
}
```
