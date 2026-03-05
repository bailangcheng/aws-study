/**
 * 速記カード（Quick Reference）データアクセス層
 * 将来 CMS/DB に移行する場合はここだけ変更。
 */

export interface ScenarioRow {
  scenario: string;
  service: string;
}

export interface ComparisonRow {
  question: string;
  answer: string;
}

export interface DrRow {
  strategy: string;
  rto: string;
  cost: string;
  description: string;
}

export interface S3Row {
  className: string;
  access: string;
  minStorage: string;
  retrieval: string;
}

export interface Route53Row {
  policy: string;
  description: string;
}

export interface QuickRefData {
  scenarios: ScenarioRow[];
  comparisons: ComparisonRow[];
  drStrategies: DrRow[];
  s3Classes: S3Row[];
  route53Policies: Route53Row[];
}

export function getQuickRefData(): QuickRefData {
  return {
    scenarios: [
      { scenario: 'イベント駆動・短時間実行', service: 'AWS Lambda' },
      { scenario: 'Docker コンテナ / サーバーレス', service: 'AWS Fargate' },
      { scenario: 'マネージド K8s が必要', service: 'Amazon EKS' },
      { scenario: '最小運用コストで Web アプリをデプロイ', service: 'Elastic Beanstalk' },
      { scenario: '静的 Web サイトホスティング', service: 'Amazon S3 + CloudFront' },
      { scenario: '複数 EC2 間でのファイル共有 (Linux)', service: 'Amazon EFS' },
      { scenario: 'オブジェクトストレージ・バックアップ', service: 'Amazon S3' },
      { scenario: 'リレーショナル DB (マネージド)', service: 'Amazon RDS' },
      { scenario: '高性能 MySQL/PostgreSQL 互換', service: 'Amazon Aurora' },
      { scenario: 'キーバリュー・超低レイテンシ', service: 'Amazon DynamoDB' },
      { scenario: 'インメモリキャッシュ (Redis/Memcached)', service: 'Amazon ElastiCache' },
      { scenario: 'データウェアハウス・分析', service: 'Amazon Redshift' },
      { scenario: 'CloudFront エッジでロジック実行', service: 'Lambda@Edge' },
      { scenario: '1対多 メッセージブロードキャスト', service: 'Amazon SNS' },
      { scenario: 'メッセージキュー・疎結合', service: 'Amazon SQS' },
      { scenario: 'サービス間ワークフロー', service: 'AWS Step Functions' },
      { scenario: 'リアルタイムデータストリーミング', service: 'Amazon Kinesis' },
      { scenario: 'S3 データをその場でクエリ', service: 'Amazon Athena' },
      { scenario: 'ETL ジョブ・データカタログ', service: 'AWS Glue' },
      { scenario: 'BI ダッシュボード', service: 'Amazon QuickSight' },
      { scenario: 'オンプレ → AWS 移行 (DB)', service: 'AWS DMS' },
      { scenario: 'ペタバイト級データ転送 (オフライン)', service: 'AWS Snowball Edge' },
      { scenario: 'CDN + DDoS 対策', service: 'CloudFront + AWS Shield' },
      { scenario: 'WAF (Web Application Firewall)', service: 'AWS WAF' },
      { scenario: '脅威検知 (異常な API コール)', service: 'Amazon GuardDuty' },
      { scenario: '脆弱性スキャン (EC2/コンテナ)', service: 'Amazon Inspector' },
      { scenario: 'S3 内の機密情報検出', service: 'Amazon Macie' },
      { scenario: '鍵管理 (CMK)', service: 'AWS KMS' },
      { scenario: 'DB 認証情報の自動ローテーション', service: 'AWS Secrets Manager' },
      { scenario: 'マルチアカウント管理', service: 'AWS Organizations' },
      { scenario: 'インフラをコードで管理 (IaC)', service: 'AWS CloudFormation' },
      { scenario: 'CI/CD パイプライン', service: 'AWS CodePipeline' },
      { scenario: '本番相当環境を本地に展開 (ハイブリッド)', service: 'AWS Outposts' },
      { scenario: '5G 超低レイテンシ', service: 'AWS Wavelength' },
      { scenario: 'グローバルトラフィック高速化', service: 'AWS Global Accelerator' },
      { scenario: 'オンプレ専用線接続', service: 'AWS Direct Connect' },
      { scenario: '複数 VPC 接続の集約', service: 'AWS Transit Gateway' },
    ],
    comparisons: [
      { question: 'SQS vs SNS', answer: 'SQS = キュー (1:1 プル型)、SNS = トピック (1:多 プッシュ型)' },
      { question: 'ALB vs NLB vs GLB', answer: 'ALB = L7 HTTP/HTTPS、NLB = L4 超低レイテンシ TCP/UDP、GLB = L3 サードパーティアプライアンス' },
      { question: 'EBS vs EFS vs S3', answer: 'EBS = 単一 EC2 ブロックストレージ、EFS = 複数 EC2 共有ファイル、S3 = オブジェクトストレージ' },
      { question: 'Multi-AZ vs Read Replica', answer: 'Multi-AZ = HA / フェイルオーバー (DR)、Read Replica = 読み取りスケール (パフォーマンス)' },
      { question: 'GuardDuty vs Inspector vs Macie', answer: 'GuardDuty = 脅威検知、Inspector = 脆弱性スキャン、Macie = S3機密情報検出' },
      { question: 'CloudTrail vs Config vs CloudWatch', answer: 'CloudTrail = API 監査ログ、Config = リソース設定変更追跡、CloudWatch = メトリクス/ログ監視' },
      { question: 'ECS vs EKS', answer: 'ECS = AWS ネイティブ (シンプル)、EKS = Kubernetes 標準 (クロスクラウド移行 or K8s 既存資産)' },
      { question: 'RDS vs Aurora', answer: 'Aurora = MySQL/PostgreSQL 互換で最大5倍高速、自動スケール。RDS = 標準マネージド DB' },
      { question: 'S3 Standard vs Intelligent-Tiering', answer: 'Standard = 頻繁アクセス、Intelligent-Tiering = アクセスパターン不明時に自動最適化' },
      { question: 'Route 53 Simple vs Weighted vs Failover', answer: 'Simple = 単一リソース、Weighted = A/B テスト、Failover = プライマリ/セカンダリ切替' },
      { question: 'Direct Connect vs VPN', answer: 'Direct Connect = 専用線 (高帯域・安定)、VPN = インターネット経由 (低コスト・簡単)' },
      { question: 'Secrets Manager vs Parameter Store', answer: 'Secrets Manager = 自動ローテーション・有料、Parameter Store = 静的設定・無料/低価格' },
      { question: 'CloudFront vs Global Accelerator', answer: 'CloudFront = HTTP キャッシュ CDN、Global Accelerator = TCP/UDP の AWS バックボーン経由ルーティング' },
      { question: 'Spot vs Reserved vs Savings Plans', answer: 'Spot = 最大90%割引・中断あり、Reserved = 1-3年確約、Savings Plans = 柔軟なコミットメント割引' },
      { question: 'Lambda vs Fargate', answer: 'Lambda = 最大15分・ステートレス関数、Fargate = 長時間コンテナ・Dockerイメージ実行' },
    ],
    drStrategies: [
      { strategy: 'Backup & Restore',    rto: '時間単位',    cost: '最低',     description: 'スナップショット/バックアップを別リージョンに保存し、障害時に復元' },
      { strategy: 'Pilot Light',          rto: '数十分',      cost: '低',       description: 'コアシステムのみ最小構成で常時稼働。障害時に残りを起動' },
      { strategy: 'Warm Standby',         rto: '数分',        cost: '中',       description: '本番の縮小版をリアルタイム同期。障害時にフルスケールへ拡張' },
      { strategy: 'Multi-Site Active/Active', rto: 'ほぼ0秒', cost: '最高',     description: '複数リージョンで同時稼働。Traffic は常時分散' },
    ],
    s3Classes: [
      { className: 'S3 Standard',              access: '頻繁',     minStorage: 'なし',   retrieval: '即時' },
      { className: 'S3 Intelligent-Tiering',   access: '変動',     minStorage: 'なし',   retrieval: '即時' },
      { className: 'S3 Standard-IA',           access: '低頻度',   minStorage: '30日',   retrieval: '即時' },
      { className: 'S3 One Zone-IA',           access: '低頻度',   minStorage: '30日',   retrieval: '即時' },
      { className: 'S3 Glacier Instant',       access: '四半期',   minStorage: '90日',   retrieval: 'ミリ秒' },
      { className: 'S3 Glacier Flexible',      access: 'アーカイブ', minStorage: '90日', retrieval: '数分〜時間' },
      { className: 'S3 Glacier Deep Archive',  access: '長期保存', minStorage: '180日',  retrieval: '12〜48時間' },
    ],
    route53Policies: [
      { policy: 'Simple',          description: '単一リソースへルーティング' },
      { policy: 'Weighted',        description: '重み付けで複数リソースへ分散 (A/B テスト)' },
      { policy: 'Latency',         description: '最低レイテンシのリージョンへ' },
      { policy: 'Failover',        description: 'プライマリ障害時にセカンダリへ切替' },
      { policy: 'Geolocation',     description: 'ユーザーの地理的位置でルーティング' },
      { policy: 'Geoproximity',    description: '地理的距離 + バイアス値でルーティング (Traffic Flow)' },
      { policy: 'Multi-Value',     description: '複数 IP をランダムに返す (簡易 LB)' },
    ],
  };
}
