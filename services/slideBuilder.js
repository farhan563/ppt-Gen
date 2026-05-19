const {

  addHeroTitle,
  addSectionTitle,
  addBodyText,
  addCaption

} = require("./typographyEngine");

const {

  downloadImage,
  addDarkOverlay

} = require("./visualEngine");

const {

  setBackground

} = require("./layoutEngine");

async function buildSlide(pptx,slideData){

  const slide = pptx.addSlide();

  setBackground(slide);

  // HERO

  if(slideData.type === "hero"){

    const image =
      await downloadImage(slideData.title);

    if(image){

      slide.addImage({

        path:image,

        x:0,
        y:0,

        w:13.33,
        h:7.5

      });

    }

    addDarkOverlay(slide);

    addHeroTitle(
      slide,
      slideData.title
    );

    addCaption(

      slide,

      slideData.subtitle,

      0.8,

      6

    );

  }

  // SPLIT

  else if(slideData.type === "split"){

    const image =
      await downloadImage(slideData.title);

    if(image){

      slide.addImage({

        path:image,

        x:6.3,
        y:0,

        w:7,
        h:7.5

      });

    }

    addSectionTitle(
      slide,
      slideData.title
    );

    addBodyText(

      slide,

      slideData.content,

      0.8,

      2.2,

      4.8

    );

  }

  // METRICS

  else if(slideData.type === "metrics"){

    addSectionTitle(
      slide,
      "Performance Metrics"
    );

    const positions = [

      { x:1, y:2.5 },
      { x:4.3, y:2.5 },
      { x:7.6, y:2.5 }

    ];

    slideData.metrics.forEach((metric,index)=>{

      const pos = positions[index];

      slide.addText(" ",{

        x:pos.x,
        y:pos.y,

        w:2.8,
        h:2,

        fill:{
          color:"111827"
        },

        line:{
          color:"7C3AED",
          transparency:20
        }

      });

      slide.addText(metric.value,{

        x:pos.x + 0.2,
        y:pos.y + 0.4,

        w:2,
        h:0.5,

        fontFace:"Aptos",

        fontSize:30,

        bold:true,

        color:"FFFFFF"

      });

      slide.addText(metric.label,{

        x:pos.x + 0.2,
        y:pos.y + 1.2,

        w:2,
        h:0.5,

        fontFace:"Aptos",

        fontSize:16,

        color:"CBD5E1"

      });

    });

  }

  else{

    addSectionTitle(
      slide,
      slideData.title || "Slide"
    );

    addBodyText(

      slide,

      slideData.content ||

      "AI-powered editorial storytelling presentation.",

      1,

      2.2,

      8

    );

  }

}

module.exports = {

  buildSlide

};