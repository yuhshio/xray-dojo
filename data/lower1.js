/* ステージ：下肢① 足関節・足・膝（v0.5） */
Object.assign(IMG,{"lo-bimall": {"src": "images/lo/lo-bimall.jpg", "title": "X-ray of bimalleolar fracture.jpg", "by": "Article authors: Nazzar Tellisi, I S Abdulkareem, P G Gianno", "lic": "CC BY 4.0", "url": "https://commons.wikimedia.org/wiki/File:X-ray_of_bimalleolar_fracture.jpg", "note": "両果骨折（正面）。（出典の説明より）"}, "lo-bimall-legend": {"src": "images/lo/lo-bimall-legend.jpg", "title": "Bimalleolar fracture legend.jpg", "by": "Steven Fruitsmaak", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Bimalleolar_fracture_legend.jpg", "note": "両果骨折と右足関節脱臼（1＝腓骨、2＝脛骨、矢印＝内果、矢頭＝外果の骨片）。（出典の説明より）"}, "lo-lisfranc": {"src": "images/lo/lo-lisfranc.jpg", "title": "Lisfranc-Luxationsfraktur 55M - CR seitlich und CT sagittal - 001.jpg", "by": "Hellerhoff", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Lisfranc-Luxationsfraktur_55M_-_CR_seitlich_und_CT_sagittal_-_001.jpg", "note": "Lisfranc脱臼骨折（上：CT矢状断、下：単純X線側面）。中足骨と足根骨の段差。（出典の説明より）"}, "lo-lisfranc-annot": {"src": "images/lo/lo-lisfranc-annot.jpg", "title": "Lisfranc-Luxationsfraktur 55M - CR seitlich und CT sagittal - 001 - Annotation.jpg", "by": "Hellerhoff", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Lisfranc-Luxationsfraktur_55M_-_CR_seitlich_und_CT_sagittal_-_001_-_Annotation.jpg", "note": "同じ画像の注釈つき版。（出典の説明より）"}, "lo-patella-long": {"src": "images/lo/lo-patella-long.jpg", "title": "Patellafraktur laengs.jpg", "by": "Hellerhoff", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Patellafraktur_laengs.jpg", "note": "膝蓋骨の縦骨折（正面と軸位）。（出典の説明より）"}, "lo-calc-annot": {"src": "images/lo/lo-calc-annot.png", "title": "CalFrac.png", "by": "James Heilman, MD", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:CalFrac.png", "note": "踵骨骨折（注釈つき）。（出典の説明より）"}, "lo-bohler": {"src": "images/lo/lo-bohler.jpg", "title": "Bohler's angle.jpg", "by": "Gilo1969", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Bohler%27s_angle.jpg", "note": "正常と骨折の踵骨のBöhler角。（出典の説明より）"}, "lo-calc2": {"src": "images/lo/lo-calc2.jpg", "title": "Calcaneus Fracture.jpg", "by": "Jojo", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Calcaneus_Fracture.jpg", "note": "踵骨骨折。（出典の説明より）"}, "lo-tib-occult": {"src": "images/lo/lo-tib-occult.jpg", "title": "Okkulte Tibiakopffraktur.jpg", "by": "Hellerhoff", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Okkulte_Tibiakopffraktur.jpg", "note": "脛骨の不顕性骨折。間接的な骨折所見。（出典の説明より）"}, "lo-patella": {"src": "images/lo/lo-patella.png", "title": "Fracpetella.PNG", "by": "James Heilman, MD", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Fracpetella.PNG", "note": "膝蓋骨骨折。（出典の説明より）"}, "lo-patella-lat": {"src": "images/lo/lo-patella-lat.jpg", "title": "Patellaquerfraktur seitlich.jpg", "by": "Hellerhoff", "lic": "CC BY-SA 3.0", "url": "https://commons.wikimedia.org/wiki/File:Patellaquerfraktur_seitlich.jpg", "note": "膝蓋骨の横骨折（側面）。（出典の説明より）"}, "lo-calc": {"src": "images/lo/lo-calc.png", "title": "CalFracNo.png", "by": "James Heilman, MD", "lic": "CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:CalFracNo.png", "note": "踵骨骨折。（出典の説明より）"}});
(function(){
const LT=(id,lv,img,reveal,q,c,a,e)=>({id,lv,img,reveal,q,c,a,e});
STAGES.push({
id:"lower1", region:"下肢", levels:[1,2,3,4,5], title:"下肢① 足関節・足・膝（骨折と脱臼）",
lead:"反復ドリル（画像）は FracAtlas の下肢（膝〜足）の骨折と正常をまぜて出題します。4択は足関節（Weber分類・Ottawa基準）・第5中足骨・Lisfranc・踵骨・膝（関節内骨折・膝蓋骨）が中心です。",
quiz:[
 {id:"l01",lv:1,q:"足関節の標準的な撮影に含めることが多い3方向は？",c:["正面・側面・mortise（約15〜20°内旋の正面）","正面・軸位・斜位","側面・軸位・立位","正面だけ"],a:0,e:"mortise像では距腿関節の関節裂隙が全周で見え、内側の裂隙の開大（三角靱帯損傷）を評価できる。"},
 {id:"l02",lv:2,q:"足関節捻挫でX線が必要かを決める「Ottawa ankle rules」に含まれるのは？",c:["外果・内果の後縁や先端の圧痛、または受傷直後と診察時に4歩歩けない","腫れがあれば全例","痛みがあれば全例","年齢が40歳以上"],a:0,e:"足部では第5中足骨基部・舟状骨の圧痛が基準。X線を撮りすぎないための臨床ルール。適用の判断は医師。"},
 {id:"l03",lv:2,q:"足関節のWeber分類は何を基準に分ける？",c:["腓骨骨折の高さと脛腓靱帯結合（シンデスモーシス）の位置関係","脛骨の骨折の長さ","距骨の形","内果の骨片の大きさ"],a:0,e:"A：結合より下、B：結合の高さ、C：結合より上。Cは結合の損傷を伴い不安定なことが多い。"},
 {id:"l04",lv:4,q:"内果の骨折（または内側の関節裂隙の開大）があり、足関節の外果は折れていない。追加で撮るべき範囲は？",c:["下腿全長（腓骨近位まで）","足趾","膝蓋骨の軸位","反対側の足関節"],a:0,e:"腓骨近位の骨折を伴うMaisonneuve骨折を見逃さないため。足関節だけの撮影では写らない。"},
 {id:"l05",lv:2,q:"足関節の「三果骨折」に含まれる3つは？",c:["内果・外果・後果（脛骨後縁）","内果・外果・距骨","外果・踵骨・距骨","内果・脛骨天蓋・腓骨頭"],a:0,e:"後果は側面像で脛骨の後縁を見る。両果骨折・三果骨折は不安定で、脱臼を伴うことがある。"},
 {id:"l06",lv:2,q:"足をひねった後の足の外側の痛み。第5中足骨で多い骨折は？",c:["基部の裂離骨折","骨頭骨折","骨幹部の中央の螺旋骨折","種子骨骨折"],a:0,e:"基部の裂離骨折が多い。基部から少し遠位（骨幹端と骨幹の境）の骨折はJones骨折で、治りにくい。小児では基部に縦に走る骨端核（正常）があり、骨折と間違えやすい。"},
 {id:"l07",lv:3,q:"Lisfranc関節損傷を疑う正面像の所見は？",c:["第2中足骨の内側縁と中間楔状骨の内側縁がずれている、第1・第2中足骨の基部の間に小さな骨片（fleck sign）","第5中足骨基部の骨折","踵骨の扁平化","距骨の骨折"],a:0,e:"正常では第2中足骨の内側縁と中間楔状骨の内側縁が一直線。わずかなずれは荷重位撮影や反対側との比較で分かることがある。見逃しやすい重要な損傷。"},
 {id:"l08",lv:2,q:"高所から落ちてかかとを強く打った。踵骨骨折を評価する撮影は？",c:["側面と軸位（Harris撮影）","正面だけ","足趾の斜位","膝の側面"],a:0,e:"側面でBöhler角、軸位で踵骨の幅や内反を見る。"},
 {id:"l09",lv:2,q:"Böhler角の正常値の目安は？",c:["約20〜40°","約0〜10°","約60〜80°","約90°"],a:0,e:"踵骨の後上縁・後関節面の頂点・前方突起の頂点を結んだ2本の線のなす角。陥没する骨折で小さくなる。"},
 {id:"l10",lv:4,q:"高所からの墜落で踵骨骨折がある。ほかに必ず確認したいのは？",c:["反対側の踵骨と腰椎（胸腰椎移行部）の骨折","上肢の骨折だけ","頭部だけ","特になし"],a:0,e:"かかとから落ちる外力は脊椎へ伝わる。両側の踵骨骨折と胸腰椎の圧迫・破裂骨折の合併が多い。"},
 {id:"l11",lv:3,q:"膝の外傷で、横向きのX線（水平ビームの側面）で膝蓋上包に水平な液面が見えた。意味は？",c:["脂肪と血液の液面（lipohemarthrosis）＝骨髄の脂肪が関節内に出ている＝関節内骨折","正常","単なる関節水腫","撮影のミス"],a:0,e:"骨折線が見えなくても関節内骨折（脛骨高原骨折など）がある証拠。液面を写すには水平ビーム（クロステーブル）の側面が必要。"},
 {id:"l12",lv:3,q:"脛骨高原骨折で多いのは？",c:["外側高原","内側高原","脛骨粗面","腓骨頭だけ"],a:0,e:"外反の力が多く、外側高原の陥没・分裂が多い。正面像で分かりにくく、CTで評価することが多い。"},
 {id:"l13",lv:4,q:"脛骨外側の関節面のすぐ下に小さな裂離骨片（Segond骨折）がある。合併を強く疑う損傷は？",c:["前十字靱帯（ACL）損傷","アキレス腱断裂","半月板の石灰化","膝蓋骨脱臼"],a:0,e:"Segond骨折は小さいが意味が大きい。ACL損傷を高い確率で伴う。"},
 {id:"l14",lv:2,q:"膝蓋骨の上外側に分かれた骨片があり、辺縁がなめらかで反対側にも同じものがある。考えるのは？",c:["分裂膝蓋骨（正常変異）","膝蓋骨骨折","骨腫瘍","Segond骨折"],a:0,e:"分裂膝蓋骨は上外側に多く、辺縁が丸く皮質で覆われる。骨折は辺縁が鋭く、強い外傷歴がある。反対側との比較が役立つ。"},
 {id:"l15",lv:2,q:"膝蓋骨の縦の骨折や膝蓋大腿関節を見るのに適した撮影は？",c:["軸位（スカイライン撮影）","正面だけ","立位の全下肢","斜位の足関節"],a:0,e:"縦の骨折は正面・側面で見えにくい。軸位で膝蓋骨を上から見る。"},
 {id:"l16",lv:3,q:"脛骨骨幹部骨折の患者で、撮影時に注意すべき合併症は？",c:["コンパートメント症候群（強い痛み・腫れ）に気付いたら医師に伝える","骨粗しょう症","痛風","腱鞘炎"],a:0,e:"下腿の骨折後、筋区画の内圧が上がると筋肉と神経が壊死する緊急事態。撮影中の強い痛みの訴えも大事な情報。"},
 {id:"l17",lv:3,q:"よちよち歩きの幼児が歩かなくなった。X線で探す典型的な骨折は？",c:["脛骨遠位の螺旋骨折（toddler's fracture）","大腿骨頸部骨折","踵骨骨折","膝蓋骨骨折"],a:0,e:"細い螺旋状の線で、正面・側面の一方でしか見えないことがある。斜位を追加することもある。"},
 {id:"l18",lv:4,q:"ランナーのすねの痛み。X線では異常がない。疑う疲労骨折の確認として妥当なのは？",c:["初期はX線に写らないことが多く、MRIや期間をおいた再撮影で確認する","X線で異常がないので疲労骨折は否定できる","CTでしか分からない","超音波でしか分からない"],a:0,e:"疲労骨折は数週たって骨膜反応や硬化が出てから見える。早期診断はMRIが優れる。"},
 {id:"l19",lv:5,q:"足関節の外傷で、正面像の距腿関節の内側の裂隙が上の裂隙より明らかに広い。医師への助言として妥当なのは？",c:["「内側の関節裂隙が開いています。三角靱帯損傷を伴う不安定な損傷の可能性があります」と伝え、必要なら下腿全長の撮影も選択肢と示す","正常と伝える","骨折がないので問題ないと伝える","ギプス固定を勧める"],a:0,e:"骨折線がなくても、裂隙の開大は靱帯損傷による不安定性を示す。腓骨近位の骨折（Maisonneuve）も念頭に。"},
 {id:"l20",lv:5,q:"小児の足関節で、成長板（骨端線）の周りに骨折を疑う。比べると役に立つのは？",c:["反対側の同じ部位（必要時、施設の方針に従って）","大人の画像","手関節","骨盤"],a:0,e:"成長板の幅や形は年齢で大きく変わる。反対側の撮影は被ばくを伴うので、必要性を医師と相談する。"}
].concat([
 LT("l41",3,"lo-bimall",null,"足関節の正面像。所見は？",["両果骨折（内果と外果）","正常","踵骨骨折","第5中足骨骨折"],0,"両果骨折（出典より）。"),
 LT("l42",3,"lo-bimall-legend",null,"番号と矢印の示すものは？（1＝腓骨、2＝脛骨）",["腓骨と脛骨の両方の遠位端が折れ、内果（矢印）・外果（矢頭）の骨片がずれている＋足関節脱臼","正常","踵骨骨折","Lisfranc損傷"],0,"出典の説明より：両果骨折と右足関節脱臼。"),
 LT("l43",5,"lo-lisfranc","lo-lisfranc-annot","上がCT矢状断、下が単純X線の側面。所見は？",["中足骨と足根骨の間の段差＝Lisfranc脱臼骨折","正常","踵骨骨折","アキレス腱断裂"],0,"出典の説明より：中足骨から足根骨への段差。Lisfranc線に沿って小さな骨片が多数あった。"),
]),
tap:[],
cases:[
 {id:"l_c1",lv:3,title:"足をひねった28歳男性（当直帯）",steps:[
  {t:"info",text:"【主訴】フットサル中に右足首を内側にひねった。外果の後縁に圧痛、歩けない。\n【オーダー】右足関節3方向",vitals:"特記なし"},
  {t:"mcq",q:"撮影で大事なことは？",c:["正面・側面に加えてmortise像（約15〜20°内旋）を撮る","側面だけ","足趾まで入れた斜位だけ","痛いので撮らない"],a:0,e:"mortise像で関節裂隙の左右差（内側の開大）を見る。"},
  {t:"mcq",img:"lo-bimall",q:"撮影できた画像です。所見は？",c:["両果骨折","正常","第5中足骨骨折","踵骨骨折"],a:0,e:"内果と外果の両方の骨折＝不安定。"},
  {t:"mcq",q:"報告に添えると役立つことは？",c:["腓骨骨折の高さ（脛腓靱帯結合との関係＝Weber分類）、内側の裂隙、後果の有無","治療方法","痛み止め","全身のCTの必要性"],a:0,e:"固定か手術かの判断材料になる画像上の事実を伝える。"}
 ]},
 {id:"l_c2",lv:4,title:"3mの高さから墜落した40歳男性（救命救急センター）",steps:[
  {t:"info",text:"【状況】作業中に3mの足場から落ち、両足のかかとから着地。両側のかかとの痛みと腰痛。\n【オーダー】両側踵骨2方向",vitals:"BP 132/80  HR 98"},
  {t:"mcq",q:"踵骨骨折の評価に必要な撮影は？",c:["側面と軸位（Harris撮影）","正面のみ","足趾の斜位","膝の正面"],a:0,e:"側面でBöhler角、軸位で踵骨の幅と内反を見る。"},
  {t:"mcq",img:"lo-bohler",q:"Böhler角の比較画像です。骨折で起こる変化は？",c:["Böhler角が小さくなる（平らになる）","Böhler角が大きくなる","変わらない","距骨が大きくなる"],a:0,e:"後関節面が陥没すると角度が小さくなる。正常の目安は約20〜40°。"},
  {t:"mcq",q:"ほかに必ず医師に確認・提案したいことは？",c:["腰椎（胸腰椎移行部）の評価。腰痛もある","上肢の撮影","頭部X線","特になし"],a:0,e:"墜落による踵骨骨折には脊椎の圧迫・破裂骨折の合併が多い。"}
 ]},
 {id:"l_c3",lv:5,title:"膝を強く打った35歳女性（外来）",steps:[
  {t:"info",text:"【主訴】転倒して右膝を強く打ち、膝が大きく腫れている。\n【オーダー】右膝2方向",vitals:"特記なし"},
  {t:"mcq",q:"側面像の撮り方で大事なことは？",c:["患者を動かさず、水平ビーム（クロステーブル）で撮ると関節内の液面が写る","必ず立位で撮る","膝を強く曲げて撮る","側面は撮らない"],a:0,e:"水平ビームでないと、脂肪と血液の液面（lipohemarthrosis）は写らない。"},
  {t:"mcq",img:"lo-tib-occult",q:"撮影できた画像です。この画像の示す所見は？",c:["骨折線ははっきりしないが、関節内骨折を示す間接所見がある（不顕性の脛骨高原骨折）","正常","分裂膝蓋骨","Segond骨折"],a:0,e:"出典の説明より：脛骨の不顕性骨折と間接的な骨折所見。"},
  {t:"mcq",q:"医師への助言として最も良いのは？",c:["「骨折線ははっきりしませんが関節内骨折を示す所見があります。CTでの確認も選択肢です」","「骨折はありません」","「様子を見てよいです」","「手術が必要です」"],a:0,e:"見えたもの・言えないこと・確かめる方法の3点セット。"}
 ]}
],
slides:[
 {img:"lo-bimall-legend",text:"足関節は内果・外果・後果の3つを必ず見ます。この画像は両果骨折と脱臼（出典の注釈つき）。腓骨の骨折の高さを脛腓靱帯結合と比べるのがWeber分類です（A：下、B：高さ、C：上）。",shapes:[]},
 {img:"lo-lisfranc-annot",text:"Lisfranc損傷は見逃されやすい重い損傷です。正面像では第2中足骨の内側縁と中間楔状骨の内側縁が一直線か、側面では中足骨と足根骨に段差がないかを見ます（出典の注釈つき）。",shapes:[]},
 {img:"lo-bohler",text:"踵骨骨折は側面像のBöhler角で評価します（正常の目安は約20〜40°）。高所からの墜落では反対側の踵骨と腰椎の骨折を必ず探します。",shapes:[]},
 {img:"lo-tib-occult",text:"膝の外傷で骨折線が見えなくても、関節内に脂肪と血液の液面（水平ビームの側面）や関節の腫れがあれば、関節内骨折が隠れています。脛骨高原骨折は外側に多い。",shapes:[]},
 {img:"lo-patella-lat",text:"膝蓋骨の横骨折は側面像で分かりやすく、骨片が離れると膝を伸ばせなくなります。縦の骨折は軸位（スカイライン）で探します。上外側のなめらかな分裂は正常変異（分裂膝蓋骨）。",shapes:[]}
]
});
})();
