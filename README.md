# Studio Zbac

Studio Zbac公式サイト。GitHub Pagesの公開元は `main` の `/docs` です。

## ブログの更新

公開済みの記事は `docs/blog/posts.json` で管理します。GitHubでこのファイルを編集し、配列に次の形式で記事を追加して `main` にコミットします。日付の新しい順に一覧表示され、各記事は個別ページで読めます。`slug` には記事ごとに異なる英数字とハイフンの識別子を指定してください。公開後に変更すると、以前のURLで開けなくなります。

```json
[
  {
    "slug": "example-post",
    "date": "2026-12-11",
    "title": "記事タイトル",
    "body": "記事本文\n\n次の段落"
  }
]
```

## サイトのビルド

`npm ci` の後、`SITE_BASE=/Studio-Zbac/ npm run build` を実行してください。`dist/` を `docs/` に反映する際は、公開済みの記事を含む `docs/blog/posts.json` と `docs/.nojekyll` を保持してください。`public/blog/posts.json` はローカル開発用の空のデータです。
