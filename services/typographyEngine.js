function addHeroTitle(slide,text){

  slide.addText(text,{

    x:0.8,
    y:4.2,

    w:11,
    h:1.2,

    fontFace:"Aptos",

    fontSize:40,

    bold:true,

    color:"FFFFFF",

    margin:0

  });

}

function addSectionTitle(slide,text){

  slide.addText(text,{

    x:0.8,
    y:0.7,

    w:8,
    h:0.6,

    fontFace:"Aptos",

    fontSize:30,

    bold:true,

    color:"FFFFFF",

    margin:0

  });

}

function addBodyText(slide,text,x,y,w=5){

  slide.addText(text,{

    x,
    y,

    w,
    h:1.5,

    fontFace:"Aptos",

    fontSize:18,

    color:"D1D5DB",

    breakLine:true,

    margin:0

  });

}

function addCaption(slide,text,x,y){

  slide.addText(text,{

    x,
    y,

    w:4,
    h:0.3,

    fontFace:"Aptos",

    fontSize:13,

    color:"94A3B8",

    margin:0

  });

}

module.exports = {

  addHeroTitle,
  addSectionTitle,
  addBodyText,
  addCaption

};