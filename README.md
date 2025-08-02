### Services
- `ResumeService`: Provides pre-parsed resume data
- `EmailService`: SMTP email sender
- `OpenRouterService`: AI interactions via OpenRouter API

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tom-deocales-resume-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   # OpenRouter API Configuration
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   
   # SMTP Email Configuration
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password_here
   ```

## Configuration

### OpenRouter API
1. Sign up at [OpenRouter](https://openrouter.ai/)
2. Get your API key from the dashboard
3. Add it to your `.env` file

### SMTP Configuration
For Gmail:
1. Enable 2-factor authentication
2. Generate an App Password
3. Use your Gmail address and app password

## Usage

### Running the MCP Server
```bash
npm run mcp
```

### Running the Web Interface
```bash
npm run dev
```

Visit `http://localhost:3000` to access the web interface.