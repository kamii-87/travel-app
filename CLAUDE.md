# 旅行管理Webアプリ

友人と使う旅行管理アプリ。最小限の機能から少しずつ作る。

## 構成

- frontend/: React + Vite + TypeScript(npm)
- backend/: FastAPI + SQLAlchemy(uv、Python 3.13)
- DB: Neon(PostgreSQL)。公開先: Vercel
- 画面は /api/... を呼ぶ。開発中はViteがFastAPIへ転送する

## コマンド

backend/ で実行:

- 起動: `uv run fastapi dev`
- テスト: `uv run pytest`
- 部品の追加: `uv add 名前`(pipは使わない)

frontend/ で実行:

- 起動: `npm run dev`
- テスト: `npm test`、`npm run test:e2e`
- 確認: `npm run lint`、`npm run build`

## 進め方

- 実装の前に、変更するファイルと処理の流れを計画として示し、承認を待つ
- 一度に作る機能は1つ。頼まれていない機能や部品は足さない
- 実装後は、処理の流れと仕組みを日本語で解説する。開発者はJavaの経験があり、ReactとPythonは学習中。細かい文法の説明は不要
- 完了と言う前に関係するテストを実行し、結果を示す

## 画面

- iPhone(Safari)とAndroid(Chrome)の両方で使えるようにする

## 許可なくしないこと

- テストの削除、スキップ、条件をゆるめる変更
- ビジュアルリグレッションテストの正解画像の更新
- 本番DB(Neonのproductionブランチ)への接続や変更

## 絶対にしないこと

- .env や、パスワード・接続文字列などの秘密情報を、表示・コミットする 