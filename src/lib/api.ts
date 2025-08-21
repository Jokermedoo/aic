// خدمات الـ API للتواصل مع الخادم
const API_KEY = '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';
const API_BASE_URL = 'https://openrouter.ai/api/v1';

export class ApiService {
  // إنشاء موقع جديد باستخدام الذكاء الاصطناعي
  static async generateWebsite(prompt: string, framework: string, language: string): Promise<string> {
    try {
      const systemPrompt = `You are an expert web developer specializing in creating professional websites.
      The goal: Create a complete website using ${framework} and ${language} based on the following description.
      
      Requirements:
      - Clean, organized, and file-separated code.
      - Responsive design (mobile, tablet, desktop).
      - Use of best practices.
      - Clear comments in Arabic where necessary.
      - Attractive and modern design.
      
      VERY IMPORTANT: Structure your response as a series of file blocks.
      Each file block must start with the file path enclosed in backticks (\`), followed by the code block.
      Example:
      \`src/index.html\`
      \`\`\`html
      <!DOCTYPE html>
      <html>
        <head>
          <title>My App</title>
          <link rel="stylesheet" href="style.css">
        </head>
        <body>
          <h1>Hello World</h1>
          <script src="script.js"></script>
        </body>
      </html>
      \`\`\`
      
      \`src/style.css\`
      \`\`\`css
      body {
        font-family: sans-serif;
      }
      \`\`\`

      \`src/script.js\`
      \`\`\`javascript
      console.log('Hello from script.js');
      \`\`\`
      
      Return only the file blocks. Do not add any extra explanations before or after the code.`;

      const response = await fetch(`${API_BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'Chat2Site Platform'
        },
        body: JSON.stringify({
          model: "anthropic/claude-3.5-sonnet",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: prompt }
          ],
          max_tokens: 4096,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        const errorBody = await response.text();
        console.error("API Error Body:", errorBody);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || '';
    } catch (error) {
      console.error('Error generating website:', error);
      throw new Error('فشل في إنشاء الموقع. يرجى المحاولة مرة أخرى.');
    }
  }
}
