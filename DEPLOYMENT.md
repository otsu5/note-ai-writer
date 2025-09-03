# 🚀 Google Cloud Run デプロイガイド

## 📋 前提条件

1. **Google Cloud アカウント**
2. **Google Cloud CLI インストール済み**
3. **Docker Desktop インストール済み**
4. **GitHubリポジトリ作成済み**

## 🛠 セットアップ手順

### 1. Google Cloud プロジェクトの設定

```bash
# Google Cloud にログイン
gcloud auth login

# プロジェクト作成（PROJECT_IDは一意にする必要があります）
gcloud projects create note-ai-writer-xxxx --name="Note AI Writer"

# プロジェクトを設定
gcloud config set project note-ai-writer-xxxx

# 必要なAPIを有効化
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

### 2. 手動デプロイ（クイックスタート）

```bash
# プロジェクトディレクトリに移動
cd frontend-clean

# Docker イメージをビルド
docker build -t gcr.io/[PROJECT_ID]/note-ai-writer .

# Container Registry にプッシュ
docker push gcr.io/[PROJECT_ID]/note-ai-writer

# Cloud Run にデプロイ
gcloud run deploy note-ai-writer \\
    --image gcr.io/[PROJECT_ID]/note-ai-writer \\
    --platform managed \\
    --region asia-northeast1 \\
    --allow-unauthenticated \\
    --memory 512Mi \\
    --cpu 1 \\
    --max-instances 100 \\
    --set-env-vars VITE_GEMINI_API_KEY="AIzaSyD7Zxxlccx-0oOe6oeON-6dvytYGSGEE_c"
```

### 3. 自動デプロイ（推奨）

#### Cloud Build トリガーの設定

1. **Google Cloud Console** → **Cloud Build** → **トリガー**
2. **トリガーを作成**を選択
3. 設定:
   - **名前**: `note-ai-writer-deploy`
   - **イベント**: Push to a branch
   - **ソース**: GitHub リポジトリを連携
   - **ブランチ**: `^main$`
   - **構成**: Cloud Build 構成ファイル（yaml または json）
   - **Cloud Build 構成ファイルの場所**: `cloudbuild.yaml`

4. **代替変数**に以下を追加:
   - `_GEMINI_API_KEY`: `AIzaSyD7Zxxlccx-0oOe6oeON-6dvytYGSGEE_c`

5. **作成**をクリック

## 🔧 設定詳細

### 環境変数
- `VITE_GEMINI_API_KEY`: Gemini API キー

### リソース設定
- **メモリ**: 512Mi
- **CPU**: 1
- **最大インスタンス**: 100
- **リージョン**: asia-northeast1（東京）

### ポート設定
- **コンテナポート**: 8080（Cloud Run標準）

## 🌐 カスタムドメイン設定

### 独自ドメインを使用する場合

```bash
# カスタムドメインをマッピング
gcloud run domain-mappings create \\
    --service note-ai-writer \\
    --domain your-domain.com \\
    --region asia-northeast1
```

## 📊 監視とログ

### ログの確認
```bash
# Cloud Run サービスのログを表示
gcloud logging read "resource.type=cloud_run_revision AND resource.labels.service_name=note-ai-writer" --limit 50
```

### メトリクス確認
- **Google Cloud Console** → **Cloud Run** → **note-ai-writer** → **メトリクス**

## 🔒 セキュリティ

### API キーの管理
1. **Secret Manager** を使用することを推奨:
```bash
# Secret を作成
gcloud secrets create gemini-api-key --data-file=-
# APIキーを入力してEnterとCtrl+Dで終了

# Cloud Run サービスで Secret を使用
gcloud run services update note-ai-writer \\
    --update-secrets VITE_GEMINI_API_KEY=gemini-api-key:latest \\
    --region asia-northeast1
```

## 🚨 トラブルシューティング

### よくある問題

1. **ビルドエラー**:
   - `package.json` の依存関係を確認
   - Node.js バージョンを確認

2. **デプロイエラー**:
   - Cloud Build のログを確認
   - IAM 権限を確認

3. **Runtime エラー**:
   - 環境変数の設定を確認
   - nginx の設定を確認

### ログの確認方法
```bash
# Cloud Build ログ
gcloud builds log [BUILD_ID]

# Cloud Run ログ
gcloud run logs read note-ai-writer --region asia-northeast1
```

## 💰 コスト最適化

- **リクエスト数に応じた課金**
- **アイドル時は0円**
- **最大インスタンス数を調整**して費用を制御

---

🤖 Note AI Writer が Cloud Run で正常に動作することを確認してください！