require("dotenv").config();

const express = require("express");

const path = require("path");

const Groq = require("groq-sdk");

const PptxGenJS = require("pptxgenjs");

const {

  buildPrompt

} = require("./services/storyEngine");

const {

  buildSlide

} = require("./services/slideBuilder");


const app = express();

app.use(express.json());

app.use(

  express.static(

    path.join(__dirname,"public")

  )

);


// ======================================================
// GROQ
// ======================================================

const groq = new Groq({

  apiKey: process.env.GROQ_API_KEY

});


// ======================================================
// API
// ======================================================

app.post("/api/generate", async(req,res)=>{

  try{

    const { prompt } = req.body;

    if(!prompt){

      return res.status(400).json({

        error:"Prompt required"

      });

    }


    // ==================================================
    // BUILD AI PROMPT
    // ==================================================

    const aiPrompt =
      await buildPrompt(prompt);


    // ==================================================
    // GENERATE JSON
    // ==================================================

    const completion =
      await groq.chat.completions.create({

      model:"llama-3.3-70b-versatile",

      temperature:0.8,

      messages:[

        {

          role:"system",

          content:aiPrompt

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
      completion.choices[0]
      .message
      .content;

    const clean =
      raw
      .replace(/```json/g,"")
      .replace(/```/g,"")
      .trim();

    const data = JSON.parse(clean);

    console.log(data);


    // ==================================================
    // PPT
    // ==================================================

    const pptx = new PptxGenJS();

    pptx.layout = "LAYOUT_WIDE";

    pptx.author = "SlideAI Editorial Engine";

    pptx.company = "SlideAI";

    pptx.subject = prompt;

    pptx.title = data.title;


    // ==================================================
    // GLOBAL THEME
    // ==================================================

    pptx.theme = {

      headFontFace:"Aptos",

      bodyFontFace:"Aptos",

      lang:"en-US"

    };


    // ==================================================
    // BUILD ALL SLIDES
    // ==================================================

    for(const slideData of data.slides){

      await buildSlide(

        pptx,

        slideData

      );

    }


    // ==================================================
    // THANK YOU SLIDE
    // ==================================================

    const thank = pptx.addSlide();

    thank.background = {

      color:"050816"

    };

    thank.addText(

      "Thank You",

      {

        x:2,
        y:2.4,

        w:9,
        h:1,

        fontFace:"Aptos",

        fontSize:42,

        bold:true,

        align:"center",

        color:"FFFFFF"

      }

    );

    thank.addText(

      "Editorial AI Presentation Engine",

      {

        x:3,
        y:4.1,

        w:7,
        h:0.3,

        fontFace:"Aptos",

        fontSize:15,

        align:"center",

        color:"7C3AED"

      }

    );


    // ==================================================
    // EXPORT PPT
    // ==================================================

    const buffer =
      await pptx.write({

        outputType:"nodebuffer"

      });

    res.setHeader(

      "Content-Disposition",

      "attachment; filename=editorial-ai-presentation.pptx"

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