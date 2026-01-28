# クイックスタートガイド

## 開発環境のセットアップ

### 1. Docker Composeでインフラ起動

```bash
# プロジェクトルートへ移動
cd freedeskspace

# Docker Compose起動（PostgreSQL + Redis）
docker-compose up -d

# ステータス確認
docker-compose ps
```

期待される出力:
```
NAME                          STATUS
freedeskspace-postgres-1    Up (healthy)
freedeskspace-redis-1       Up (healthy)
```

### 2. 依存関係のインストール

**バックエンド**:
```bash
cd backend
npm install
```

**フロントエンド**:
```bash
cd frontend
npm install
```

### 3. シードデータの投入

```bash
cd backend
npx ts-node src/seeds/run-seed.ts
```

期待される出力:
```
🌱 Starting database seed...
✅ Database connection established
✅ Roles created
✅ Admin user created
✅ Category tenants created
✅ Area portal created
✅ Categories created
✅ Category templates seeded successfully
🎉 All seeds completed successfully
✅ Database connection closed
```

### 4. アプリケーション起動

**ターミミナル1: バックエンド**
```bash
cd backend
npm run start:dev
```

**ターミナル2: フロントエンド**
```bash
cd frontend
npm run dev
```

---

## アクセス先

- **フロントエンド**: http://localhost:3001
- **バックエンドAPI**: http://localhost:3000
- **APIドキュメント**: http://localhost:3000/api/docs
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379

---

## テストアカウント

### 管理者アカウント
- **Email**: admin@freedeskspace.com
- **Password**: admin123

### テスト用ユーザー作成（登録フローから）
1. http://localhost:3001/auth/register にアクセス
2. 新規ユーザー登録

---

## テストシナリオ

### 1. 認証フロー

#### ユーザー登録
```bash
# APIで確認
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test1234!",
    "firstName": "Test",
    "lastName": "User"
  }'
```

#### ログイン
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@freedeskspace.com",
    "password": "admin123"
  }'
```

### 2. マルチテナントフロー

#### サブドメインアクセス
- http://desk.localhost:3001 → 席予約ポータル
- http://parking.localhost:3001 → 駐車場ポータル
- http://shibuya.localhost:3001 → 渋谷エリアポータル

#### パスベースアクセス
- http://localhost:3001/desk → 席予約ポータル
- http://localhost:3001/parking → 駐車場ポータル

### 3. カテゴリテンプレート確認

#### 全テンプレート取得
```bash
curl http://localhost:3000/api/v1/category-templates
```

#### 帝テンプレート取得
```bash
curl http://localhost:3000/api/v1/category-templates/category/desk-category-id
```

#### テンプレートスキーマ取得
```bash
curl http://localhost:3000/api/v1/category-templates/desk-template-id/schema
```

---

## トラブルシューティング

### PostgreSQLが起動しない
```bash
# ログ確認
docker-compose logs postgres

# 再起動
docker-compose restart postgres
```

### Redisが起動しない
```bash
# ログ確認
docker-compose logs redis

# 再起動
docker-compose restart redis
```

### ポートが使えない
```bash
# node_modulesを削除して再インストール
rm -rf node_modules package-lock.json
npm install
```

### ポートが見つからない
```bash
# npxを使って実行
npx ts-node src/seeds/run-seed.ts
```

### TypeScriptエラー
```bash
# 型チェック
npx tsc --noEmit
```

---

## 次のステップ

1. **環境セットアップ**: 上記手順で環境を構築
2. **動作確認**: ブラウザで各ページにアクセス
3. **機能テスト**: 上記テストシナリオを実行
4. **Phase 3**: アセット登録・管理機能の実装

---

## 開発のヒント

### ホットリロード
- バックエンド: `npm run start:dev` で自動リロード
- フロントエンド: `npm run dev` で自動リロード

### ログ確認
- バックエンド: ターミミナルに出力
- フロントエンド: ブラウザコンソール

### データベース確認
```bash
# PostgreSQLに接続
docker exec -it freedeskspace-postgres-1 psql -U postgres -d freedeskspace

# テーブル一覧
\dt

# usersテーブル確認
SELECT * FROM users;
```

---

*最終更新: 2025-01-22*
