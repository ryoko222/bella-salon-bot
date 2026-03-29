# Bella Salon LINE Bot

公式LINE自動応答ボット

## 環境変数（Vercelに設定）

| 変数名 | 説明 |
|---|---|
| `LINE_CHANNEL_ACCESS_TOKEN` | LINE Developersで発行したチャネルアクセストークン |
| `LINE_CHANNEL_SECRET` | LINE Developersの基本設定タブにあるチャネルシークレット |

## Webhook URL

デプロイ後、以下をLINE DevelopersのWebhook URLに設定：
```
https://あなたのvercelドメイン/api/webhook
```
