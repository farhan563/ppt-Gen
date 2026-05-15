require("dotenv").config();

const express = require("express");
const path = require("path");
const fs = require("fs");
const axios = require("axios");

const Groq = require("groq-sdk");
const PptxGenJS = require("pptxgenjs");

const app = express();

app.use(express.json());

app.use(
  express.static(
    path.join(__dirname, "public")
  )
);

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});


// ======================================================
// THEME ENGINE
// ======================================================

const themes = {

  dark: {
    bg: "050816",
    card: "111827",
    text: "FFFFFF",
    muted: "CBD5E1",
    accent: "7C3AED"
  },

  neon: {
    bg: "020617",
    card: "0F172A",
    text: "FFFFFF",
    muted: "94A3B8",
    accent: "06B6D4"
  },

  corporate: {
    bg: "0F172A",
    card: "1E293B",
    text: "FFFFFF",
    muted: "CBD5E1",
    accent: "10B981"
  }

};

function pickTheme(prompt){

  const text = prompt.toLowerCase();

  if(
    text.includes("finance") ||
    text.includes("business") ||
    text.includes("bank")
  ){
    return themes.corporate;
  }

  if(
    text.includes("ai") ||
    text.includes("future") ||
    text.includes("robot")
  ){
    return themes.neon;
  }

  return themes.dark;

}


// ======================================================
// IMAGE DOWNLOAD
// ======================================================

async function downloadImage(query){

  try{

    const enhancedQuery =
      `${query} futuristic cinematic technology`;

    const response = await axios.get(

      "https://api.pexels.com/v1/search",

      {

        params:{
          query: enhancedQuery,
          per_page:1
        },

        headers:{
          Authorization:
          process.env.PEXELS_API_KEY
        }

      }

    );

    const image =
      response.data.photos[0]?.src?.large2x;

    if(!image) return null;

    const img = await axios.get(image,{
      responseType:"arraybuffer"
    });

    const file =
      path.join(
        __dirname,
        "temp",
        `${Date.now()}.jpg`
      );

    fs.writeFileSync(file,img.data);

    return file;

  }catch(err){

    console.log(err.message);

    return null;

  }

}


// ======================================================
// GENERATE PRESENTATION
// ======================================================

app.post("/api/generate", async(req,res)=>{

  try{

    const { prompt } = req.body;

    const theme = pickTheme(prompt);


    // ==================================================
    // AI JSON
    // ==================================================

    const completion =
      await groq.chat.completions.create({

      model:"llama-3.3-70b-versatile",

      temperature:0.7,

      messages:[

        {
          role:"system",

          content:`

Return ONLY valid JSON.

Create premium cinematic presentation structure.

RULES:
- concise
- modern
- visual storytelling
- startup pitch deck quality
- premium layouts
- minimal text
- visually balanced

Format:

{
  "title":"",

  "slides":[

    {
      "type":"hero",
      "title":"",
      "subtitle":""
    },

    {
      "type":"agenda",
      "items":["","",""]
    },

    {
      "type":"problem",
      "title":"",
      "content":""
    },

    {
      "type":"solution",
      "title":"",
      "content":""
    },

    {
      "type":"visual",
      "title":"",
      "content":"",
      "image":""
    },

    {
      "type":"comparison",
      "title":"",
      "leftTitle":"",
      "leftPoints":["","",""],
      "rightTitle":"",
      "rightPoints":["","",""]
    },

    {
      "type":"timeline",
      "title":"",
      "steps":["","","",""]
    },

    {
      "type":"architecture",
      "title":"",
      "components":["","","",""]
    },

    {
      "type":"metrics",
      "metrics":[
        {
          "value":"",
          "label":""
        },
        {
          "value":"",
          "label":""
        },
        {
          "value":"",
          "label":""
        },
        {
          "value":"",
          "label":""
        }
      ]
    },

    {
      "type":"future",
      "title":"",
      "content":""
    }

  ]
}

`
        },

        {
          role:"user",
          content:prompt
        }

      ]

    });


    // ==================================================
    // CLEAN JSON
    // ==================================================

    const raw =
      completion.choices[0].message.content;

    const clean =
      raw
      .replace(/```json/g,"")
      .replace(/```/g,"")
      .trim();

    const data = JSON.parse(clean);


    // ==================================================
    // PPT
    // ==================================================

    const pptx = new PptxGenJS();

    pptx.layout = "LAYOUT_WIDE";

    pptx.author = "SlideAI Ultimate";

    pptx.company = "SlideAI";

    pptx.subject = prompt;

    pptx.title = data.title;


    // ==================================================
    // SLIDE LOOP
    // ==================================================

    for(const slideData of data.slides){

      // ==================================================
      // HERO
      // ==================================================

      if(slideData.type === "hero"){

        const slide = pptx.addSlide();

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

        slide.addText(" ",{

          x:0,
          y:0,

          w:13.33,
          h:7.5,

          fill:{
            color:"000000",
            transparency:48
          }

        });

        slide.addText("AI GENERATED",{

          x:0.8,
          y:0.8,

          w:4,
          h:0.3,

          fontFace:"Inter",

          fontSize:12,
          bold:true,

          color:theme.accent

        });

        slide.addText(slideData.title,{

          x:0.8,
          y:4.6,

          w:11,
          h:1,

          fontFace:"Inter",

          fontSize:32,
          bold:true,

          color:"FFFFFF"

        });

        slide.addText(slideData.subtitle,{

          x:0.8,
          y:5.8,

          w:8,
          h:0.5,

          fontFace:"Inter",

          fontSize:18,

          color:"FFFFFF"

        });

      }


      // ==================================================
      // AGENDA
      // ==================================================

      else if(slideData.type === "agenda"){

        const slide = pptx.addSlide();

        slide.background = {
          color:theme.bg
        };

        slide.addText("Agenda",{

          x:0.8,
          y:0.7,

          w:5,
          h:0.5,

          fontFace:"Inter",

          fontSize:30,
          bold:true,

          color:theme.text

        });

        let y = 1.8;

        slideData.items.forEach((item,index)=>{

          slide.addText(

            `${index+1}. ${item}`,

            {

              x:1,
              y,

              w:10,
              h:0.5,

              fontFace:"Inter",

              fontSize:22,

              color:theme.muted

            }

          );

          y += 1;

        });

      }


      // ==================================================
      // PROBLEM
      // ==================================================

      else if(slideData.type === "problem"){

        const slide = pptx.addSlide();

        const image =
          await downloadImage(slideData.title);

        if(image){

          slide.addImage({

            path:image,

            x:7,
            y:0,

            w:6.33,
            h:7.5

          });

        }

        slide.background = {
          color:theme.bg
        };

        slide.addText(slideData.title,{

          x:0.8,
          y:1.2,

          w:5.5,
          h:0.5,

          fontFace:"Inter",

          fontSize:30,
          bold:true,

          color:theme.text

        });

        slide.addText(slideData.content,{

          x:0.8,
          y:2.7,

          w:5.5,
          h:2,

          fontFace:"Inter",

          fontSize:22,

          color:theme.muted

        });

      }


      // ==================================================
      // SOLUTION
      // ==================================================

      else if(slideData.type === "solution"){

        const slide = pptx.addSlide();

        const image =
          await downloadImage(slideData.title);

        if(image){

          slide.addImage({

            path:image,

            x:0,
            y:0,

            w:6.5,
            h:7.5

          });

        }

        slide.background = {
          color:theme.card
        };

        slide.addText(slideData.title,{

          x:7,
          y:1.1,

          w:5,
          h:0.5,

          fontFace:"Inter",

          fontSize:30,
          bold:true,

          color:theme.text

        });

        slide.addText(slideData.content,{

          x:7,
          y:2.7,

          w:5,
          h:2,

          fontFace:"Inter",

          fontSize:22,

          color:theme.muted

        });

      }


      // ==================================================
      // VISUAL
      // ==================================================

      else if(slideData.type === "visual"){

        const slide = pptx.addSlide();

        slide.background = {
          color:theme.bg
        };

        const image =
          await downloadImage(
            slideData.image || slideData.title
          );

        if(image){

          slide.addImage({

            path:image,

            x:0,
            y:0,

            w:6.6,
            h:7.5

          });

        }

        slide.addText(slideData.title,{

          x:7,
          y:1.1,

          w:5.3,
          h:1,

          fontFace:"Inter",

          fontSize:30,
          bold:true,

          color:theme.text

        });

        slide.addText(slideData.content,{

          x:7,
          y:2.5,

          w:5,
          h:2,

          fontFace:"Inter",

          fontSize:20,

          color:theme.muted

        });

        slide.addText(

          `"AI-powered innovation is reshaping intelligent ecosystems."`,

          {

            x:7,
            y:4.9,

            w:4.8,
            h:1,

            fontFace:"Inter",

            fontSize:16,

            italic:true,

            color:theme.accent

          }

        );

        slide.addText("94% Efficiency Gain",{

          x:7,
          y:6.1,

          w:3,
          h:0.4,

          fontFace:"Inter",

          fontSize:18,
          bold:true,

          color:theme.accent

        });

      }


      // ==================================================
      // COMPARISON
      // ==================================================

      else if(slideData.type === "comparison"){

        const slide = pptx.addSlide();

        slide.background = {
          color:theme.bg
        };

        slide.addText(slideData.title,{

          x:0.8,
          y:0.7,

          w:8,
          h:0.5,

          fontFace:"Inter",

          fontSize:30,
          bold:true,

          color:theme.text

        });

        // LEFT PANEL

        slide.addText(slideData.leftTitle,{

          x:1,
          y:1.8,

          w:4,
          h:0.5,

          fontFace:"Inter",

          fontSize:24,
          bold:true,

          color:"F43F5E"

        });

        let leftY = 2.7;

        slideData.leftPoints.forEach(point=>{

          slide.addText(

            `• ${point}`,

            {

              x:1,
              y:leftY,

              w:4,
              h:0.5,

              fontFace:"Inter",

              fontSize:18,

              color:theme.muted

            }

          );

          leftY += 0.8;

        });

        // RIGHT PANEL

        slide.addText(slideData.rightTitle,{

          x:7,
          y:1.8,

          w:4,
          h:0.5,

          fontFace:"Inter",

          fontSize:24,
          bold:true,

          color:"10B981"

        });

        let rightY = 2.7;

        slideData.rightPoints.forEach(point=>{

          slide.addText(

            `• ${point}`,

            {

              x:7,
              y:rightY,

              w:4,
              h:0.5,

              fontFace:"Inter",

              fontSize:18,

              color:theme.muted

            }

          );

          rightY += 0.8;

        });

      }


      // ==================================================
      // TIMELINE (UPGRADED)
      // ==================================================

      else if(slideData.type === "timeline"){

        const slide = pptx.addSlide();

        slide.background = {
          color:theme.bg
        };

        slide.addText(slideData.title,{

          x:0.8,
          y:0.6,

          w:8,
          h:0.5,

          fontFace:"Inter",

          fontSize:30,
          bold:true,

          color:theme.text

        });

        const positions = [

          { x:0.8, y:2.2 },
          { x:3.8, y:2.2 },
          { x:6.8, y:2.2 },
          { x:9.8, y:2.2 }

        ];

        slideData.steps.forEach((step,index)=>{

          const pos = positions[index];

          slide.addText(" ",{

            x:pos.x,
            y:pos.y,

            w:2.3,
            h:1.8,

            fill:{
              color:theme.card
            },

            line:{
              color:theme.accent,
              transparency:30
            }

          });

          slide.addText(

            `0${index+1}`,

            {

              x:pos.x + 0.2,
              y:pos.y + 0.2,

              w:1,
              h:0.3,

              fontFace:"Inter",

              fontSize:16,
              bold:true,

              color:theme.accent

            }

          );

          slide.addText(step,{

            x:pos.x + 0.2,
            y:pos.y + 0.7,

            w:1.8,
            h:0.8,

            fontFace:"Inter",

            fontSize:16,

            color:theme.text

          });

        });

      }


      // ==================================================
      // ARCHITECTURE (UPGRADED)
      // ==================================================

      else if(slideData.type === "architecture"){

        const slide = pptx.addSlide();

        slide.background = {
          color:theme.card
        };

        slide.addText(slideData.title,{

          x:0.8,
          y:0.6,

          w:8,
          h:0.5,

          fontFace:"Inter",

          fontSize:30,
          bold:true,

          color:theme.text

        });

        const positions = [

          { x:0.8, y:2.6 },
          { x:3.8, y:2.6 },
          { x:6.8, y:2.6 },
          { x:9.8, y:2.6 }

        ];

        slideData.components.forEach((comp,index)=>{

          const pos = positions[index];

          slide.addText(" ",{

            x:pos.x,
            y:pos.y,

            w:2.2,
            h:1.6,

            fill:{
              color:"111827"
            },

            line:{
              color:theme.accent,
              transparency:20
            }

          });

          slide.addText(comp,{

            x:pos.x + 0.15,
            y:pos.y + 0.5,

            w:1.8,
            h:0.5,

            fontFace:"Inter",

            fontSize:15,
            bold:true,

            align:"center",

            color:theme.text

          });

        });

      }


      // ==================================================
      // KPI DASHBOARD
      // ==================================================

      else if(slideData.type === "metrics"){

        const slide = pptx.addSlide();

        slide.background = {
          color:theme.bg
        };

        slide.addText("Performance Dashboard",{

          x:0.8,
          y:0.6,

          w:6,
          h:0.5,

          fontFace:"Inter",

          fontSize:30,
          bold:true,

          color:theme.text

        });

        slide.addText(

          "AI-powered operational insights and business impact metrics",

          {

            x:0.8,
            y:1.2,

            w:7,
            h:0.4,

            fontFace:"Inter",

            fontSize:16,

            color:theme.muted

          }

        );

        const colors = [

          "7C3AED",
          "06B6D4",
          "F43F5E",
          "10B981"

        ];

        const positions = [

          { x:0.8, y:2.1 },
          { x:4.1, y:2.1 },
          { x:7.4, y:2.1 },
          { x:10.7, y:2.1 }

        ];

        slideData.metrics.forEach((metric,index)=>{

          const pos =
            positions[index % positions.length];

          const color =
            colors[index % colors.length];

          slide.addText(" ",{

            x:pos.x,
            y:pos.y,

            w:2.8,
            h:2.2,

            fill:{
              color:"111827"
            },

            line:{
              color:color,
              transparency:40
            }

          });

          slide.addText(metric.value,{

            x:pos.x + 0.25,
            y:pos.y + 0.45,

            w:2,
            h:0.5,

            fontFace:"Inter",

            fontSize:30,
            bold:true,

            color:color

          });

          slide.addText(metric.label,{

            x:pos.x + 0.25,
            y:pos.y + 1.2,

            w:2.2,
            h:0.5,

            fontFace:"Inter",

            fontSize:16,

            color:"FFFFFF"

          });

          slide.addText("AI Optimized",{

            x:pos.x + 0.25,
            y:pos.y + 1.7,

            w:2,
            h:0.3,

            fontFace:"Inter",

            fontSize:11,

            color:"94A3B8"

          });

        });

      }


      // ==================================================
      // FUTURE
      // ==================================================

      else if(slideData.type === "future"){

        const slide = pptx.addSlide();

        const image =
          await downloadImage(
            "future ai technology"
          );

        if(image){

          slide.addImage({

            path:image,

            x:0,
            y:0,

            w:13.33,
            h:7.5

          });

        }

        slide.addText(" ",{

          x:0,
          y:0,

          w:13.33,
          h:7.5,

          fill:{
            color:"000000",
            transparency:55
          }

        });

        slide.addText(slideData.title,{

          x:0.8,
          y:1,

          w:8,
          h:0.5,

          fontFace:"Inter",

          fontSize:32,
          bold:true,

          color:"FFFFFF"

        });

        slide.addText(slideData.content,{

          x:0.8,
          y:2.5,

          w:10,
          h:2,

          fontFace:"Inter",

          fontSize:24,

          color:"FFFFFF"

        });

      }

    }


    // ==================================================
    // THANK YOU
    // ==================================================

    const thank = pptx.addSlide();

    thank.background = {
      color:theme.bg
    };

    thank.addText("Thank You",{

      x:2,
      y:2.5,

      w:9,
      h:1,

      fontFace:"Inter",

      fontSize:42,
      bold:true,

      align:"center",

      color:theme.text

    });

    thank.addText("Questions & Discussion",{

      x:2,
      y:4,

      w:9,
      h:0.5,

      fontFace:"Inter",

      fontSize:20,

      align:"center",

      color:theme.accent

    });


    // ==================================================
    // EXPORT
    // ==================================================

    const buffer =
      await pptx.write({
        outputType:"nodebuffer"
      });

    res.setHeader(

      "Content-Disposition",

      "attachment; filename=presentation.pptx"

    );

    res.send(buffer);

  }catch(err){

    console.log(err);

    res.status(500).json({
      error:err.message
    });

  }

});


// ======================================================
// SERVER
// ======================================================

app.listen(3000,()=>{

  console.log(
    "Running on http://localhost:3000"
  );

});