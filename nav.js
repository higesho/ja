/*
 * 日本語化プロジェクト 共通ヘッダー
 * 全サイト（シリーズ・単体の作品）のページの上の帯は、このファイル 1 つで作る。
 * 作品を足すときは、下の SERIES / SINGLES に 1 行足すだけでよい（各ページは書き換えなくてよい）。
 *
 * 各ページには次の 2 行を置く（<body> のすぐ後ろ）:
 *   <header class="jpn" id="jpn"><div class="jpn-band"><a class="jpn-home" href="https://higesho.github.io/ja/">日本語化プロジェクト</a></div></header>
 *   <script src="https://higesho.github.io/ja/nav.js"></script>
 *
 * 表示のきまり:
 *   - シリーズのページ（シリーズのトップと各作品）: そのシリーズの作品だけを並べる
 *   - 単体の作品のページ: その作品のページと、ほかのシリーズ・単体の作品を並べる
 *   - 日本語化プロジェクトのトップ: すべてのシリーズと単体の作品を並べる
 * どのページかは、ページのアドレスから自動で決める。
 *
 * 3 ペイン: PC 幅では、上の帯を左ペインにし、中央に各ページの中身、右に「見かけた日本語化タイトル」（ほかの人の日本語化のリンク集）を出す。
 * 右のリンク集は下の OTHERS に 1 行足すだけでよい。スマホ幅では上の帯は上のまま、中身の下に右ペインを並べる。
 */
(function () {
  var G = 'https://higesho.github.io/';
  var TOP = G + 'ja/';

  /* シリーズ: base はシリーズのトップ。titles の URL は base からの相対か、別のサイトなら絶対 */
  var SERIES = [
    { name: 'ウルティマ', label: 'ウルティマ シリーズ', base: G + 'ultima-ja/', repo: 'ultima-ja', titles: [
      ['akalabeth/', 'ウルティマ0 アカラベス'], ['ultima1/', 'ウルティマI'], ['ultima2/', 'ウルティマII'],
      ['ultima3/', 'ウルティマIII'], ['ultima4/', 'ウルティマIV'], ['ultima5/', 'ウルティマV'], ['ultima6/', 'ウルティマVI'],
      ['ultima7/', 'ウルティマVII'], ['ultima7si/', 'サーペントアイル'], ['ultima8/', 'ウルティマVIII'], ['ultima9/', 'ウルティマIX'],
      ['martian/', 'マーシャン・ドリームズ'], ['savage/', 'サベージ・エンパイア'], ['underworld/', 'アンダーワールド'], ['underworld2/', 'アンダーワールドII']] },
    { name: 'マイト・アンド・マジック', label: 'マイト・アンド・マジック シリーズ', base: G + 'mm-ja/', repo: 'mm-ja', titles: [
      ['mm1/', '第1部'], ['mm2/', '2'], ['mm3/', '3'], ['mm45/', '4・5'], ['swords/', 'ソード'],
      ['mm6/', '6'], ['mm7/', '7'], ['mm8/', '8'], ['mm9/', '9']] },
    { name: 'ヒーローズ', label: 'ヒーローズ・オブ・マイト・アンド・マジック シリーズ', base: G + 'homm-ja/', repo: 'homm-ja', titles: [
      ['homm1/', 'ヒーローズ'], ['homm2/', 'ヒーローズ2'], ['homm3/', 'ヒーローズ3'], ['homm4/', 'ヒーローズ4'], ['homm5/', 'ヒーローズ5'], ['homm6/', 'ヒーローズ6'], ['homm7/', 'ヒーローズ7']] },
    { name: 'D&D', label: 'D&D シリーズ', base: G + 'dnd-ja/', repo: 'dnd-ja', titles: [
      ['iwdee/', 'アイスウィンド・デイル EE'], ['iwd2/', 'アイスウィンド・デイル II'], ['bgee/', 'バルダーズ・ゲート EE'], ['sod/', 'シージ・オブ・ドラゴンスピア'], ['bg2ee/', 'バルダーズ・ゲートII EE'], ['eet/', 'EET'], ['dsotsc/', 'DSotSC'], ['ntotsc/', 'NTotSC'], ['bg-weidu/', 'WeiDU の使い方（BG 統合環境）'], ['nwnee/', 'ネヴァーウィンター・ナイツ EE'], ['nwn2ee/', 'ネヴァーウィンター・ナイツ2 EE'], ['romd/', 'プール・オブ・レイディアンス'], ['eob1/', 'アイ・オブ・ザ・ビホルダー'],
      ['eob2/', 'アイ・オブ・ザ・ビホルダー II'], ['eob3/', 'アイ・オブ・ザ・ビホルダー III'], ['poolrad/', 'プール・オブ・レイディアンス（1988）'],
      ['curse/', 'カース・オブ・ジ・アジュール・ボンズ'], ['secret/', 'シークレット・オブ・ザ・シルバー・ブレイズ'],
      ['darkness/', 'プールズ・オブ・ダークネス'], ['gateway/', 'ゲートウェイ・トゥ・ザ・サヴェッジ・フロンティア'],
      ['treasures/', 'トレジャーズ・オブ・ザ・サヴェッジ・フロンティア'], ['hillsfar/', 'ヒルズファー'],
      ['champions/', 'チャンピオンズ・オブ・クリン'], ['deathknights/', 'デス・ナイツ・オブ・クリン'],
      ['darkqueen/', 'ダーク・クイーン・オブ・クリン'], ['darksun/', 'ダークサン'], ['darksun2/', 'ダークサン２'],
      ['dungeonhack/', 'ダンジョン・ハック'], ['menzoberranzan/', 'メンゾベランザン'], ['strahd/', 'ストラドズ・ポゼッション'], ['prophet/', 'ストーン・プロフェット'], ['shadowsorcerer/', 'シャドウ・ソーサラー'],
      ['dragonsofflame/', 'ドラゴンズ・オブ・フレイム'], ['heroesofthelance/', 'ヒーローズ・オブ・ザ・ランス'],
      ['warofthelance/', 'ウォー・オブ・ザ・ランス'], ['dragonshard/', 'ドラゴンシャード'], ['toee/', 'テンプル・オブ・エレメンタル・イーヴル'], ['alqadim/', 'アル・カディム ～ジーニーの呪い～'], ['demonstone/', 'デーモンストーン'], ['spelljammer/', 'スペルジャマー'], ['deathkeep/', 'デスキープ'], ['dragonstrike/', 'ドラゴンストライク'], ['fantasyempires/', 'ファンタジー・エンパイア'], ['stronghold/', 'ストロングホールド'], ['unlimited/', 'アンリミテッド・アドベンチャーズ']] },
    { name: 'ウィザードリィ', label: 'ウィザードリィ シリーズ', base: G + 'wiz-ja/', repo: 'wiz-ja', titles: [
      ['wiz6/', 'ウィザードリィ6'], ['wiz7/', 'ウィザードリィ7'], ['wiz8/', 'ウィザードリィ8']] },
    { name: 'ランズ・オブ・ロア', label: 'ランズ・オブ・ロア シリーズ', base: G + 'lol-ja/', repo: 'lol-ja', titles: [
      ['lol1/', '第1作'], ['lol2/', '第2作'], ['lol3/', '第3作']] },
    { name: 'キングズ・クエスト', label: 'キングズ・クエスト シリーズ', base: G + 'kq-ja/', repo: 'kq-ja', titles: [
      ['kq1/', '第1作'], ['kq2/', '第2作'], ['kq3/', '第3作'], ['kq4/', '第4作'], ['kq5/', '第5作'], ['kq6/', '第6作'], ['kq7/', '第7作'], ['kq8/', '第8作']] },
    { name: 'クエスト・フォー・グローリー', label: 'クエスト・フォー・グローリー シリーズ', base: G + 'qfg-ja/', repo: 'qfg-ja', titles: [
      ['qfg1/', '第1作'], ['qfg2/', '第2作'], ['qfg3/', '第3作'], ['qfg4/', '第4作'], ['qfg5/', '第5作']] },
    { name: 'アローン・イン・ザ・ダーク', label: 'アローン・イン・ザ・ダーク シリーズ', base: G + 'aitd-ja/', repo: 'aitd-ja', titles: [
      ['aitd1/', '第1作'], ['aitd2/', '第2作'], ['aitd3/', '第3作']] },
    { name: 'ジャグド・アライアンス', label: 'ジャグド・アライアンス シリーズ', base: G + 'jagged-alliance-ja/', repo: 'jagged-alliance-ja', titles: [
      ['ja1/', '第1作'], ['dg/', 'デッドリーゲーム'], ['ja2/', '第2作']] },
    { name: 'エルダースクロールズ', label: 'エルダースクロールズ シリーズ', base: G + 'tes-ja/', repo: 'tes-ja', titles: [
      ['arena/', 'アリーナ'], ['daggerfall/', 'ダガーフォール']] },
    { name: 'アルカニア', label: 'レルムズ・オブ・アルカニア シリーズ', base: G + 'arkania-ja/', repo: 'arkania-ja', titles: [
      ['roa1/', '運命の剣'], ['roa2/', 'スタートレイル']] },
    { name: 'スパイダーウェブ', label: 'スパイダーウェブ作品', base: G + 'spiderweb-ja/', repo: 'spiderweb-ja', titles: [
      [G + 'avernum-efp-jp/', 'アヴァーナム', 'avernum-efp-jp'], [G + 'avernum2-cs-jp/', 'アヴァーナム2', 'avernum2-cs-jp'],
      [G + 'avernum3-rw-jp/', 'アヴァーナム3', 'avernum3-rw-jp'], [G + 'avernum4-jp/', 'アヴァーナム4', 'avernum4-jp'],
      [G + 'avernum5-jp/', 'アヴァーナム5', 'avernum5-jp'], [G + 'avernum6-jp/', 'アヴァーナム6', 'avernum6-jp'],
      [G + 'avadon-tbf-jp/', 'アヴァドン', 'avadon-tbf-jp'], [G + 'avadon2-jp/', 'アヴァドン2', 'avadon2-jp'],
      [G + 'avadon3-tw-jp/', 'アヴァドン3', 'avadon3-tw-jp'], [G + 'geneforge1-jp/', 'ジーンフォージ1', 'geneforge1-jp'],
      [G + 'geneforge2-jp/', 'ジーンフォージ2', 'geneforge2-jp'], [G + 'geneforge3-jp/', 'ジーンフォージ3', 'geneforge3-jp'],
      [G + 'geneforge4-jp/', 'ジーンフォージ4', 'geneforge4-jp'], [G + 'geneforge5-jp/', 'ジーンフォージ5', 'geneforge5-jp'],
      [G + 'queenswish-jp/', 'クイーンズ・ウィッシュ', 'queenswish-jp'],
      [G + 'queenswish-jp/qw2/', 'クイーンズ・ウィッシュ2', 'queenswish-jp']] },
    { name: '9th Dawn', label: '9th Dawn シリーズ', base: G + '9thdawn-ja/', repo: '9thdawn-ja', titles: [
      [G + '9thDawnClassic-jpfix/', '9th Dawn Classic', '9thDawnClassic-jpfix'], [G + '9thDawnII-jpfix/', '9th Dawn II', '9thDawnII-jpfix'],
      [G + '9thDawnIII-jpfix/', '9th Dawn III', '9thDawnIII-jpfix']] },
    { name: 'X-COM', label: 'X-COM シリーズ', base: G + 'xcom-ja/', repo: 'xcom-ja', titles: [
      ['ufo/', 'UFO ディフェンス'], ['tftd/', 'テラー・フロム・ザ・ディープ'], ['apoc/', 'アポカリプス'], ['interceptor/', 'インターセプター'], ['enforcer/', 'エンフォーサー']] },
    { name: 'バック・トゥ・ザ・フューチャー', label: 'バック・トゥ・ザ・フューチャー ザ・ゲーム', base: G + 'bttf-ja/', repo: 'bttf-ja', titles: [
      ['ep1/', 'エピソード1'], ['ep2/', 'エピソード2'], ['ep3/', 'エピソード3'], ['ep4/', 'エピソード4'], ['ep5/', 'エピソード5']] },
    { name: 'ウェイストランド', label: 'ウェイストランド シリーズ', base: G + 'wasteland-series-ja/', repo: 'wasteland-series-ja', titles: [
      [G + 'wasteland-ja/', 'ウェイストランド', 'wasteland-ja'], [G + 'wasteland2-ja/', 'ウェイストランド2', 'wasteland2-ja'],
      [G + 'wasteland3-ja/', 'ウェイストランド3', 'wasteland3-ja']] },
    { name: 'ファンタジー', label: 'ファンタジー三部作', base: G + 'phantasie-ja/', repo: 'phantasie-ja', titles: [
      ['phantasie1/', 'ファンタジー'], ['phantasie2/', 'ファンタジーII'], ['phantasie3/', 'ファンタジーIII']] },
    { name: 'LEGO', label: 'LEGO シリーズ', base: G + 'lego-ja/', repo: 'lego-ja', titles: [
      ['lotr/', 'ロード・オブ・ザ・リング'], ['hp1/', 'ハリー・ポッター 第1章-4章'], ['hp2/', 'ハリー・ポッター 第5章-7章'],
      ['sw/', 'スター・ウォーズ コンプリート サーガ'], ['marvel/', 'マーベル スーパー・ヒーローズ'], ['hobbit/', 'ホビット'],
      ['bat1/', 'バットマン ザ・ビデオゲーム'], ['bat2/', 'バットマン2 DC スーパーヒーローズ'], ['bat3/', 'バットマン3 ザ・ゲーム ゴッサムから宇宙へ']] },
    { name: 'クエイク', label: 'クエイク シリーズ', base: G + 'quake-ja/', repo: 'quake-ja', titles: [
      ['quake1/', 'クエイク'],
      ['quake2/', 'クエイク II'],
      ['quake3/', 'クエイク III アリーナ']
    ] },
    { name: 'ウルフェンシュタイン', label: 'ウルフェンシュタイン シリーズ', base: G + 'wolfenstein-ja/', repo: 'wolfenstein-ja', titles: [
      ['rtcw/', 'リターン・トゥ・キャッスル・ウルフェンシュタイン'], ['realrtcw/', 'RealRTCW']] },
    { name: 'マスター・オブ・オリオン', label: 'マスター・オブ・オリオン シリーズ', base: G + 'moo-ja/', repo: 'moo-ja', titles: [
      ['moo1/', 'マスター・オブ・オリオン'], ['moo2/', 'マスター・オブ・オリオン2']] },
    { name: 'ディヴィニティ', label: 'ディヴィニティ シリーズ', base: G + 'divinity-ja/', repo: 'divinity-ja', titles: [
      [G + 'divinedivinity-ja/', 'ディヴァイン・ディヴィニティ', 'divinedivinity-ja'], [G + 'beyonddivinity-ja/', 'ビヨンド・ディヴィニティ', 'beyonddivinity-ja'], ['divinity2/', 'ディヴィニティII'], ['dragoncommander/', 'ドラゴン・コマンダー']] },
    { name: 'X', label: 'X シリーズ', base: G + 'x-ja/', repo: 'x-ja', titles: [
      ['xbtf/', 'X: ビヨンド・ザ・フロンティア'], ['xtension/', 'X-Tension'], ['x2/', 'X2: ザ・スレット'], ['x3/', 'X3: リユニオン']] },
    { name: 'スター・ウォーズ KOTOR', label: 'スター・ウォーズ ナイツ・オブ・ジ・オールド・リパブリック シリーズ', base: G + 'kotor-ja/', repo: 'kotor-ja', titles: [
      ['kotor1/', 'ナイツ・オブ・ジ・オールド・リパブリック'], ['kotor2/', 'ナイツ・オブ・ジ・オールド・リパブリック II']] },
    { name: 'Fallout', label: 'Fallout シリーズ', base: G + 'fallout-ja/', repo: 'fallout-ja', titles: [
      ['tactics/', 'Fallout Tactics'], ['shelter/', 'Fallout Shelter']] },
    { name: 'ドラゴンエイジ', label: 'ドラゴンエイジ シリーズ', base: G + 'dragonage-ja/', repo: 'dragonage-ja', titles: [
      ['origins/', 'ドラゴンエイジ：オリジンズ']] },
    { name: 'ファイブ・デーツ', label: 'ファイブ・デーツ シリーズ', base: G + 'fivedates-series-ja/', repo: 'fivedates-series-ja', titles: [
      [G + 'fivedates-ja/', 'ファイブ・デーツ', 'fivedates-ja'], [G + 'tendates-ja/', 'テン・デーツ', 'tendates-ja']] },
    { name: 'ドラッケン', label: 'ドラッケン シリーズ', base: G + 'drakkhen-series-ja/', repo: 'drakkhen-series-ja', titles: [
      [G + 'drakkhen-ja/', 'ドラッケン', 'drakkhen-ja'], [G + 'dragonview-ja/', 'ドラゴンビュー', 'dragonview-ja']] },
    { name: 'スペルフォース', label: 'スペルフォース シリーズ', base: G + 'spellforce-ja/', repo: 'spellforce-ja', titles: [
      ['sf1/', 'スペルフォース'], ['sf2/', 'スペルフォース2'], ['sf2fid/', 'スペルフォース2 フェイス・イン・デスティニー'], ['sf2dotp/', 'スペルフォース2 デーモンズ・オブ・ザ・パスト']] },
    { name: 'エスカロン', label: 'エスカロン シリーズ', base: G + 'eschalon-ja/', repo: 'eschalon-ja', titles: [
      ['book1/', 'エスカロン ブックI'], ['book2/', 'エスカロン ブックII'], ['book3/', 'エスカロン ブックIII']] },
    { name: 'シベリア', label: 'シベリア シリーズ', base: G + 'syberia-ja/', repo: 'syberia-ja', titles: [
      ['syberia1/', 'シベリア'], ['syberia2/', 'シベリア2'], ['syberia3/', 'シベリア3']] },
    { name: 'セイクリッド', label: 'セイクリッド シリーズ', base: G + 'sacred-ja/', repo: 'sacred-ja', titles: [
      ['gold/', 'セイクリッド ゴールド']] },
    { name: 'ゴシック', label: 'ゴシック シリーズ', base: G + 'gothic-ja/', repo: 'gothic-ja', titles: [
      ['gothic1/', 'ゴシック'], ['gothic2/', 'ゴシック II'], ['gothic3/', 'ゴシック 3'], ['gothic3fg/', 'ゴシック 3 フォーセイクン・ゴッズ'], ['arcania/', 'アルカニア']] },
    { name: 'トゥー・ワールド', label: 'トゥー・ワールド シリーズ', base: G + 'twoworlds-ja/', repo: 'twoworlds-ja', titles: [
      ['tw1/', 'トゥー・ワールド'], ['tw2/', 'トゥー・ワールド II']] },
    { name: 'ベトレイアル', label: 'ベトレイアル シリーズ', base: G + 'betrayal-ja/', repo: 'betrayal-ja', titles: [
      ['krondor/', 'ベトレイアル・アット・クロンドール'], ['antara/', 'ベトレイアル・イン・アンタラ'],
      [G + 'returntokrondor-ja/', 'リターン・トゥ・クロンドール', 'returntokrondor-ja']] },
    { name: 'モンキー・アイランド', label: 'モンキー・アイランド シリーズ', base: G + 'monkeyisland-ja/', repo: 'monkeyisland-ja', titles: [
      ['mi1/', 'モンキー・アイランドの秘密'], ['mi2/', 'モンキー・アイランド2 ルチャックの復讐'], ['mi3/', 'モンキー・アイランドの呪い'],
      ['mi4/', 'エスケープ・フロム・モンキー・アイランド']] },
    { name: 'ロンゲスト・ジャーニー', label: 'ロンゲスト・ジャーニー シリーズ', base: G + 'longestjourney-ja/', repo: 'longestjourney-ja', titles: [
      ['longestjourney/', 'ザ・ロンゲスト・ジャーニー'], ['dreamfall/', 'ドリームフォール'], ['chapters/', 'ドリームフォール チャプターズ']] },
    { name: 'Silent Storm', label: 'Silent Storm シリーズ', base: G + 'silentstorm-ja/', repo: 'silentstorm-ja', titles: [
      ['silentstorm/', 'Silent Storm'], ['sentinels/', 'Silent Storm: Sentinels']] },
    { name: 'ルーン', label: 'ルーン シリーズ', base: G + 'rune-ja/', repo: 'rune-ja', titles: [
      ['runeclassic/', 'ルーン クラシック']] },
    { name: 'Sniper Elite', label: 'Sniper Elite シリーズ', base: G + 'sniperelite-ja/', repo: 'sniperelite-ja', titles: [
      ['se1/', 'Sniper Elite'], ['v2/', 'Sniper Elite V2']] },
    { name: 'Battlestations', label: 'Battlestations シリーズ', base: G + 'battlestations-ja/', repo: 'battlestations-ja', titles: [
      ['midway/', 'Battlestations: Midway'], ['pacific/', 'Battlestations: Pacific']] }
  ];

  /* 単体の作品: pages はそのサイトの中のページ（あれば） */
  var SINGLES = [
    { name: 'アルカナム', base: G + 'arcanum-ja/', repo: 'arcanum-ja' },
    { name: 'バーズテイル三部作', base: G + 'bardstale-ja/', repo: 'bardstale-ja' },
    { name: 'ダンジョンロード', base: G + 'dungeonlords-ja/', repo: 'dungeonlords-ja' },
    { name: 'ウィザーズ＆ウォーリアーズ', base: G + 'wizards-warriors-ja/', repo: 'wizards-warriors-ja' },
    { name: 'アルビオン', base: G + 'albion-ja/', repo: 'albion-ja' },
    { name: 'ノックス・アーケイスト', base: G + 'nox-archaist-ja/', repo: 'nox-archaist-ja' },
    { name: 'グリモア', base: G + 'grimoire-ja/', repo: 'grimoire-ja',
      pages: [['', '日本語化パッチ'], ['wiki/', 'Wiki 翻訳'], ['wiki/all.html', '記事一覧']] },
    { name: 'デスロード・リローデッド', base: G + 'deathlord-relorded-jp/', repo: 'deathlord-relorded-jp',
      pages: [['', '日本語化パッチ'], ['guide.html', '遊び方ガイド']] },
    { name: 'ドラケンサング', base: G + 'drakensang-jp/', repo: 'drakensang-jp' },
    { name: 'ドワーフ・フォートレス', base: G + 'df-ja/', repo: 'df-ja' },
    { name: 'リターン・トゥ・カオス', base: G + 'returntochaos-ja/', repo: 'returntochaos-ja' },
    { name: 'ダンジョンズ・オブ・ドレッドモア', base: G + 'dredmor-ja/', repo: 'dredmor-ja' },
    { name: 'シャドウ・オブ・ザ・ワーム', base: G + 'shadowofthewyrm-ja/', repo: 'shadowofthewyrm-ja' },
    { name: 'ジェイド・エンパイア', base: G + 'jadeempire-ja/', repo: 'jadeempire-ja' },
    { name: 'アルファ・ケンタウリ', base: G + 'alphacentauri-ja/', repo: 'alphacentauri-ja' },
    { name: 'インキュベーション', base: G + 'incubation-ja/', repo: 'incubation-ja' },
    { name: 'ダンジョン・クロウル・ストーンスープ', base: G + 'crawl-ja/', repo: 'crawl-ja',
      pages: [['', '日本語版'], [G + 'dcss/', 'スポイラー'], [G + 'dcss/wiki/', 'Wiki 翻訳']] },
    { name: 'エメラルドウッズ', base: G + 'emeraldwoods-ja/', repo: 'emeraldwoods-ja' },
    { name: 'ヘクスプロア', base: G + 'hexplore-ja/', repo: 'hexplore-ja' },
    { name: 'IVAN（イワン）', base: G + 'ivan-ja/', repo: 'ivan-ja' },
    { name: 'Darkest Hour', base: G + 'darkesthour-ja/', repo: 'darkesthour-ja' },
    { name: 'ケイブス・オブ・カッド', base: G + 'qud-ja/', repo: 'qud-ja' },
    { name: 'ウルティマ・ラティオ・レグム', base: G + 'urr-ja/', repo: 'urr-ja' },
    { name: 'FroxComposband HD 単体版', base: G + 'frox-hd2d-solo/', repo: 'frox-hd2d-solo' },
    { name: '変愚蛮怒HD 単体版', base: G + 'hengband-hd2d-solo/', repo: 'hengband-hd2d-solo' },
    { name: 'アークス・ファタリス', base: G + 'arx-ja/', repo: 'arx-ja' },
    { name: 'ダークランズ', base: G + 'darklands-ja/', repo: 'darklands-ja' },
    { name: 'ジェッタトゥーラ', base: G + 'jettatura-ja/', repo: 'jettatura-ja' },
    { name: 'レイル・オブ・メビウス', base: G + 'railofmobius-ja/', repo: 'railofmobius-ja' },
    { name: 'カートライフ', base: G + 'cartlife-ja/', repo: 'cartlife-ja' },
    { name: 'ディンズ・カース', base: G + 'dinscurse-ja/', repo: 'dinscurse-ja' },
    { name: 'プリンス・オブ・チン', base: G + 'princeofqin-ja/', repo: 'princeofqin-ja' },
    { name: 'ザ・クエスト', base: G + 'thequest-ja/', repo: 'thequest-ja' },
    { name: 'LOOM（ルーム）', base: G + 'loom-ja/', repo: 'loom-ja' },
    { name: 'ヘルゲート：ロンドン', base: G + 'hellgate-ja/', repo: 'hellgate-ja' },
    { name: 'シルヴァー', base: G + 'silver-ja/', repo: 'silver-ja' },
    { name: 'ソーサリー！', label: 'ソーサリー！ シリーズ', base: G + 'sorcery-ja/', repo: 'sorcery-ja', titles: [
      ['part12/', 'ソーサリー！ 第1部・第2部'],
      ['part3/', 'ソーサリー！ 第3部「七匹の大蛇」'],
      ['part4/', 'ソーサリー！ 第4部「王たちの冠」']
    ] },
    { name: 'プラネッツ・エッジ', base: G + 'planetsedge-ja/', repo: 'planetsedge-ja' },
    { name: 'コマンダー・キーン', base: G + 'keen-ja/', repo: 'keen-ja' },
    { name: 'ポートロイヤル 2', base: G + 'portroyale-ja/', repo: 'portroyale-ja' },
    { name: 'デモクラシー 3', base: G + 'democracy3-ja/', repo: 'democracy3-ja' },
    { name: 'キャピタリズム 2', base: G + 'capitalism2-ja/', repo: 'capitalism2-ja' },
    /* tool: true は作品ではない道具のページ（帯では「ツール」の欄に並べる） */
    { name: 'ゲーム翻訳スキル', base: TOP + 'skills/', repo: 'jp-localization-skill', tool: true }
  ];

  /* 右ペイン「見かけた日本語化タイトル」（ほかの人の日本語化）のリンク集（どのページでも同じものを出す）
   * 1 行 1 件: { name: '表示名', url: 'https://...', note: '短い説明（なくてよい）', more: [['リンク名', 'https://...']]（なくてよい） } */
  var OTHERS = [
    { name: "War in the Pacific Admiral's Edition 日本語化", url: 'https://github.com/Yasabihhagure/war-in-the-pacific-ae-ja',
      more: [['日本語化キット', 'https://github.com/Yasabihhagure/war-in-the-pacific-ae-ja'], ['ゲーム本編', 'https://matrixgames.com/game/war-in-the-pacific-admirals-edition']] },
    { name: 'Gothic 3 日本語化パッチ', url: 'https://patch-site.spray-game.workers.dev/release?id=49' },
    { name: "The Witcher: Enhanced Edition Director's Cut 日本語化パッチ", url: 'https://patch-site.spray-game.workers.dev/release?id=51' },
    { name: 'Battle Brothers 日本語化パッチ', url: 'https://patch-site.spray-game.workers.dev/release?id=45' },
    { name: 'Dominions 6 - Rise of the Pantokrator 日本語化パッチ', url: 'https://patch-site.spray-game.workers.dev/release?id=39' },
    { name: 'Pillars of Eternity 日本語化パッチ', url: 'https://patch-site.spray-game.workers.dev/release?id=32' },
    { name: 'Divinity: Original Sin Enhanced Edition 日本語化', url: 'https://patch-site.spray-game.workers.dev/release?id=12' },
    { name: 'Divinity: Original Sin 2 - Definitive Edition 日本語化', url: 'https://patch-site.spray-game.workers.dev/release?id=33' },
    { name: 'Legend of Grimrock 日本語化パッチ', url: 'https://fugashi.net/mods/legend-of-grimrock' },
    { name: 'Legend of Grimrock 2 日本語化パッチ', url: 'https://fugashi.net/mods/legend-of-grimrock-2' },
    { name: 'Risen 日本語化MOD', url: 'https://fugashi.net/mods/risen' },
    { name: 'Underrail 日本語化MOD（試作版）', url: 'https://fugashi.net/mods/underrail' },
    { name: 'Morrowind 日本語版', url: 'https://nettoge.com/openmw-morrowind-japanese/' },
    { name: 'Caves of Qud 日本語化MOD', url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3718988020', note: 'Steam ワークショップ' },
    { name: 'Zork 1～3 日本語化', url: 'https://zenmai.pages.dev/',
      more: [['紹介記事', 'https://note.com/msonrm/n/nd0344f46b999'], ['本体', 'https://zenmai.pages.dev/']] },
    { name: 'Roadwarden 日本語化パッチ', url: 'https://fugashi.net/mods/roadwarden' },
    { name: 'Dragon Age II 日本語化MOD', url: 'https://www.nexusmods.com/dragonage2/mods/4698', note: 'Nexus Mods' },
    { name: 'Civilization III 日本語化パッチ（Steam 版）', url: 'https://github.com/tachigigas-sys/civ3-/releases/tag/v1.0.0',
      more: [['配布（GitHub）', 'https://github.com/tachigigas-sys/civ3-/releases/tag/v1.0.0'], ['紹介ポスト', 'https://x.com/sochin6/status/2098054660020130257']] },
    { name: 'Tomb Raider: Underworld 日本語化パッチ', url: 'https://github.com/I-love-rings/TombRaiderUnderworld-JP/releases/tag/v1.0.1',
      more: [['配布（GitHub）', 'https://github.com/I-love-rings/TombRaiderUnderworld-JP/releases/tag/v1.0.1'], ['紹介ポスト', 'https://x.com/Great_Dark_One/status/2132394229934747883']] },
    { name: 'Tomb Raider: The Last Revelation 日本語化パッチ', url: 'https://github.com/I-love-rings/TombRaiderTheLastRevelation-JP/releases/tag/v1.1.0',
      more: [['配布（GitHub）', 'https://github.com/I-love-rings/TombRaiderTheLastRevelation-JP/releases/tag/v1.1.0'], ['ゲーム本編（GOG）', 'https://www.gog.com/en/game/tomb_raider_the_last_revelation_chronicles'], ['紹介ポスト', 'https://x.com/Great_Dark_One/status/2131608488636035423']] },
    { name: 'Tomb Raider: Anniversary 日本語化パッチ', url: 'https://github.com/I-love-rings/TombRaiderAnniversary-JP/releases/tag/v1.0.0',
      more: [['配布（GitHub）', 'https://github.com/I-love-rings/TombRaiderAnniversary-JP/releases/tag/v1.0.0'], ['ゲーム本編（Steam）', 'https://store.steampowered.com/app/8000/Tomb_Raider_Anniversary/'], ['紹介ポスト', 'https://x.com/Great_Dark_One/status/2131578785267122368']] },
    { name: 'Tomb Raider: Legend 日本語化パッチ', url: 'https://github.com/I-love-rings/TombRaiderLegend-JP/releases/tag/v1.0.0',
      more: [['配布（GitHub）', 'https://github.com/I-love-rings/TombRaiderLegend-JP/releases/tag/v1.0.0'], ['ゲーム本編（GOG）', 'https://www.gog.com/en/game/tomb_raider_legend'], ['紹介ポスト', 'https://x.com/Great_Dark_One/status/2131581792247562670']] },
    { name: 'SpellForce 3 日本語化MOD 完全版 FINAL 1.1', url: 'https://www.mediafire.com/file/aqi75prnh9l5vrd/SpellForce_3_%E6%97%A5%E6%9C%AC%E8%AA%9E%E5%8C%96MOD%E5%AE%8C%E5%85%A8%E7%89%88FINAL1.1.7z/file',
      more: [['配布（MediaFire）', 'https://www.mediafire.com/file/aqi75prnh9l5vrd/SpellForce_3_%E6%97%A5%E6%9C%AC%E8%AA%9E%E5%8C%96MOD%E5%AE%8C%E5%85%A8%E7%89%88FINAL1.1.7z/file'], ['ゲーム本編（Steam）', 'https://store.steampowered.com/bundle/11162/SpellForce_3_Loyalty_Pack/'], ['紹介ポスト', 'https://x.com/GutsOsomatu/status/2132621452910436572']] }
  ];

  function abs(base, u) { return /^https?:/.test(u) ? u : base + u; }
  function path(u) {
    var p = u.replace(/^https?:\/\/[^\/]+/, '').replace(/[?#].*$/, '').replace(/index\.html?$/, '');
    try { p = decodeURI(p); } catch (e) {}
    return p.toLowerCase();
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function a(href, text, cls) {
    return '<a href="' + esc(href) + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(text) + '</a>';
  }

  /* 今のページがどこに当たるか（いちばん長く一致するアドレス） */
  var here = path(location.href), best = null, bestLen = -1;
  function consider(u, info) {
    var p = path(u);
    var ok = p.charAt(p.length - 1) === '/' ? here.indexOf(p) === 0 : here === p;
    if (ok && p.length > bestLen) { best = info; bestLen = p.length; }
  }
  consider(TOP, { kind: 'top' });
  SERIES.forEach(function (s) {
    consider(s.base, { kind: 'series', s: s, t: null });
    s.titles.forEach(function (t) { consider(abs(s.base, t[0]), { kind: 'series', s: s, t: t }); });
  });
  SINGLES.forEach(function (x) {
    consider(x.base, { kind: 'single', x: x, p: null });
    (x.pages || []).forEach(function (pg) { consider(x.base + pg[0], { kind: 'single', x: x, p: pg }); });
  });
  if (!best) best = { kind: 'top' };

  var h = '<a class="jpn-home" href="' + TOP + '">日本語化プロジェクト</a>';
  if (best.kind === 'series') {
    var s = best.s;
    h += '<span class="jpn-sep">›</span>' + a(s.base, s.label, 'jpn-brand');
    h += '<nav class="jpn-nav">' + a(s.base, '作品一覧', best.t ? '' : 'here');
    s.titles.forEach(function (t) { h += a(abs(s.base, t[0]), t[1], best.t === t ? 'here' : ''); });
    h += a('https://github.com/higesho/' + s.repo, 'GitHub', 'jpn-gh') + '</nav>';
  } else {
    if (best.kind === 'single') {
      var x = best.x;
      h += '<span class="jpn-sep">›</span>' + a(x.base, x.name, 'jpn-brand');
      h += '<nav class="jpn-nav">';
      (x.pages || []).forEach(function (pg) {
        var on = best.p === pg || (!best.p && pg[0] === '');
        h += a(x.base + pg[0], pg[1], on ? 'here' : '');
      });
      h += a('https://github.com/higesho/' + x.repo, 'GitHub', 'jpn-gh') + '</nav>';
    }
    /* トップと単体の作品: すべてのシリーズと（自分以外の）単体の作品 */
    h += '<nav class="jpn-nav jpn-others"><span class="jpn-label">シリーズ</span>';
    SERIES.forEach(function (s) { h += a(s.base, s.name, 'jpn-other'); });
    h += '<span class="jpn-label">単体</span>';
    SINGLES.forEach(function (x) { if (!x.tool && (!best.x || best.x !== x)) h += a(x.base, x.name, 'jpn-other'); });
    var tools = '';
    SINGLES.forEach(function (x) { if (x.tool && (!best.x || best.x !== x)) tools += a(x.base, x.name, 'jpn-other'); });
    if (tools) h += '<span class="jpn-label">ツール</span>' + tools;
    h += '</nav>';
  }

  var css =
    '.jpn{display:block;margin:0;background:#000;border-bottom:2px solid #3a3aff;color:#e8e8f0;' +
    'font-family:"Hiragino Kaku Gothic ProN","Hiragino Sans","Yu Gothic UI","Meiryo",sans-serif;font-size:15px;line-height:1.6;text-align:left}' +
    '.jpn *{box-sizing:border-box}' +
    '.jpn .jpn-band{max-width:1040px;margin:0 auto;padding:10px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 18px}' +
    '.jpn a{text-decoration:none;background:none;border:0}' +
    '.jpn .jpn-home{color:#a0a0b8;font-size:13px;letter-spacing:.03em}' +
    '.jpn .jpn-home:hover{color:#fff}' +
    '.jpn .jpn-sep{color:#55557a;margin:0 -10px}' +
    '.jpn .jpn-brand{color:#55ffff;font-weight:bold;font-size:17px;letter-spacing:.05em}' +
    '.jpn .jpn-brand:hover{color:#fff}' +
    '.jpn .jpn-nav{display:flex;flex-wrap:wrap;align-items:center;gap:4px 16px;margin:0;padding:0}' +
    '.jpn .jpn-nav a{color:#a0a0b8}' +
    '.jpn .jpn-nav a:hover,.jpn .jpn-nav a.here{color:#e8e8f0}' +
    '.jpn .jpn-nav a.here{box-shadow:inset 0 -2px 0 #55ffff}' +
    '.jpn .jpn-nav a.jpn-gh{color:#7a7a96}' +
    '.jpn .jpn-others{flex-basis:100%;gap:4px 14px;font-size:14px}' +
    '.jpn .jpn-nav a.jpn-other{color:#ffd75a;opacity:.85}' +
    '.jpn .jpn-nav a.jpn-other:hover{opacity:1;color:#fff}' +
    '.jpn .jpn-label{color:#6a6a88;font-size:12px;border:1px solid #2a2a5a;border-radius:3px;padding:0 6px}' +
    /* 3 ペイン: 左（上の帯をそのまま縦にしたもの）・中央（各ページの中身）・右（見かけた日本語化タイトル）
     * スマホ幅では上の帯は上のまま、右ペインは中身の下に並べる */
    'body.jpn3{display:grid;grid-template-columns:minmax(0,1fr);margin:0}' +
    'body.jpn3>*{min-width:0}' +
    'body.jpn3>.jpn-side{order:1}' +
    '.jpn-side{display:block;margin:0;background:#0b0b12;color:#e8e8f0;border-top:2px solid #2a2a5a;' +
    'font-family:"Hiragino Kaku Gothic ProN","Hiragino Sans","Yu Gothic UI","Meiryo",sans-serif;font-size:14px;line-height:1.6;text-align:left}' +
    '.jpn-side *{box-sizing:border-box}' +
    '.jpn-side .jpn-pane{padding:16px}' +
    '.jpn-side .jpn-ptitle{margin:0 0 10px;padding:0 0 6px;border-bottom:1px solid #2a2a5a;color:#55ffff;font-weight:bold;font-size:15px;letter-spacing:.05em}' +
    '.jpn-side ul{list-style:none;margin:0;padding:0}' +
    '.jpn-side li{margin:0 0 10px;padding:0;list-style:none}' +
    '.jpn-side li::before{content:none}' +
    '.jpn-side a{color:#ffd75a;text-decoration:none;background:none;border:0}' +
    '.jpn-side a:hover{color:#fff}' +
    '.jpn-side .jpn-note{display:block;color:#a0a0b8;font-size:12px}' +
    '.jpn-side .jpn-more{display:flex;flex-wrap:wrap;gap:0 12px;font-size:12px}' +
    '.jpn-side .jpn-more a{color:#a0a0b8}' +
    '.jpn-side .jpn-more a:hover{color:#fff}' +
    '.jpn-side .jpn-none{margin:0;color:#6a6a88;font-size:13px}' +
    '@media (min-width:960px){' +
    'body.jpn3{grid-template-columns:240px minmax(0,1fr) 260px}' +
    'body.jpn3>*{grid-column:2}' +
    'body.jpn3>.jpn{grid-column:1;grid-row:1/span 300;border-bottom:0;border-right:2px solid #3a3aff}' +
    'body.jpn3>.jpn-right{grid-column:3;grid-row:1/span 300;border-top:0;border-left:1px solid #2a2a5a}' +
    'body.jpn3 .jpn .jpn-band,.jpn-side .jpn-pane{position:sticky;top:0;max-height:100vh;overflow:auto;scrollbar-width:thin;scrollbar-color:#2a2a5a transparent}' +
    'body.jpn3 .jpn .jpn-band{display:block;max-width:none;margin:0;padding:16px}' +
    'body.jpn3 .jpn .jpn-home{display:block}' +
    'body.jpn3 .jpn .jpn-sep{display:none}' +
    'body.jpn3 .jpn .jpn-brand{display:block;margin:2px 0 12px;line-height:1.4}' +
    'body.jpn3 .jpn .jpn-nav{flex-direction:column;align-items:flex-start;gap:4px;font-size:14px;line-height:1.45}' +
    'body.jpn3 .jpn .jpn-nav+.jpn-nav{margin-top:14px;padding-top:12px;border-top:1px solid #2a2a5a}' +
    'body.jpn3 .jpn .jpn-label{margin:6px 0 2px}' +
    'body.jpn3 .jpn .jpn-label:first-child{margin-top:0}' +
    /* MediaWiki（Vector）を写したページ（グリモア Wiki など）: 上のタブと左メニューを中央の中に収める */
    'body.jpn3 #mw-head{left:240px;right:260px;width:auto}' +
    'body.jpn3 #mw-panel{left:240px}' +
    '}';
  if (!document.getElementById('jpn-style')) {
    var st = document.createElement('style');
    st.id = 'jpn-style';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }
  var el = document.getElementById('jpn');
  if (!el) {
    el = document.createElement('header');
    el.id = 'jpn';
    document.body.insertBefore(el, document.body.firstChild);
  }
  el.className = 'jpn';
  el.innerHTML = '<div class="jpn-band">' + h + '</div>';

  /* 3 ペイン。PC 幅では上の帯がそのまま左ペインになり、右に「見かけた日本語化タイトル」を出す。
   * 中央は各ページの中身そのまま（ページは書き換えない）。 */
  if (el.parentNode === document.body && !document.getElementById('jpn-right')) {
    var r = '<div class="jpn-pane"><div class="jpn-ptitle">見かけた日本語化タイトル</div>';
    if (OTHERS.length) {
      r += '<ul>';
      OTHERS.forEach(function (o) {
        r += '<li>' + a(o.url, o.name);
        if (o.note) r += '<span class="jpn-note">' + esc(o.note) + '</span>';
        if (o.more) {
          r += '<span class="jpn-more">';
          o.more.forEach(function (m) { r += a(m[1], m[0]); });
          r += '</span>';
        }
        r += '</li>';
      });
      r += '</ul>';
    } else {
      r += '<p class="jpn-none">準備中</p>';
    }
    r += '</div>';
    var right = document.createElement('aside');
    right.id = 'jpn-right';
    right.className = 'jpn-side jpn-right';
    right.setAttribute('aria-label', '見かけた日本語化タイトル');
    right.innerHTML = r;

    document.body.insertBefore(right, el.nextSibling);
    document.body.classList.add('jpn3');
  }
})();
