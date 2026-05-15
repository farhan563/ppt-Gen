# SlideAI Premium - AI-Powered Presentation Generator

An intelligent presentation generation tool that leverages the Groq API to create professional PowerPoint presentations with AI-driven content, layouts, and visual designs.

## Features

- **AI-Powered Content Generation**: Uses Groq API for intelligent slide content creation
- **Theme Engine**: Multiple professional themes (dark, neon, corporate, etc.)
- **Layout Engine**: Automatic slide layout optimization
- **Visual Engine**: Advanced visual and design processing
- **Slide Builder**: Comprehensive slide creation and customization
- **Image Service**: Integrated image handling and processing
- **Express Server**: RESTful API for presentation generation

## Technology Stack

- **Backend**: Node.js with Express.js
- **AI/LLM**: Groq SDK
- **Presentation Generation**: PptxGenJS
- **HTTP Client**: Axios
- **CORS**: Cross-origin resource sharing support
- **Environment Management**: dotenv

## Project Structure

```
ppt-gen/
├── public/                    # Frontend files
│   ├── index.html            # Main HTML file
│   ├── script.js             # Frontend JavaScript
│   ├── style.css             # Styling
│   └── assets/               # Static assets
├── services/                 # Backend services
│   ├── imageService.js       # Image processing
│   ├── layoutEngine.js       # Layout logic
│   ├── slideBuilder.js       # Slide creation
│   ├── themeEngine.js        # Theme management
│   └── visualEngine.js       # Visual processing
├── temp/                     # Temporary files
├── server.js                 # Express server
├── package.json              # Dependencies
└── .env                      # Environment variables (not tracked)
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/farhan563/ppt-Gen.git
cd ppt-Gen
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
GROQ_API_KEY=your_groq_api_key_here
```

4. Get your Groq API key from [Groq Console](https://console.groq.com)

## Usage

Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000` (or your configured port)

### API Endpoints

Access the web interface at `http://localhost:3000` to generate presentations.

## Dependencies

- **axios** (^1.16.1) - HTTP requests
- **cors** (^2.8.6) - Cross-origin resource sharing
- **dotenv** (^16.6.1) - Environment variable management
- **express** (^4.22.2) - Web framework
- **groq-sdk** (^0.5.0) - Groq API integration
- **pptxgenjs** (^3.12.0) - PowerPoint generation

## Services

### Theme Engine (`services/themeEngine.js`)
Manages presentation themes including colors, fonts, and styling options.

### Layout Engine (`services/layoutEngine.js`)
Handles slide layout optimization and structure.

### Slide Builder (`services/slideBuilder.js`)
Core service for creating and assembling slides.

### Image Service (`services/imageService.js`)
Manages image processing and integration.

### Visual Engine (`services/visualEngine.js`)
Advanced visual effects and design processing.

## Environment Variables

Create a `.env` file with:
```env
GROQ_API_KEY=your_groq_api_key
```

**Note**: Never commit the `.env` file. It's added to `.gitignore` to protect sensitive information.

## Security

- API keys and sensitive data are kept in `.env` (git-ignored)
- CORS is configured to prevent unauthorized cross-origin requests
- Input validation recommended for production use

## Getting Started

1. Ensure Node.js is installed
2. Follow the Installation steps
3. Start the server with `npm start`
4. Open your browser and navigate to the server address

## Contributing

Feel free to contribute to this project by submitting pull requests or reporting issues.

## License

ISC

## Author

[Your Name/Organization]

---

**Version**: 2.0.0
