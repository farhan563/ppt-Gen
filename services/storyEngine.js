async function buildPrompt(userPrompt){

return `

Return ONLY valid JSON.

Create a PREMIUM editorial cinematic presentation.

STYLE:
- Chronicle AI
- Apple keynote
- modern editorial storytelling
- informative and visually premium
- cinematic layouts
- meaningful business insights

IMPORTANT RULES:
- Each slide MUST contain meaningful content
- DO NOT leave slides empty
- Use concise but informative text
- Use modern presentation storytelling
- Make slides visually rich and informative

Create EXACTLY 18 slides.

JSON FORMAT:

{
  "title":"Presentation Title",

  "slides":[

    {
      "type":"hero",
      "title":"",
      "subtitle":""
    },

    {
      "type":"statement",
      "title":"",
      "content":""
    },

    {
      "type":"split",
      "title":"",
      "content":"",
      "image":""
    },

    {
      "type":"statement",
      "title":"",
      "content":""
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
        }
      ]
    },

    {
      "type":"split",
      "title":"",
      "content":"",
      "image":""
    },

    {
      "type":"timeline",
      "title":"",
      "steps":[
        "",
        "",
        ""
      ]
    },

    {
      "type":"architecture",
      "title":"",
      "components":[
        "",
        "",
        "",
        ""
      ]
    },

    {
      "type":"statement",
      "title":"",
      "content":""
    },

    {
      "type":"split",
      "title":"",
      "content":"",
      "image":""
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
        }
      ]
    },

    {
      "type":"statement",
      "title":"",
      "content":""
    },

    {
      "type":"split",
      "title":"",
      "content":"",
      "image":""
    },

    {
      "type":"timeline",
      "title":"",
      "steps":[
        "",
        "",
        ""
      ]
    },

    {
      "type":"architecture",
      "title":"",
      "components":[
        "",
        "",
        "",
        ""
      ]
    },

    {
      "type":"statement",
      "title":"",
      "content":""
    },

    {
      "type":"future",
      "title":"",
      "caption":""
    }

  ]
}

TOPIC:
${userPrompt}

`;

}

module.exports = {

  buildPrompt

};