import { useState } from 'react'
import './App.css'
import { generateArticle, type ArticleRequest } from './services/gemini'

function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')
  const [activeTab, setActiveTab] = useState('write')
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [articleLength, setArticleLength] = useState<'short' | 'medium' | 'long'>('medium')
  const [articleTone, setArticleTone] = useState<'professional' | 'casual' | 'academic'>('professional')

  const wordCount = note.split(/\s+/).filter(w => w).length
  const readingTime = Math.ceil(wordCount / 200)

  const handleGenerateArticle = async () => {
    if (!title.trim() || !summary.trim()) {
      setError('タイトルと概要を入力してください。')
      return
    }

    setIsGenerating(true)
    setError(null)
    
    try {
      const request: ArticleRequest = {
        title: title.trim(),
        summary: summary.trim(),
        length: articleLength,
        tone: articleTone
      }
      
      const generatedArticle = await generateArticle(request)
      setNote(generatedArticle)
    } catch (err) {
      setError(err instanceof Error ? err.message : '記事の生成に失敗しました。')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📝 Note AI Writer</h1>
        <p>AIを活用したノート作成アプリケーション</p>
      </header>

      <nav className="tabs">
        <button 
          className={`tab ${activeTab === 'write' ? 'active' : ''}`}
          onClick={() => setActiveTab('write')}
        >
          ✏️ 執筆
        </button>
        <button 
          className={`tab ${activeTab === 'analyze' ? 'active' : ''}`}
          onClick={() => setActiveTab('analyze')}
        >
          📊 分析
        </button>
        <button 
          className={`tab ${activeTab === 'export' ? 'active' : ''}`}
          onClick={() => setActiveTab('export')}
        >
          💾 エクスポート
        </button>
      </nav>

      <main className="content">
        {activeTab === 'write' && (
          <div className="tab-content">
            <div className="card">
              <h2>AI記事作成</h2>
              
              {error && (
                <div className="error-message">
                  ❌ {error}
                </div>
              )}
              
              <div className="ai-inputs">
                <input
                  type="text"
                  placeholder="記事のタイトルを入力してください..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="title-input"
                  disabled={isGenerating}
                />
                
                <textarea
                  placeholder="記事の概要や要点を入力してください...

例：
• AIの基本概念と活用方法について
• ビジネスでの実践例を含める
• 初心者向けに分かりやすく説明"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  rows={4}
                  className="summary-textarea"
                  disabled={isGenerating}
                />
                
                <div className="generation-options">
                  <div className="option-group">
                    <label>記事の長さ:</label>
                    <select 
                      value={articleLength} 
                      onChange={(e) => setArticleLength(e.target.value as 'short' | 'medium' | 'long')}
                      disabled={isGenerating}
                    >
                      <option value="short">短文 (800-1200文字)</option>
                      <option value="medium">中文 (1500-2500文字)</option>
                      <option value="long">長文 (3000-5000文字)</option>
                    </select>
                  </div>
                  
                  <div className="option-group">
                    <label>文体:</label>
                    <select 
                      value={articleTone} 
                      onChange={(e) => setArticleTone(e.target.value as 'professional' | 'casual' | 'academic')}
                      disabled={isGenerating}
                    >
                      <option value="professional">プロフェッショナル</option>
                      <option value="casual">カジュアル</option>
                      <option value="academic">学術的</option>
                    </select>
                  </div>
                </div>
                
                <button 
                  className="generate-button"
                  onClick={handleGenerateArticle}
                  disabled={isGenerating || !title.trim() || !summary.trim()}
                >
                  {isGenerating ? (
                    <span className="loading">
                      🤖 AI記事生成中... <span className="spinner"></span>
                    </span>
                  ) : (
                    '🚀 AI記事を生成'
                  )}
                </button>
              </div>
            </div>
            
            <div className="card">
              <h2>生成された記事</h2>
              <textarea
                placeholder={isGenerating ? "AIが記事を生成中です..." : "生成された記事がここに表示されます..."}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={20}
                className="content-textarea"
                disabled={isGenerating}
              />
              
              {note && (
                <div className="stats">
                  <span className="stat">📄 文字数: {note.length}</span>
                  <span className="stat">📝 単語数: {wordCount}</span>
                  <span className="stat">📖 読了時間: {readingTime}分</span>
                  {title && <span className="stat active">✏️ タイトル設定済み</span>}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'analyze' && (
          <div className="tab-content">
            <div className="analyze-grid">
              <div className="card">
                <h3>読みやすさ分析</h3>
                <div className="progress-item">
                  <div className="progress-header">
                    <span>全体的な読みやすさ</span>
                    <span className="score good">良好 (78%)</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '78%'}}></div>
                  </div>
                </div>
                
                <div className="progress-item">
                  <div className="progress-header">
                    <span>構造の明確さ</span>
                    <span className="score warning">改善可能 (65%)</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '65%'}}></div>
                  </div>
                </div>
                
                <div className="progress-item">
                  <div className="progress-header">
                    <span>語彙の豊富さ</span>
                    <span className="score excellent">優秀 (85%)</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '85%'}}></div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3>キーワード分析</h3>
                <div className="keywords">
                  <h4>主要キーワード</h4>
                  <div className="tags">
                    <span className="tag">AI</span>
                    <span className="tag">ノート</span>
                    <span className="tag">執筆</span>
                    <span className="tag">分析</span>
                    <span className="tag">機能</span>
                  </div>
                  
                  <h4>関連トピック</h4>
                  <div className="tags">
                    <span className="tag outline">テキスト処理</span>
                    <span className="tag outline">文書作成</span>
                    <span className="tag outline">生産性向上</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3>AI改善提案</h3>
              <div className="suggestions">
                <div className="suggestion blue">
                  <strong>構造化の提案:</strong> 見出しやリスト構造を追加することで、読みやすさが向上します。
                </div>
                <div className="suggestion green">
                  <strong>内容の充実:</strong> 具体例やデータを追加することで、説得力が増します。
                </div>
                <div className="suggestion purple">
                  <strong>表現の改善:</strong> より簡潔で明確な表現に置き換えることができる箇所があります。
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'export' && (
          <div className="tab-content">
            <div className="card">
              <h2>エクスポートオプション</h2>
              <p>作成したノートを様々な形式でエクスポートできます。用途に応じて最適な形式を選択してください。</p>
              
              <div className="export-options">
                <button className="export-option">
                  <div className="option-header">
                    <span className="icon">📄</span>
                    <span className="name">Markdown</span>
                  </div>
                  <span className="description">.md形式 - GitHub、技術文書に最適</span>
                </button>

                <button className="export-option">
                  <div className="option-header">
                    <span className="icon">📋</span>
                    <span className="name">PDF</span>
                  </div>
                  <span className="description">印刷用、プレゼンテーション用</span>
                </button>

                <button className="export-option">
                  <div className="option-header">
                    <span className="icon">📄</span>
                    <span className="name">Word</span>
                  </div>
                  <span className="description">.docx形式 - Microsoft Office互換</span>
                </button>

                <button className="export-option">
                  <div className="option-header">
                    <span className="icon">🌐</span>
                    <span className="name">HTML</span>
                  </div>
                  <span className="description">Web形式 - ブログ、Webサイト用</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App