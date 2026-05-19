const axios = require("axios");

const fs = require("fs");

const path = require("path");

async function downloadImage(query){

  try{

    const cinematicQuery =

      `${query} cinematic futuristic editorial dramatic lighting`;

    const response = await axios.get(

      "https://api.pexels.com/v1/search",

      {

        params:{

          query: cinematicQuery,

          per_page:1,

          orientation:"landscape"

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

    const file = path.join(

      __dirname,

      "..",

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

function addDarkOverlay(slide){

  slide.addText(" ",{

    x:0,
    y:0,

    w:13.33,
    h:7.5,

    fill:{

      color:"000000",

      transparency:45

    },

    line:{

      color:"000000",

      transparency:100

    }

  });

}

module.exports = {

  downloadImage,
  addDarkOverlay

};