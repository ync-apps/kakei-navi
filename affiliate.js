/*
 * アフィリエイトリンクの設定
 *
 * ASP（A8.net・もしもアフィリエイト・バリューコマースなど）で提携できた広告のリンクを、
 * 下の該当する行の '' の中に貼り付けてください。空のままの会社は公式サイトへの普通のリンクになります。
 *
 * ・順位は実質負担の安い順で、報酬の額は使わない。ただし、リンク先（代理店・広告ページ）だけの特典は、リンクがある会社だけ計算に入る（公式経由の方が安ければ公式で計算）
 * ・リンクを入れた会社には、画面で「PR」と表示されます（ステマ規制への対応）
 * ・キャンペーンの条件は申込窓口ごとに違うことがあります。公式の特典を前提に計算しているので、
 *   特典の対象外になる窓口（代理店のページなど）のリンクは入れないでください
 * ・会社本体の広告用ページの特典（data.js で viaLink がついているもの：NURO光・So-net光・ビッグローブ光・ソフトバンクでんき）は、
 *   その会社のリンクを入れたときだけ計算に入り、画面に「PRリンクから申し込んだ場合」と出ます。
 *   リンクは必ず、その広告用ページにつながるもの（A8.net の該当プログラム）にしてください
 * ・このファイルは週1回のデータ自動更新では書き換えません
 */
(function (root) {
  const AFFILIATE = {
    // 広告を使っていることの表示（ページ上部に出ます）
    disclosure: '本ページはプロモーション（アフィリエイト広告）を含みます。順位は実質負担（比べる期間の支払い合計から割引・特典を引いた額）の安い順で、広告報酬の額は使っていません。ただし、このサイトがリンクしている代理店・広告ページの特典は、リンクがある会社だけ計算に入れています（内訳に表示）。',
    links: {
      // スマホ
      'mobile:docomo': '', 'mobile:ahamo': '', 'mobile:au': '', 'mobile:uq': '', 'mobile:povo': '',
      'mobile:softbank': '', 'mobile:ymobile': '', 'mobile:linemo': '', 'mobile:rakuten': 'https://hb.afl.rakuten.co.jp/hsc/5a2a9d3d.5cc6f5a9.58efc571.8d3596f6/?link_type=hybrid_url&rafst=rmn&ut=eyJwYWdlIjoic2hvcCIsInR5cGUiOiJoeWJyaWRfdXJsIiwiY29sIjoxLCJjYXQiOjEsImJhbiI6MjM3Nzg5NSwiYW1wIjpmYWxzZX0%3D', 'mobile:iijmio': '',
      'mobile:mineo': '', 'mobile:nihontsushin': '', 'mobile:biglobe-mobile': '',
      // 光回線
      'hikari:docomo-hikari': 'https://px.a8.net/svt/ejp?a8mat=4BGK84+6MQV4Q+5WUS+5YRHE', 'hikari:softbank-hikari': 'https://px.a8.net/svt/ejp?a8mat=4BGK84+6HZEAI+348K+1BN3TU', 'hikari:au-hikari': 'https://px.a8.net/svt/ejp?a8mat=4BIO5Q+58QGBE+348K+3H1GGY', 'hikari:biglobe-hikari': 'https://px.a8.net/svt/ejp?a8mat=4BGK84+6NXQCA+B4+2N9S82',
      'hikari:biglobe-hikari-plus': 'https://h.accesstrade.net/sp/cc?rk=0100q7lf00p5gm', 'hikari:rakuten-hikari': '', 'hikari:iij-hikari': '', 'hikari:sonet-hikari': 'https://px.a8.net/svt/ejp?a8mat=4BGK84+8L00II+38O0+BWVTE', 'hikari:en-hikari': '', 'hikari:nuro': 'https://px.a8.net/svt/ejp?a8mat=4BGK84+7119NE+2VMU+5YJRM',
      'hikari:eo-hikari': 'https://h.accesstrade.net/sp/cc?rk=0100pdxs00p5gm', 'hikari:commufa': 'https://px.a8.net/svt/ejp?a8mat=4BGK84+6NCAQI+5JPQ+5ZEMQ', 'hikari:pikara': 'https://px.a8.net/svt/ejp?a8mat=4BGK84+6KYKBE+348K+1ZG8B6', 'hikari:megaegg': 'https://px.a8.net/svt/ejp?a8mat=4BGK84+6KD4PM+348K+2BCWEQ', 'hikari:bbiq': '',
      // 電気
      'electric:au-denki': '', 'electric:softbank-denki': '', 'electric:docomo-denki': '', 'electric:rakuten-denki': '',
      'electric:tokyogas-denki': '', 'electric:cd-denki': '', 'electric:eo-denki': '', 'electric:osakagas-denki': '', 'electric:tohogas-denki': '',
      // カード
      'card:dcard': '', 'card:dcard-gold': '', 'card:aupay': '', 'card:aupay-gold': '', 'card:paypay': '', 'card:paypay-gold': '',
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = AFFILIATE;
  else root.KAKEI_AFFILIATE = AFFILIATE;
})(typeof window !== 'undefined' ? window : globalThis);
