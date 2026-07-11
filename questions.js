const LOCALES = {
  en: {
    ui: {
      pageTitle: 'Retrospective Inspire Tool',
      pageSubtitle: 'Organize your thoughts for the next agile retrospective',
      welcomeIntro:
        'Not sure what to bring up in your next retrospective? This short quiz helps you discover which lens matters most to you right now — then guides you through tailored questions to organize your thoughts.',
      welcomeRound1: '8 quick scenario questions to find your focus area',
      welcomeRound2: 'Rate how much each issue bothers you (1–5 stars)',
      welcomeSummary: 'Copy your reflections into your retro board or doc',
      startRound1: 'Start Round 1',
      question: 'Question',
      back: 'Back',
      yourFocus: 'Your retrospective focus',
      secondaryNote: (primary, secondary) =>
        `You also showed a strong ${secondary} lens — we'll focus on ${primary} first, but both may be worth discussing.`,
      continueRound2: 'Continue to Round 2',
      focusSuffix: 'focus',
      rateTitle: 'Rate what bothers you most',
      rateIntro:
        'Rate only the issues that matter to you (1–5 stars). Skip any that do not apply — they will not appear in your summary.',
      ratingPrompt: 'How much does this bother you?',
      notRated: 'Skipped',
      notePlaceholder: 'Optional: add a quick note...',
      rated: 'Rated',
      ratedCount: (count, total) => `${count} of ${total} issues rated`,
      rateAtLeastOne: 'Rate at least one issue to continue',
      viewSummary: 'View Summary',
      summaryTitle: 'Your retrospective summary',
      summaryIntro: 'Rated issues are sorted by severity. Copy this into your retro board, doc, or chat.',
      topPriorities: 'Top priorities',
      copySummary: 'Copy Summary',
      startOver: 'Start Over',
      copied: 'Copied to clipboard!',
      copyFailed: 'Copy failed — please select and copy manually.',
      summaryHeading: (label) => `Retrospective Reflection — ${label} Focus`,
      primaryLens: 'Primary lens',
      secondary: 'secondary',
      categoryInsight: 'Category insight',
      topPrioritiesRated: 'Top priorities (rated 3+)',
      allRatedIssues: 'All rated issues (highest first)',
      suggestedTalkingPoint: 'Suggested retro talking point',
      noRatedIssues: 'No issues were rated in Round 2.',
      starAria: (n) => `${n} star${n > 1 ? 's' : ''}`,
    },
    ratingLabels: {
      1: 'Barely noticeable',
      2: 'Minor annoyance',
      3: 'Moderately bothersome',
      4: 'Significant concern',
      5: 'Extremely bothersome',
    },
    categories: {
      people: {
        label: 'People',
        description:
          'Your retrospective focus is on team dynamics — communication, collaboration, trust, and morale. These human factors often shape how everything else feels during a sprint.',
        talkingPoint: 'I want to discuss how team communication and collaboration affected our sprint.',
      },
      process: {
        label: 'Process',
        description:
          'Your retrospective focus is on how work flows — ceremonies, estimation, handoffs, and workflow rules. Small process friction can compound across the whole team.',
        talkingPoint: 'I want to discuss how our process and ceremonies helped or hindered us this sprint.',
      },
      project: {
        label: 'Project',
        description:
          'Your retrospective focus is on scope, deadlines, priorities, and dependencies. Project-level uncertainty often creates pressure that shows up in daily work.',
        talkingPoint: 'I want to discuss how project scope, priorities, and dependencies impacted our sprint.',
      },
      tools: {
        label: 'Tools',
        description:
          'Your retrospective focus is on the systems that support delivery — CI/CD, dev environments, automation, and tooling debt. When tools break down, everyone feels it.',
        talkingPoint: 'I want to discuss how our tools and technical infrastructure slowed or sped up our work.',
      },
      product: {
        label: 'Product',
        description:
          'Your retrospective focus is on user value — requirements clarity, feedback loops, and the quality of what was delivered. This lens keeps the team connected to outcomes.',
        talkingPoint: 'I want to discuss whether we delivered the right value to users this sprint.',
      },
    },
    round1: [
      {
        text: 'When the sprint feels off, what bothers you most?',
        options: [
          { text: 'Misalignment or tension on the team', scores: { people: 3 } },
          { text: 'Our ceremonies or workflow feel broken', scores: { process: 3 } },
          { text: 'Scope or deadlines keep shifting', scores: { project: 3 } },
          { text: 'Our tools slow us down', scores: { tools: 3 } },
          { text: "We're not delivering what users need", scores: { product: 3 } },
        ],
      },
      {
        text: 'What would you most want to improve before the next sprint?',
        options: [
          { text: 'How we communicate and support each other', scores: { people: 3 } },
          { text: 'How we plan, estimate, and run rituals', scores: { process: 3 } },
          { text: 'How priorities and scope are managed', scores: { project: 3 } },
          { text: 'Our build, deploy, or dev environment', scores: { tools: 3 } },
          { text: 'How we validate ideas with users', scores: { product: 3 } },
        ],
      },
      {
        text: 'A blocker appears mid-sprint. What is usually the root cause?',
        options: [
          { text: 'Someone is unavailable or information is siloed', scores: { people: 3 } },
          { text: 'Work got stuck in a handoff or unclear step', scores: { process: 3 } },
          { text: 'A dependency or stakeholder decision is pending', scores: { project: 3 } },
          { text: 'A pipeline, environment, or integration failed', scores: { tools: 3 } },
          { text: 'Requirements were unclear or changed late', scores: { product: 3 } },
        ],
      },
      {
        text: 'Which meeting topic would help the team most right now?',
        options: [
          { text: 'Team norms, trust, and psychological safety', scores: { people: 3 } },
          { text: 'Refining our definition of done or WIP limits', scores: { process: 3 } },
          { text: 'Re-aligning on goals and trade-offs', scores: { project: 3 } },
          { text: 'Reducing toil in our toolchain', scores: { tools: 3 } },
          { text: 'Reviewing user feedback and acceptance criteria', scores: { product: 3 } },
        ],
      },
      {
        text: 'When you think about last sprint, what stands out?',
        options: [
          { text: 'Great pairing moments or tough interpersonal moments', scores: { people: 3 } },
          { text: 'Standups, refinements, or reviews that felt wasteful or valuable', scores: { process: 3 } },
          { text: 'Last-minute scope changes or unclear ownership', scores: { project: 3 } },
          { text: 'Time lost to flaky tests, slow builds, or setup issues', scores: { tools: 3 } },
          { text: 'Shipping something that may not solve the real user problem', scores: { product: 3 } },
        ],
      },
      {
        text: 'If you could change one thing the team controls, what would it be?',
        options: [
          { text: 'How openly we share context and ask for help', scores: { people: 3 } },
          { text: 'How consistently we follow our agreed workflow', scores: { process: 3 } },
          { text: 'How we break down and commit to work', scores: { project: 3 } },
          { text: 'How reliable our automation and tooling is', scores: { tools: 3 } },
          { text: 'How early we involve users or product thinking', scores: { product: 3 } },
        ],
      },
      {
        text: 'What kind of frustration do you hear most often on the team?',
        options: [
          { text: '"We are not on the same page"', scores: { people: 3 } },
          { text: '"This process step does not make sense"', scores: { process: 3 } },
          { text: '"We have too many competing priorities"', scores: { project: 3 } },
          { text: '"This tool is fighting us"', scores: { tools: 3 } },
          { text: '"We built the wrong thing"', scores: { product: 3 } },
        ],
      },
      {
        text: 'What would make you feel proudest after the next retro?',
        options: [
          { text: 'Agreeing on better ways to work together', scores: { people: 3 } },
          { text: 'Fixing a recurring process pain point', scores: { process: 3 } },
          { text: 'Getting clearer direction on what matters', scores: { project: 3 } },
          { text: 'Removing a persistent technical toil item', scores: { tools: 3 } },
          { text: 'Closing the gap between output and user value', scores: { product: 3 } },
        ],
      },
    ],
    round2: {
      people: [
        {
          text: 'Where did communication break down this sprint?',
          placeholder: 'e.g. handoffs between roles, async updates, assumptions left unstated...',
        },
        {
          text: 'When did you feel supported by the team — or not?',
          placeholder: 'e.g. pairing, code reviews, covering for someone, difficult conversations...',
        },
        {
          text: 'Is knowledge siloed on the team? Where?',
          placeholder: 'e.g. one person owns a system, onboarding gaps, bus factor...',
        },
        {
          text: 'What would improve psychological safety in the next sprint?',
          placeholder: 'e.g. speaking up about risks, admitting mistakes, disagreeing constructively...',
        },
        {
          text: 'What people-related change is worth trying next sprint?',
          placeholder: 'e.g. rotating pairs, clearer Slack norms, a team agreement...',
        },
      ],
      process: [
        {
          text: 'Which ceremony or ritual felt most valuable — or least?',
          placeholder: 'e.g. standup, refinement, planning, review, retro...',
        },
        {
          text: 'Where did work get stuck in the workflow?',
          placeholder: 'e.g. waiting for review, unclear status, too much WIP...',
        },
        {
          text: 'How accurate was estimation and planning this sprint?',
          placeholder: 'e.g. stories too large, unknowns discovered late, carry-over...',
        },
        {
          text: 'Is our definition of done clear and followed?',
          placeholder: 'e.g. testing, documentation, deployment criteria...',
        },
        {
          text: 'What process experiment would you propose for next sprint?',
          placeholder: 'e.g. smaller batches, time-boxed refinements, WIP limit...',
        },
      ],
      project: [
        {
          text: 'How did scope or priorities change during the sprint?',
          placeholder: 'e.g. new requests, reprioritization, unclear goals...',
        },
        {
          text: 'What dependencies blocked or slowed the team?',
          placeholder: 'e.g. other teams, approvals, external vendors...',
        },
        {
          text: 'Was it clear what "done" meant at the project level?',
          placeholder: 'e.g. milestone alignment, acceptance from stakeholders...',
        },
        {
          text: 'Where did deadlines create unhealthy pressure?',
          placeholder: 'e.g. cutting quality, skipping discovery, overtime...',
        },
        {
          text: 'What would help the team get clearer direction next sprint?',
          placeholder: 'e.g. a prioritized backlog, a decision log, a stakeholder sync...',
        },
      ],
      tools: [
        {
          text: 'What tooling pain cost the team the most time?',
          placeholder: 'e.g. slow CI, flaky tests, manual deploy steps...',
        },
        {
          text: 'How smooth was the local dev and onboarding experience?',
          placeholder: 'e.g. setup docs, environment parity, missing tooling...',
        },
        {
          text: 'Did automation fail or need manual workarounds?',
          placeholder: 'e.g. broken pipelines, missing alerts, scripts to maintain...',
        },
        {
          text: 'What technical debt in tooling should be addressed soon?',
          placeholder: 'e.g. outdated dependencies, fragile infra, missing observability...',
        },
        {
          text: 'What one tooling improvement would have the biggest impact?',
          placeholder: 'e.g. faster builds, better test stability, improved monitoring...',
        },
      ],
      product: [
        {
          text: 'How clear were requirements and acceptance criteria?',
          placeholder: 'e.g. ambiguous stories, missing edge cases, late changes...',
        },
        {
          text: 'Did you get meaningful user or stakeholder feedback this sprint?',
          placeholder: 'e.g. demos, analytics, customer interviews, support tickets...',
        },
        {
          text: 'Where did the team optimize for output over outcomes?',
          placeholder: 'e.g. shipping features without validation, vanity metrics...',
        },
        {
          text: 'What user problem are we still not solving well?',
          placeholder: 'e.g. pain points noticed in support, usage data, or research...',
        },
        {
          text: 'What product-focused action should the team take next sprint?',
          placeholder: 'e.g. earlier user testing, clearer success metrics, a discovery spike...',
        },
      ],
    },
  },
  ja: {
    ui: {
      pageTitle: 'レトロスペクティブ・インスパイア・ツール',
      pageSubtitle: '次のアジャイル振り返りのための思考整理ツール',
      welcomeIntro:
        '次の振り返りで何を話すべきか迷っていますか？この短いクイズで、いま最も気になる観点を見つけ、カテゴリに合わせた質問で思考を整理できます。',
      welcomeRound1: '8問のシナリオ質問でフォーカス領域を特定',
      welcomeRound2: '各課題がどれだけ気になるかを星1〜5で評価',
      welcomeSummary: '振り返りボードやドキュメントにコピーして活用',
      startRound1: 'ラウンド1を開始',
      question: '質問',
      back: '戻る',
      yourFocus: 'あなたの振り返りフォーカス',
      secondaryNote: (primary, secondary) =>
        `${secondary}の観点も強く出ています。まずは${primary}に焦点を当てますが、両方とも議論する価値があります。`,
      continueRound2: 'ラウンド2へ進む',
      focusSuffix: 'フォーカス',
      rateTitle: '気になる課題を評価',
      rateIntro:
        '該当する課題だけ星1〜5で評価してください。該当しないものはスキップして構いません。スキップした項目はサマリーに含まれません。',
      ratingPrompt: 'どのくらい気になりますか？',
      notRated: 'スキップ',
      notePlaceholder: '任意：短いメモを追加...',
      rated: '評価済み',
      ratedCount: (count, total) => `${total}件中${count}件を評価`,
      rateAtLeastOne: '続けるには少なくとも1件を評価してください',
      viewSummary: 'サマリーを見る',
      summaryTitle: '振り返りサマリー',
      summaryIntro: '評価した課題を重要度順に表示しています。振り返りボードやドキュメントにコピーしてください。',
      topPriorities: '優先課題',
      copySummary: 'サマリーをコピー',
      startOver: '最初から',
      copied: 'クリップボードにコピーしました！',
      copyFailed: 'コピーに失敗しました。手動で選択してコピーしてください。',
      summaryHeading: (label) => `振り返りリフレクション — ${label}フォーカス`,
      primaryLens: '主な観点',
      secondary: '副次',
      categoryInsight: 'カテゴリの洞察',
      topPrioritiesRated: '優先課題（3以上）',
      allRatedIssues: '評価した課題（重要度順）',
      suggestedTalkingPoint: '振り返りでの発言例',
      noRatedIssues: 'ラウンド2で評価された課題はありません。',
      starAria: (n) => `星${n}`,
    },
    ratingLabels: {
      1: 'ほとんど気にならない',
      2: '少し気になる',
      3: 'そこそこ気になる',
      4: 'かなり気になる',
      5: '非常に気になる',
    },
    categories: {
      people: {
        label: 'People（人）',
        description:
          '振り返りのフォーカスはチームダイナミクスです。コミュニケーション、協働、信頼、モチベーションなど、人の要素がスプリント全体の体感を左右することが多いです。',
        talkingPoint: 'チームのコミュニケーションと協働がスプリントにどう影響したか話したいです。',
      },
      process: {
        label: 'Process（プロセス）',
        description:
          '振り返りのフォーカスは仕事の進め方です。セレモニー、見積もり、引き継ぎ、ワークフローのルールなど、小さなプロセスの摩擦がチーム全体に積み重なります。',
        talkingPoint: 'プロセスやセレモニーがスプリントを助けたか妨げたか話したいです。',
      },
      project: {
        label: 'Project（プロジェクト）',
        description:
          '振り返りのフォーカスはスコープ、期限、優先順位、依存関係です。プロジェクトレベルの不確実性が、日々の仕事にプレッシャーとして現れることがあります。',
        talkingPoint: 'プロジェクトのスコープ、優先順位、依存関係がスプリントにどう影響したか話したいです。',
      },
      tools: {
        label: 'Tools（ツール）',
        description:
          '振り返りのフォーカスは開発を支える仕組みです。CI/CD、開発環境、自動化、ツール負債など。ツールが機能しないと、全員が影響を受けます。',
        talkingPoint: 'ツールや技術基盤が仕事を遅らせたか、加速したか話したいです。',
      },
      product: {
        label: 'Product（プロダクト）',
        description:
          '振り返りのフォーカスはユーザー価値です。要件の明確さ、フィードバックループ、成果物の品質など。この観点がチームをアウトカムとつなげます。',
        talkingPoint: 'ユーザーに正しい価値を届けられたか話したいです。',
      },
    },
    round1: [
      {
        text: 'スプリントがうまくいかないと感じたとき、最も気になるのは？',
        options: [
          { text: 'チームの認識のズレや緊張', scores: { people: 3 } },
          { text: 'セレモニーやワークフローの問題', scores: { process: 3 } },
          { text: 'スコープや期限の頻繁な変更', scores: { project: 3 } },
          { text: 'ツールが作業を遅らせること', scores: { tools: 3 } },
          { text: 'ユーザーが求めるものを届けられていないこと', scores: { product: 3 } },
        ],
      },
      {
        text: '次のスプリント前に最も改善したいのは？',
        options: [
          { text: 'コミュニケーションと相互サポート', scores: { people: 3 } },
          { text: '計画、見積もり、セレモニーの進め方', scores: { process: 3 } },
          { text: '優先順位とスコープの管理', scores: { project: 3 } },
          { text: 'ビルド、デプロイ、開発環境', scores: { tools: 3 } },
          { text: 'ユーザーとの仮説検証の仕方', scores: { product: 3 } },
        ],
      },
      {
        text: 'スプリント中にブロッカーが発生したとき、根本原因は通常？',
        options: [
          { text: '担当者不在や情報のサイロ化', scores: { people: 3 } },
          { text: '引き継ぎや不明確な工程で停滞', scores: { process: 3 } },
          { text: '依存関係やステークホルダーの判断待ち', scores: { project: 3 } },
          { text: 'パイプライン、環境、連携の障害', scores: { tools: 3 } },
          { text: '要件の不明確さや直前の変更', scores: { product: 3 } },
        ],
      },
      {
        text: 'いまチームに最も役立つ会議テーマは？',
        options: [
          { text: 'チーム規範、信頼、心理的安全性', scores: { people: 3 } },
          { text: '完成の定義やWIP制限の見直し', scores: { process: 3 } },
          { text: '目標とトレードオフの再合意', scores: { project: 3 } },
          { text: 'ツールチェーンの無駄な作業の削減', scores: { tools: 3 } },
          { text: 'ユーザーフィードバックと受け入れ基準の確認', scores: { product: 3 } },
        ],
      },
      {
        text: '前のスプリントを振り返ると、印象に残っているのは？',
        options: [
          { text: '良いペアリングや難しい人間関係の場面', scores: { people: 3 } },
          { text: '価値があった／無駄に感じたスタンドアップやレビュー', scores: { process: 3 } },
          { text: '直前のスコープ変更や曖昧なオーナーシップ', scores: { project: 3 } },
          { text: '不安定なテスト、遅いビルド、環境構築の手間', scores: { tools: 3 } },
          { text: '本当の課題を解決していないかもしれないリリース', scores: { product: 3 } },
        ],
      },
      {
        text: 'チームがコントロールできることで1つ変えるなら？',
        options: [
          { text: '文脈共有と助けを求める姿勢', scores: { people: 3 } },
          { text: '合意したワークフローの一貫性', scores: { process: 3 } },
          { text: '作業の分解とコミットの仕方', scores: { project: 3 } },
          { text: '自動化とツールの信頼性', scores: { tools: 3 } },
          { text: 'ユーザー視点を早い段階で取り入れること', scores: { product: 3 } },
        ],
      },
      {
        text: 'チームでよく聞く不満はどれに近いですか？',
        options: [
          { text: '「認識が合っていない」', scores: { people: 3 } },
          { text: '「このプロセスは意味がない」', scores: { process: 3 } },
          { text: '「優先順位が多すぎる」', scores: { project: 3 } },
          { text: '「ツールが邪魔をする」', scores: { tools: 3 } },
          { text: '「間違ったものを作った」', scores: { product: 3 } },
        ],
      },
      {
        text: '次の振り返りの後、最も誇らしく感じるのは？',
        options: [
          { text: 'より良い協働の仕方に合意できた', scores: { people: 3 } },
          { text: '繰り返しのプロセス課題を解消した', scores: { process: 3 } },
          { text: '何が重要か明確な方向性を得た', scores: { project: 3 } },
          { text: '恒常的な技術的な無駄を取り除いた', scores: { tools: 3 } },
          { text: 'アウトプットと価値のギャップを縮めた', scores: { product: 3 } },
        ],
      },
    ],
    round2: {
      people: [
        {
          text: 'このスプリントでコミュニケーションがうまくいかなかった場面は？',
          placeholder: '例：役割間の引き継ぎ、非同期連絡、暗黙の前提...',
        },
        {
          text: 'チームに支えられた／支えられなかったと感じた瞬間は？',
          placeholder: '例：ペアリング、コードレビュー、カバー、難しい会話...',
        },
        {
          text: 'チーム内で知識がサイロ化している領域は？',
          placeholder: '例：特定メンバー依存、オンボーディングの課題...',
        },
        {
          text: '次のスプリントで心理的安全性を高めるには？',
          placeholder: '例：リスクの発言、失敗の共有、建設的な反対...',
        },
        {
          text: '次のスプリントで試す価値のあるPeople関連の改善は？',
          placeholder: '例：ペアローテーション、Slackルール、チーム合意...',
        },
      ],
      process: [
        {
          text: '最も価値があった／なかったセレモニーは？',
          placeholder: '例：スタンドアップ、リファインメント、プランニング...',
        },
        {
          text: 'ワークフローのどこで作業が停滞しましたか？',
          placeholder: '例：レビュー待ち、ステータス不明、WIP過多...',
        },
        {
          text: '見積もりと計画の精度はどうでしたか？',
          placeholder: '例：ストーリーが大きい、後から判明した未知要素...',
        },
        {
          text: '完成の定義（DoD）は明確で守られていますか？',
          placeholder: '例：テスト、ドキュメント、デプロイ基準...',
        },
        {
          text: '次のスプリントで提案したいプロセス実験は？',
          placeholder: '例：小さなバッチ、時間制限付きリファインメント...',
        },
      ],
      project: [
        {
          text: 'スプリント中にスコープや優先順位はどう変わりましたか？',
          placeholder: '例：新規要望、優先順位の変更、目標の曖昧さ...',
        },
        {
          text: 'チームをブロックまたは遅らせた依存関係は？',
          placeholder: '例：他チーム、承認、外部ベンダー...',
        },
        {
          text: 'プロジェクトレベルでの「完了」の定義は明確でしたか？',
          placeholder: '例：マイルストーン、ステークホルダーの合意...',
        },
        {
          text: '期限が不健全なプレッシャーを生んだ場面は？',
          placeholder: '例：品質低下、発見の省略、残業...',
        },
        {
          text: '次のスプリントで方向性を明確にするために必要なことは？',
          placeholder: '例：優先バックログ、意思決定ログ、ステークホルダー同期...',
        },
      ],
      tools: [
        {
          text: '最も時間を奪ったツール関連の課題は？',
          placeholder: '例：遅いCI、不安定なテスト、手動デプロイ...',
        },
        {
          text: 'ローカル開発とオンボーディング体験はどうでしたか？',
          placeholder: '例：セットアップ手順、環境差異、不足ツール...',
        },
        {
          text: '自動化が失敗した、または手動回避が必要だった場面は？',
          placeholder: '例：壊れたパイプライン、アラート不足...',
        },
        {
          text: '早めに対処すべきツール負債は？',
          placeholder: '例：古い依存関係、脆弱なインフラ、可観測性不足...',
        },
        {
          text: '最もインパクトの大きいツール改善は？',
          placeholder: '例：ビルド高速化、テスト安定化、モニタリング改善...',
        },
      ],
      product: [
        {
          text: '要件と受け入れ基準の明確さはどうでしたか？',
          placeholder: '例：曖昧なストーリー、エッジケース不足、直前変更...',
        },
        {
          text: '意味のあるユーザー／ステークホルダーフィードバックは得られましたか？',
          placeholder: '例：デモ、アナリティクス、顧客インタビュー...',
        },
        {
          text: 'アウトカムよりアウトプットを優先してしまった場面は？',
          placeholder: '例：検証なしの機能リリース、虚栄指標...',
        },
        {
          text: 'まだ十分に解決できていないユーザーの課題は？',
          placeholder: '例：サポート、利用データ、リサーチで見えた課題...',
        },
        {
          text: '次のスプリントで取るべきプロダクト関連のアクションは？',
          placeholder: '例：早期ユーザーテスト、成功指標の明確化...',
        },
      ],
    },
  },
};

const CATEGORY_ORDER = ['people', 'process', 'project', 'tools', 'product'];
const CATEGORY_COLORS = {
  people: 'people',
  process: 'process',
  project: 'project',
  tools: 'tools',
  product: 'product',
};
