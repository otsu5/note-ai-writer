# note-ai-writer - Claude Code Context

## プロジェクト概要

**note-ai-writer** - 開発プロジェクト

## 開発ガイドライン

### Test-Driven Development (TDD)

**このプロジェクトはTDD原則に従います。**

#### 鉄の掟
**「失敗するテストなしに本番コードを書かない」**

#### Red-Green-Refactorサイクル
1. **RED** - 失敗するテストを書く
2. **GREEN** - 最小限のコードでテストを通す
3. **REFACTOR** - テストをグリーンに保ちながらリファクタリング

#### 必須事項
- すべての新機能・バグ修正はテストファースト
- テストの失敗を必ず観察してから実装
- 80%以上のカバレッジを維持
- コード生成時もTDD原則を適用

詳細: `.claude/skills/test-driven-development/SKILL.md`

## プロジェクト構造

```
note-ai-writer/
├── .claude/               # Claude Code設定
│   └── skills/           # 開発スキル定義
│       └── test-driven-development/  # TDDスキル
│           └── SKILL.md  # TDD原則・ガイドライン
└── CLAUDE.md             # このファイル
```

---

*このファイルは Claude Code が自動的に参照します。プロジェクトの変更に応じて更新してください。*
