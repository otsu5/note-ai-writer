import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.warn('Gemini API key not found. Please add VITE_GEMINI_API_KEY to your .env file.');
}

const genAI = new GoogleGenerativeAI(API_KEY || '');

export interface ArticleRequest {
  title: string;
  summary: string;
  length?: 'short' | 'medium' | 'long';
  tone?: 'professional' | 'casual' | 'academic';
}

export async function generateArticle(request: ArticleRequest): Promise<string> {
  if (!API_KEY) {
    throw new Error('Gemini API key is not configured. Please add your API key to the .env file.');
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });

  const lengthInstructions = {
    short: '800-1200文字程度の記事',
    medium: '1500-2500文字程度の記事',
    long: '3000-5000文字程度の記事'
  };

  const toneInstructions = {
    professional: 'プロフェッショナルで丁寧な文体',
    casual: '親しみやすくカジュアルな文体',
    academic: '学術的で正確な文体'
  };

  const prompt = `
以下の指示に従って、高品質な日本語記事を作成してください。

**タイトル:** ${request.title}
**概要:** ${request.summary}

**指示:**
- ${lengthInstructions[request.length || 'medium']}を作成してください
- ${toneInstructions[request.tone || 'professional']}で書いてください
- 記事は構造化し、適切な見出しを使用してください
- 具体例や詳細な説明を含めてください
- 読みやすく、価値のある内容にしてください
- マークダウン形式で出力してください

**記事の構造:**
1. 導入部分
2. 主要なポイントを複数のセクションに分けて説明
3. 具体例や実践的なアドバイス
4. まとめ・結論

記事のみを出力し、余分な説明は含めないでください。
`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    if (!text.trim()) {
      throw new Error('記事の生成に失敗しました。空の応答が返されました。');
    }
    
    return text;
  } catch (error) {
    console.error('Gemini API error:', error);
    
    if (error instanceof Error) {
      if (error.message.includes('API_KEY')) {
        throw new Error('APIキーが無効です。正しいGemini APIキーを設定してください。');
      } else if (error.message.includes('quota')) {
        throw new Error('API使用量の上限に達しました。しばらく時間をおいてから再試行してください。');
      } else {
        throw new Error(`記事生成エラー: ${error.message}`);
      }
    }
    
    throw new Error('記事の生成中に予期しないエラーが発生しました。');
  }
}