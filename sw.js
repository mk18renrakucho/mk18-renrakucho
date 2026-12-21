// 北高 連絡帳 Service Worker
// v1.2.14：保存の名前を更新。あわせて、画面ファイルを取りに行くときにブラウザ側の一時保存（GitHub Pagesは約10分）を
//   飛ばして、毎回サーバーに「更新があるか」を確認するようにした（cache:'no-cache'）。
// v1.2.16：足跡（出没レーダーの写真つき近況）を追加したため、保存の名前を更新。
// v1.2.17：足跡の写真選択の不具合対応（index_full.html）。保存の名前を更新。
// v1.2.18：足跡の全画面ビューア（左右のスライド）を追加。保存の名前を更新。
// v1.2.19：足跡の一覧のカードにサムネイルを並べる表示に変更。保存の名前を更新。
// v1.2.20：足跡の全画面ビューアを、タップした足跡の写真だけで終わるように修正。保存の名前を更新。
// v1.2.21：足跡にコメントを追加、場所の選択肢に四国4県を追加。保存の名前を更新。
// v1.2.22：足跡のコメントを、見つけやすく・入れやすく変更（index_full.html）。保存の名前を更新。
// v1.2.23：消す操作の確認を、アプリ内の確認画面に変更（index_full.html）。保存の名前を更新。
// v1.2.24：足跡のカードに、最新のコメントを1行だけ表示（index_full.html）。保存の名前を更新。
// v1.2.25：入口の土台工事（招待コード・noindex）。register.html／welcome.html／index_full.htmlを更新したため、保存の名前を更新。
// v1.2.26：近況更新の不具合を修正（Code_full.gs）、本人確認の専用画面と閲覧の鍵を追加（index_full.html／Code_full.gs）。register.html／welcome.htmlは版数の表記のみ。保存の名前を更新。
// v1.2.27：コードの中の誕生日の復元用データと復元処理を削除（Code_full.gs）。ほかのファイルは版数の表記のみ。保存の名前を更新。
// v1.2.28：入力欄の文字を16px以上にして、iPhoneの自動ズームが起きないようにした（index_full.html）。ほかのファイルは版数の表記のみ。保存の名前を更新。
// v1.2.29：足跡の投稿の通信エラー対策（index_full.html・footprints.gs・Code_full.gs）。保存の名前を更新。
// v1.2.30：足跡の写真の加工の見直し・失敗画面の文言・新しい版の自動読み込み直し（index_full.html・Code_full.gs）。保存の名前を更新。
// v1.2.31：本人による退会（安心宣言【5】の「退会する」。index_full.html・Code_full.gs・withdraw.gs）。welcome.htmlの規約⑤の文言を更新。保存の名前を更新。
// v1.2.32：安心宣言の文言の更新（index_full.html・welcome.html・register.html）。保存の名前を更新。
// v1.2.33：投稿の「非表示」（Code_full.gs・footprints.gs・withdraw.gs。画面の変更なし）。保存の名前を更新。
// v1.2.34：登録証があれば4桁を聞かない・お気に入りを名簿の♡絞り込みに・お知らせのコメントを足跡と同じ方式に（index_full.html・Code_full.gs・withdraw.gs）。保存の名前を更新。
// v1.2.35：新着の印（小さな赤い点。index_full.html）。保存の名前を更新。
// v1.2.36：コルクボードとお知らせを時間順の1つの一覧に（お知らせには「公式」の印。index_full.html）。保存の名前を更新。
// v1.2.37：北高生マップ（名簿のエリア絞り込みを、丸の大きさで人数を見せる地図に。index_full.html）。あわせて welcome.html・sw.js・index_full.html のフッターと FP_APP_VERSION・Code_full.gs の版数を揃えた。保存の名前を更新。
// v1.2.38：エリアの地図（丸を日本地図のおおよその位置に置く。index_full.html）。保存の名前を更新。
// v1.2.39：部活・エリア・状態の3つを横一列にし、選んだ項目だけ濃く表示（index_full.html）。あわせて welcome.html・register.html・sw.js・index_full.html の版数を揃えた。保存の名前を更新。
// v1.2.40：入口の文言（register・welcome）と安心宣言（index_full）の食い違いを解消。4桁の注意・同意範囲・削除権限・招待コードの記録・「管理者」への表記統一。あわせて4ファイルの版数を揃えた。さらに同じ未デプロイ版に、書き込み口を右下の「＋書く」の1つに集約・出没の絞り込みを畳む・コルクボードの並びを「全て・告知・つぶやき・公式」に・タブ名「View & News」を「写真館」に（index_full.html）、「お知らせを投稿する」を「みんなに知らせる」に直し（公式のお知らせは管理者の投稿だけを指す。index_full.html・register.html）、公式お知らせの案内の言い方を合わせた。保存の名前を更新。
// v1.2.41：出没の絞り込みを、v1.2.39までの「常に見せる」形に戻した（index_full.html。v1.2.40の「畳む」は取りやめ）。あわせて4ファイルの版数を揃えた（welcome.htmlはv1.2.37のままだったため、表記のみ更新）。保存の名前を更新。
// v1.2.42：画面上部の整理（注意書きを3行から2行に、下のタブ5つが幅360〜390pxの画面でも全部見えるようにアイコンを文字の上に。index_full.html）。welcome.htmlの「アプリ版は近日公開予定」を「LINEを使わない登録は、準備中です」に変更。あわせて4ファイルの版数を揃えた。保存の名前を更新。
// v1.2.43：画面上部のタブの文字を、幅385px以上の画面では元の12pxに戻した（index_full.html）。ほかのファイルは版数の表記のみ。保存の名前を更新。
//   同じ未デプロイ版に、書く機能の整理を重ねた：「＋書く」で書く画面が直接開く（📷写真／📍場所／🧳帰省・出没／📢お知らせ。送ったものは必ず足跡に入り、カードのひとことも差し替わる）、
//   写真館のタブでは金色ボタンが「＋写真を入れる」、自分のカードに「自己紹介を直す」（index_full.html）。近況履歴を1人5行・最新データP列「過去の表示名」・書く画面からはメールなし・コルクボードのタイトル40字（Code_full.gs）、退会が過去の表示名でも探す（withdraw.gs）。
//   あわせて、registerのトップから「近況を更新する」「みんなに知らせる」を外し（書き込み口は「＋書く」の1つ。register.html）、indexの「本人確認をする」3か所を本人確認の画面に変えた（index_full.html）。register.htmlの#radar・#boardで開かれたときは連絡帳へ移す。
// v1.2.44：welcome.html のみ版数が先に進んでいた（sw.js には記録なし）。
// v1.2.45：welcome.html（認証完了画面：次は「LINEの公式アカウント登録」と分かる案内文、規約に同意すると緑のボタンが押すまで動き続ける、「準備中」ボタンを薄いグレーに、規約⑤の退会の文言を「名前と4桁の数字が分かれば、いつでも」に）。
//   index_full.html（退会の説明の見直し：端末の保存分に welcome.html が残す3つの記録を追加、再登録には新しい招待コードが要る旨、同名の別メンバーがいる場合・依頼の記録の文言を実際の動きに合わせた）。保存の名前を更新。
//   あわせて index_full.html の書く画面：アイコン（📷写真／📍場所／🧳帰省・出没／📢告知）の下に文字を付け、「送り先」（足跡・出没レーダー・コルクボードのどこに載るか）を送る前に表示。📢告知の文は、出没レーダーのカードのひとこと（近況）に入れない（足跡とコルクボードに載る）。
const CACHE_NAME = 'mk18-v1.2.45';
const STATIC_ASSETS = [
  '/mk18-renrakucho/',
  '/mk18-renrakucho/index.html',
  '/mk18-renrakucho/manifest.json',
  'https://cdnjs.cloudflare.com/ajax/libs/tabler-icons/3.19.0/iconfont/tabler-icons.min.css'
];

// インストール：静的ファイルをキャッシュ
self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// アクティベート：古いキャッシュを削除
self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE_NAME; })
            .map(function(k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

// フェッチ：ネットワーク優先、失敗時はキャッシュ
self.addEventListener('fetch', function(e) {
  // GAS APIはキャッシュしない（常にネットワーク）
  if (e.request.url.includes('script.google.com')) {
    return;
  }
  // 取得（GET）以外は、Service Workerでは扱わない
  if (e.request.method !== 'GET') {
    return;
  }

  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(function(res) {
        // 成功したらキャッシュも更新
        var clone = res.clone();
        caches.open(CACHE_NAME).then(function(cache) {
          cache.put(e.request, clone);
        });
        return res;
      })
      .catch(function() {
        // オフライン時はキャッシュから返す
        return caches.match(e.request);
      })
  );
});

// プッシュ通知受信（OneSignal連携時に使用）
self.addEventListener('push', function(e) {
  var data = e.data ? e.data.json() : {};
  var title = data.title || '北高 連絡帳';
  var options = {
    body: data.body || '新しいお知らせがあります',
    icon: '/mk18-renrakucho/icons/icon-192.png',
    badge: '/mk18-renrakucho/icons/icon-192.png',
    vibrate: [200, 100, 200],
    data: { url: data.url || '/mk18-renrakucho/' }
  };
  e.waitUntil(self.registration.showNotification(title, options));
});

// 通知タップで該当ページを開く
self.addEventListener('notificationclick', function(e) {
  e.notification.close();
  e.waitUntil(
    clients.openWindow(e.notification.data.url || '/mk18-renrakucho/')
  );
});
