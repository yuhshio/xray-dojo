/* ステージ：脊椎① 頸椎・胸腰椎（v0.5） */
Object.assign(IMG,{"sp-c-ap": {"src": "images/sp/sp-c-ap.jpg", "title": "Cervical Xray AP View.jpg", "by": "Stillwaterising", "lic": "CC0", "url": "https://commons.wikimedia.org/wiki/File:Cervical_Xray_AP_View.jpg", "note": "37歳男性。頸部外傷を繰り返し、手術前の不安定性評価。開口位を含む頸椎正面（歯科インプラントあり）。（出典の説明より）"}, "sp-c-lat": {"src": "images/sp/sp-c-lat.jpg", "title": "Cervical Xray Lateral View.jpg", "by": "Stillwaterising", "lic": "CC0", "url": "https://commons.wikimedia.org/wiki/File:Cervical_Xray_Lateral_View.jpg", "note": "同じ患者の頸椎側面。（出典の説明より）"}, "sp-c-normal": {"src": "images/sp/sp-c-normal.jpg", "title": "X-ray of the cervical spine of a 20 year old male - lateral.jpg", "by": "Staff at the Department of Radiology, UC San Diego Health.", "lic": "Public domain", "url": "https://commons.wikimedia.org/wiki/File:X-ray_of_the_cervical_spine_of_a_20_year_old_male_-_lateral.jpg", "note": "20歳男性の正常な頸椎側面。（出典の説明より）"}, "sp-c-normal2": {"src": "images/sp/sp-c-normal2.jpg", "title": "X-ray of the cervical spine of an 20 year old male - lateral, case 2.jpg", "by": "Staff at the Department of Radiology, UC San Diego Health.", "lic": "Public domain", "url": "https://commons.wikimedia.org/wiki/File:X-ray_of_the_cervical_spine_of_an_20_year_old_male_-_lateral,_case_2.jpg", "note": "20歳男性の正常な頸椎側面（別の症例）。（出典の説明より）"}, "sp-hangman": {"src": "images/sp/sp-hangman.jpg", "title": "Hangman's fracture.JPG", "by": "Lucien Monfils", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Hangman%27s_fracture.JPG", "note": "Hangman骨折（左：注釈なし、右：注釈つき）。C2（赤）がC3（青）に対して前方へずれている。（出典の説明より）"}, "sp-jeff": {"src": "images/sp/sp-jeff.png", "title": "JeffersonBurstandC2Ondont.png", "by": "James Heilman, MD", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:JeffersonBurstandC2Ondont.png", "note": "出典の説明では「C2のJefferson破裂骨折と歯突起骨折」（Jefferson骨折は本来C1の破裂骨折を指す）。頸椎側面。（出典の説明より）"}, "sp-jeff-annot": {"src": "images/sp/sp-jeff-annot.png", "title": "JeffersonBurstandT2OndontMark.png", "by": "James Heilman, MD", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:JeffersonBurstandT2OndontMark.png", "note": "同じ画像の注釈つき版。（出典の説明より）"}, "sp-spondy": {"src": "images/sp/sp-spondy.png", "title": "SpondyloL5S1.png", "by": "James Heilman, MD", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:SpondyloL5S1.png", "note": "L5/S1の脊椎すべり症。（出典の説明より）"}, "sp-spondy-annot": {"src": "images/sp/sp-spondy-annot.png", "title": "SpondyloL5S1Mark.png", "by": "James Heilman, MD", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:SpondyloL5S1Mark.png", "note": "同じ画像の注釈つき版。（出典の説明より）"}, "sp-spondy57": {"src": "images/sp/sp-spondy57.jpg", "title": "Spondylolisthesis vera 57M - CR seitlich - 001.jpg", "by": "Hellerhoff", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Spondylolisthesis_vera_57M_-_CR_seitlich_-_001.jpg", "note": "真性すべり症（分離すべり症）。棘突起の後縁にはっきりした段差。（出典の説明より）"}, "sp-spondy57-annot": {"src": "images/sp/sp-spondy57-annot.jpg", "title": "Spondylolisthesis vera 57M - CR seitlich - 001 - Annotation.jpg", "by": "Hellerhoff", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Spondylolisthesis_vera_57M_-_CR_seitlich_-_001_-_Annotation.jpg", "note": "同じ画像の注釈つき版。（出典の説明より）"}, "sp-spondy3": {"src": "images/sp/sp-spondy3.jpg", "title": "SpondylolisthesisL5S1.jpg", "by": "Lucien Monfils", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:SpondylolisthesisL5S1.jpg", "note": "腰椎側面のL5-S1すべり症（矢印は出典の注釈）。（出典の説明より）"}, "sp-flexion": {"src": "images/sp/sp-flexion.jpg", "title": "X-ray of cervical spondylosis.jpg", "by": "Stillwaterising, crop by Mikael Häggström", "lic": "CC0", "url": "https://commons.wikimedia.org/wiki/File:X-ray_of_cervical_spondylosis.jpg", "note": "同じ患者の頸椎前屈位。（出典の説明より）"}});
(function(){
const LT=(id,lv,img,reveal,q,c,a,e)=>({id,lv,img,reveal,q,c,a,e});
STAGES.push({
id:"spine1", region:"脊椎", levels:[1,2,3,4,5], title:"脊椎① 頸椎の外傷・胸腰椎・すべり症",
lead:"脊椎は大量の公開画像データセットがないため、画像の4択と知識問題で反復します（反復ドリル（4択）を使ってください）。頸椎側面の「範囲・配列の線・椎前軟部組織」を毎回同じ順番で見る練習が中心です。",
quiz:[
 {id:"s01",lv:1,q:"頸椎側面像で必ず写っていなければならない範囲は？",c:["頭蓋底からC7とT1の椎体の境目まで","C1〜C5まで","C3〜C7まで","後頭骨だけ"],a:0,e:"C7〜T1は肩と重なって見えないことが多いが、外傷の見落としが多い場所。見えなければ両腕を下に引く・CTを検討する。"},
 {id:"s02",lv:2,q:"頸椎側面像で配列を確認する3本（4本）の線は？",c:["椎体の前縁・椎体の後縁・椎弓板の前縁（棘突起の先端を結ぶ線）","気管の前縁と後縁","下顎骨の下縁","鎖骨の上縁"],a:0,e:"前縦線・後縦線・棘突起椎弓線がなめらかな弧を描くか。段差があれば脱臼や骨折を疑う。"},
 {id:"s03",lv:2,q:"外傷で頸椎の正面・側面に加えて撮ることがあり、歯突起（C2）とC1の外側塊を見る撮影は？",c:["開口位","スイマーズ撮影","斜位","屈曲位"],a:0,e:"口を開けて撮るとC1とC2が歯に重ならずに見える。C1の外側塊がC2より外へずれていればJefferson骨折を疑う。現在は外傷の頸椎評価ではCTを優先する施設が多い。"},
 {id:"s04",lv:3,q:"頸椎側面像で、C2の前方の椎前軟部組織の厚さの目安は？",c:["約7mm以下","約2cm以下","約3cm以下","約1mm以下"],a:0,e:"C2レベル約7mm以下、C6レベル約2cm（22mm）以下が目安。腫れていれば骨折線が見えなくても損傷を疑う。"},
 {id:"s05",lv:3,q:"Hangman骨折とは？",c:["C2の両側の椎弓根（関節突起間部）の骨折","C1の破裂骨折","歯突起の骨折","C7の棘突起骨折"],a:0,e:"過伸展で起こる。C2がC3に対して前方へずれることがある。C1の破裂骨折はJefferson骨折、C7・T1の棘突起の裂離はclay shoveler骨折。"},
 {id:"s06",lv:4,q:"頸椎損傷を疑う外傷患者の撮影で、技師が守るべきことは？",c:["頸椎カラーを外さず、首を動かさずに撮る（体位変換は医師・複数人で）","きれいに撮るためにカラーを外す","首を曲げた側面を撮る","患者に自分で首を動かしてもらう"],a:0,e:"不安定な損傷では首を動かすと脊髄損傷を起こしうる。屈曲・伸展の撮影は医師の判断なしに行わない。"},
 {id:"s07",lv:2,q:"骨粗しょう症の高齢者が尻もちをついて腰が痛い。多い骨折は？",c:["胸腰椎移行部（T11〜L2付近）の椎体圧迫骨折","頸椎の脱臼","仙骨の破裂骨折だけ","棘突起骨折"],a:0,e:"胸腰椎移行部は動きの多い部分と少ない部分の境目で骨折しやすい。軽い外傷や外傷なしでも起こる。"},
 {id:"s08",lv:3,q:"椎体圧迫骨折の側面像の所見は？",c:["椎体の高さが減り、くさび状（前方が低い）や扁平になる","椎間板が広くなる","棘突起が長くなる","椎体が大きくなる"],a:0,e:"隣の椎体と比べて高さを見る。新しい骨折か古い骨折かは単純X線では分かりにくく、MRIで判断する。"},
 {id:"s09",lv:4,q:"椎体の圧迫骨折と破裂骨折の違いで、最も大事なのは？",c:["破裂骨折は椎体の後壁が壊れ、骨片が脊柱管に入って神経を圧迫しうる","破裂骨折の方が軽い","圧迫骨折は必ず手術","違いはない"],a:0,e:"正面像で左右の椎弓根の間隔が広がる、側面で後壁が後ろへ膨らむ、が破裂骨折の手がかり。CTで評価する。"},
 {id:"s10",lv:4,q:"シートベルト（腰ベルト）をした交通事故で、胸腰椎に水平に走る骨折がある。名前と合併しやすい損傷は？",c:["Chance骨折。腸管・腸間膜など腹部臓器の損傷","Jefferson骨折。頭部外傷","Hangman骨折。顔面骨折","圧迫骨折。足の骨折"],a:0,e:"腰ベルトを支点に体が前へ曲がり、椎体から後方要素まで水平に裂ける。腹部臓器損傷を伴いやすい。"},
 {id:"s11",lv:2,q:"腰椎の斜位で見える「スコッチテリア（犬）」の首にあたる部分は？",c:["関節突起間部（pars interarticularis）","椎弓根","棘突起","横突起"],a:0,e:"犬の首に「首輪」のような線があれば関節突起間部の分離（分離症）。犬の目＝椎弓根、耳＝上関節突起、前脚＝下関節突起。"},
 {id:"s12",lv:2,q:"脊椎すべり症の重症度（Meyerding分類）は何で決める？",c:["上の椎体が下の椎体に対して前方へずれた割合（25%ごと）","椎間板の高さ","椎体の大きさ","側弯の角度"],a:0,e:"I度：25%未満、II度：25〜50%、III度：50〜75%、IV度：75%以上。L5/S1とL4/5に多い。"},
 {id:"s13",lv:3,q:"分離すべり症と変性すべり症の違いは？",c:["分離すべり症は関節突起間部の分離による（L5/S1、若年に多い）、変性すべり症は椎間関節の変性による（L4/5、高齢女性に多い）","違いはない","分離すべり症は高齢者だけ","変性すべり症は小児に多い"],a:0,e:"分離すべり症では棘突起は残り、椎体だけ前へ出る。変性すべり症では後方要素も一緒にずれる。"},
 {id:"s14",lv:3,q:"側弯症のCobb角の測り方は？",c:["弯曲の上端と下端で最も傾いた椎体の終板に引いた線のなす角","棘突起を結ぶ線の長さ","肩の高さの差","骨盤の傾き"],a:0,e:"立位の全脊椎正面で測る。おおむね10°以上を側弯症とする。成長期は経過観察の撮影が多く、被ばく低減（PA撮影・防護）に配慮する。"},
 {id:"s15",lv:4,q:"高所から墜落して両側の踵骨骨折がある。脊椎で特に確認すべき部位は？",c:["胸腰椎移行部（破裂骨折・圧迫骨折）","頸椎だけ","尾骨だけ","仙腸関節だけ"],a:0,e:"かかとからの外力が脊椎に伝わる。踵骨骨折を見たら脊椎を、脊椎骨折を見たら踵骨を確認する。"},
 {id:"s16",lv:4,q:"1か所の脊椎骨折を見つけた外傷患者。次にすることは？",c:["離れた部位（別の高さ）の脊椎骨折がないか全脊椎を確認する","読影を終える","同じ椎体だけ拡大して見る","撮り直す"],a:0,e:"脊椎骨折の一定の割合で、離れた高さに別の骨折がある。満足して探すのをやめない（satisfaction of search）。"},
 {id:"s17",lv:5,q:"頸椎側面像でC7まで写らず、外傷機転が強い。医師への助言として妥当なのは？",c:["「C7/T1が評価できていません。CTが必要です」と伝える","写っている範囲で異常なしと報告する","首を下に引っ張って撮り直す（独断で）","評価不要"],a:0,e:"評価できていない範囲をはっきり伝えることが安全につながる。外傷の頸椎はCTが標準の施設が多い。"},
 {id:"s18",lv:5,q:"高齢者の椎体圧迫骨折で、骨の溶けたような破壊や椎弓根の消失（片方の目がない）が見られる。助言として妥当なのは？",c:["骨粗しょう症だけでなく、転移性骨腫瘍などの病的骨折の可能性も伝え、MRIなどの精査を提案できる","骨粗しょう症と断定する","経過観察でよいと伝える","手術を勧める"],a:0,e:"正面像で椎弓根が片方消えている（winking owl sign）のは転移の手がかり。判断は医師。"},
 {id:"s19",lv:1,q:"腰椎の標準的な撮影方向は？",c:["正面と側面（必要に応じて斜位・機能撮影）","側面だけ","斜位だけ","軸位"],a:0,e:"斜位は分離症、前屈・後屈の機能撮影は不安定性の評価に使う。"},
 {id:"s20",lv:3,q:"頸椎の側面で、C1の前弓と歯突起の間（環椎歯突起間距離：ADI）の正常の目安は（成人）？",c:["約3mm以下","約1cm以上","約2cm","0mm"],a:0,e:"成人約3mm以下、小児約5mm以下が目安。広がっていれば横靱帯の損傷や関節リウマチによる環軸椎亜脱臼を考える。"}
].concat([
 LT("s41",1,"sp-c-normal",null,"20歳男性の頸椎側面。正常かどうかを判断するために最初に確認することは？",["C7〜T1まで写っているか（範囲）","歯の本数","下顎の形","気管の太さだけ"],0,"出典の説明より：正常な頸椎側面。まず範囲、次に配列の線、椎前軟部組織、椎体・棘突起の順に見る。"),
 LT("s42",2,"sp-c-normal2",null,"正常な頸椎側面。配列の確認で、なめらかな弧を描くべき線は？",["椎体の前縁・後縁・棘突起椎弓線","下顎骨の下縁","鎖骨","気管"],0,"出典の説明より：正常例。3本の線がなめらかにつながっている。"),
 LT("s43",4,"sp-hangman",null,"頸椎側面（左：注釈なし、右：注釈つき）。所見は？",["Hangman骨折（C2がC3に対して前方へずれる）","正常","Jefferson骨折","圧迫骨折"],0,"出典の説明より：C2（赤）がC3（青）に対して前方へずれている。"),
 LT("s44",5,"sp-jeff","sp-jeff-annot","頸椎側面。所見として正しいのは？",["上位頸椎（環軸椎）の骨折＝歯突起骨折を含む","正常","腰椎すべり症","圧迫骨折"],0,"出典の説明では「C2のJefferson破裂骨折と歯突起骨折」（Jefferson骨折は本来C1の破裂骨折）。上位頸椎は側面と開口位、最終的にはCTで評価する。"),
 LT("s45",2,"sp-c-ap",null,"37歳男性の頸椎正面（開口位を含む）。開口位で主に評価するのは？",["C1（環椎）の外側塊とC2（歯突起）の関係","腰椎","肋骨","鎖骨"],0,"出典の説明より：頸部外傷を繰り返した患者の手術前評価。歯科インプラントも写っている。"),
 LT("s46",3,"sp-flexion",null,"同じ患者の頸椎前屈位。機能撮影（前屈・後屈）の目的は？",["椎体間の不安定性（ずれの増加）の評価","骨密度の測定","骨折線の確認","気道の評価"],0,"出典の説明より：手術前の不安定性評価の一部。急性外傷では医師の判断なしに行わない。"),
 LT("s47",2,"sp-spondy","sp-spondy-annot","腰椎側面。所見は？",["L5/S1の脊椎すべり症","圧迫骨折","正常","側弯症"],0,"出典の説明より。上の椎体が下の椎体に対して前方へずれた割合で重症度を分ける。"),
 LT("s48",3,"sp-spondy57","sp-spondy57-annot","腰椎側面。棘突起の後縁に段差がある。考えるのは？",["真性すべり症（分離すべり症）","変性すべり症","正常","圧迫骨折"],0,"出典の説明より。分離すべり症では椎体と上関節突起だけが前へ出るため、棘突起の並びに段差が出る（変性すべり症とは段差の位置が違う）。"),
 LT("s49",2,"sp-spondy3",null,"腰椎側面（矢印は出典の注釈）。所見は？",["L5-S1すべり症","L1圧迫骨折","正常","椎間板の石灰化"],0,"出典の説明より。")
]),
tap:[],
cases:[
 {id:"s_c1",lv:4,title:"交通事故の35歳男性（救命救急センター）",steps:[
  {t:"info",text:"【状況】乗用車の正面衝突。頸部痛あり。頸椎カラー装着で搬送。\n【オーダー】頸椎側面（ポータブル）",vitals:"BP 126/78  HR 96  四肢のしびれなし"},
  {t:"mcq",q:"撮影で守るべきことは？",c:["カラーを外さず、首を動かさずに撮る。体位変換は医師の指示のもと複数人で","カラーを外して正しい側面を撮る","首を曲げて撮る","患者に首を動かしてもらう"],a:0,e:"不安定な損傷では首を動かすと脊髄損傷を起こしうる。"},
  {t:"mcq",img:"sp-hangman",q:"撮影できた画像です（右は注釈つき）。所見は？",c:["Hangman骨折（C2の前方へのずれ）","正常","Jefferson骨折","下位頸椎の脱臼"],a:0,e:"出典の説明より。過伸展で起こる。"},
  {t:"mcq",q:"報告として最も良いのは？",c:["「C2がC3に対して前方へずれています。Hangman骨折を疑います。この画像でどこまで評価できたか（C7/T1まで写っているか）も合わせてお伝えします」","「骨は大丈夫そうです」","「レポートを見てください」","「首を動かしてもう1枚撮ります」"],a:0,e:"所見と、評価できた範囲をセットで伝える。外傷の頸椎はCTが標準の施設が多い。"}
 ]},
 {id:"s_c2",lv:3,title:"尻もちをついた80歳女性（外来）",steps:[
  {t:"info",text:"【主訴】自宅で尻もちをついてから腰が痛い。骨粗しょう症で治療中。\n【オーダー】胸腰椎2方向",vitals:"特記なし"},
  {t:"mcq",q:"最も疑う骨折と好発部位は？",c:["胸腰椎移行部（T11〜L2）の椎体圧迫骨折","頸椎の脱臼","尾骨だけ","肋骨"],a:0,e:"動きの多い部分と少ない部分の境目で骨折しやすい。"},
  {t:"mcq",q:"側面像で見るべきことは？",c:["隣の椎体と比べた高さの減少（くさび状・扁平化）と、椎体の後壁が後ろへ膨らんでいないか","棘突起の長さ","肋骨の本数","大動脈の石灰化だけ"],a:0,e:"後壁の破綻があれば破裂骨折＝神経圧迫の危険。"},
  {t:"mcq",q:"医師への助言として妥当なのは？",c:["「L1の高さが減っています。新しい骨折か古い骨折かは単純X線では分からないので、MRIが役立ちます」","「骨折です。手術が必要です」","「異常なし」","「骨密度が低いです」とだけ伝える"],a:0,e:"新旧の判断はMRI。椎弓根の消失など病的骨折を疑う所見があれば、それも伝える。"}
 ]}
],
slides:[
 {img:"sp-c-normal",text:"頸椎側面は毎回同じ順番で見ます。①範囲：C7〜T1まで写っているか。②配列：椎体の前縁・後縁・棘突起椎弓線がなめらかか。③椎前軟部組織：C2で約7mm以下、C6で約2cm以下。④椎体・椎弓・棘突起。",shapes:[]},
 {img:"sp-hangman",text:"Hangman骨折はC2の両側の椎弓根の骨折で、C2がC3に対して前へずれます（右は注釈つき：赤がC2、青がC3）。過伸展の外傷で起こります。",shapes:[]},
 {img:"sp-c-ap",text:"開口位ではC1の外側塊とC2の歯突起の関係を見ます。外側塊がC2より外へはみ出していればJefferson骨折（C1の破裂骨折）を疑います。この患者は手術前の評価で、歯科インプラントが写っています。",shapes:[]},
 {img:"sp-spondy57-annot",text:"脊椎すべり症。上の椎体が前へずれた割合で重症度を分けます（Meyerding分類）。分離すべり症（L5/S1・若年）と変性すべり症（L4/5・高齢女性）では、棘突起の段差の位置が違います。",shapes:[]}
]
});
})();
