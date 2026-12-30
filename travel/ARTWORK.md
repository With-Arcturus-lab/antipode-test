# 「世界を向く」絵はがきと切手の制作記録

この台帳には、テスト版のうち下記10か所の絵はがきと切手、計20点の制作記録を収録しています。最初の4都市は生成時の指示文の原文と[元絵の出どころ](#元絵の出どころ)を、[追加6か所](#追加6か所の制作記録)は制作資料に残る指示の要約を掲載しています。

| 旅先 | 絵はがき | 切手 |
| --- | --- | --- |
| リスボン | [絵はがき](illustrations/lisbon-momonga.png) | [切手](stamps/lisbon-momonga-stamp.webp) |
| パリ | [絵はがき](illustrations/paris-yamane.png) | [切手](stamps/paris-yamane-stamp.webp) |
| エディンバラ | [絵はがき](illustrations/edinburgh-usagi.png) | [切手](stamps/edinburgh-stamp.webp) |
| ロンドン | [絵はがき](illustrations/london-shimaenaga.png) | [切手](stamps/london-shimaenaga-stamp.webp) |
| サントリーニ島 | [絵はがき](illustrations/santorini.png) | [切手](stamps/santorini-stamp.webp) |
| ヴェネツィア | [絵はがき](illustrations/venice.png) | [切手](stamps/venice-stamp.webp) |
| カッパドキア | [絵はがき](illustrations/cappadocia.png) | [切手](stamps/cappadocia-stamp.webp) |
| ウユニ | [絵はがき](illustrations/uyuni.png) | [切手](stamps/uyuni-stamp.webp) |
| 那覇 | [絵はがき](illustrations/naha.png) | [切手](stamps/naha-stamp.webp) |
| ロヴァニエミ | [絵はがき](illustrations/rovaniemi.png) | [切手](stamps/rovaniemi-stamp.webp) |

## リスボン

### リスボンの絵はがき

- 画像　[illustrations/lisbon-momonga.png](illustrations/lisbon-momonga.png)
- 制作日　2026-12-30（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（image_gen）、Node.js の sharp（合成・縮小・書き出し）
- 書き出し　358 × 165 px、PNG

既存の風景画をもとに背景を生成し、カメラを構えるモモンガの原画（`02_four_directions/03_momonga/03_camera/left.png`）を描き直さずに合成しました。

**合成手順**　透過余白を含む 512 px 四方の原画を 222 px 四方に縮小し、1847 × 851 px の背景の左上から右に 1122 px、下に 559 px の位置に原画の左上を合わせました。

**背景の生成指示文（原文）**

> Edit this Antipode Lisbon pixel-art postcard into a pristine high-resolution environment layer for a layered panoramic postcard. Recreate the supplied scene as faithfully as possible at high resolution in exactly the same extra wide 2.17:1 aspect ratio, a full-bleed rectangular image, square corners. Preserve the cosy indigo Lisbon evening, antique lantern on left, yellow and cream vintage tram going uphill on inset steel rails in bottom left third, buildings with terracotta roofs and tiny glowing windows, twin-towered church, distant bridge, deep blue Tagus and tiny reflections, the panoramic vista down the hill. Beautiful deliberate old 16-bit game pixel clusters, clear staircase edges and restrained shading in cobalt blue and golden amber. Lisbon street details like blue and ivory azulejo tiles near ground level, small hot pink bougainvillea blossoms on a balcony. IMPORTANT for the layout: the cream stone wall running along the RIGHT of the tram in the near foreground has a clean, broad, EMPTY flat top lit warmly, with visible top surface passing 67% across and 88% down the entire image. Keep this stone ledge bare, clear of flowers or fixtures in that spot, with dark greenery or shadow immediately behind so a separate little sprite can be placed there later. No character now. This is the landscape layer alone. No people, animals, silhouettes, cars, signs, lettering, stars as graphic icons, numbers, frames, darkened corners, blur, smooth painting, illustration border or UI.

### リスボンの切手

- 画像　[stamps/lisbon-momonga-stamp.webp](stamps/lisbon-momonga-stamp.webp)
- 制作日　2026-12-30（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（image_gen）、Node.js の sharp（縮小・書き出し）
- 書き出し　512 × 512 px、透過 WebP

従来のリスボンの切手と、絵はがきに使ったカメラを構えるモモンガの原画を参照し、切手の構図に合わせてキャラクターを描き直しました。

**画像の生成指示文（原文）**

> Precise-object-edit. Image 1 is the existing square collectible stamp of this city. Image 2 shows the exact little mascot to incorporate within its illustration. Create the matching 'travelling friends' edition of the Antipode stamp in the original's crisp 16-bit pixel art. The only new event is this happy little animal within the scene. Lisbon. Keep the iconic golden yellow vintage tram as the big main subject on the LEFT and center. Preserve its number plate reading precisely "28", cream roof, golden headlamp, curving rails, deep cobalt starry sky, terracotta roofs, distant lights and pink flowers from the original. A little cream stone ledge comes in from the RIGHT edge of the scene in the lower right foreground. Perch just ONE small Japanese flying squirrel sprite from image 2 on that ledge looking LEFT and photographing the tram. Its entire body should be only around 20-22% of the full stamp width. Keep it well inside the picture area and below the horizon, over the lower right roof area. The squirrel is the passenger of this story. EXACTLY copy that left profile, a single round dusty rosy taupe puff with one visible round pink-centred ear, ONE closed happy chevron eye and a tiny nose in profile, pale cream cheek and belly, tiny tucked feet, furry tail at bottom right. The little warm brown camera points left, held between its tiny paws with its strap curving around its body. Preserve the exact mascot shape in image 2 without inventing any anatomy. No separate head, no long limbs. Keep the existing six uppercase letters "LISBOA" in cream chunky pixel type centered below between the two gold four-point stars. No text except LISBOA and 28.
> Copy image 1's complete original SQUARE stamp shape and design verbatim: front-on, no tilt, cream perforated paper, dark navy pixel outline with all FOUR sides and ALL corners fully visible, evenly spaced pixel-cut scallops, fine ochre gold inner rule, a dark navy name band at bottom in original position, no objects overlapping its text. Keep a narrow transparent safety margin around the entire serrated edge. Transparent alpha outside the stamp AND in each indentation. No opaque background or checkerboard. Everything inside printed area is opaque. Big clean stepped pixel shapes, warm lighting, dark crisp outlines, no photo, blur, smooth vector edges, vignette or drop shadow. No other animals, labels, logos, marks, postmarks, signatures or extra text. One centered stamp by itself.

## パリ

### パリの絵はがき

- 画像　[illustrations/paris-yamane.png](illustrations/paris-yamane.png)
- 制作日　2026-12-30（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（image_gen）、Node.js の sharp（合成・縮小・書き出し）
- 書き出し　358 × 165 px、PNG

既存の風景画をもとに背景を生成し、絵はがきを見せるヤマネの原画（`01_original/04_yamane/06_postcard.png`）を描き直さずに合成しました。

**合成手順**　透過余白を含む 512 px 四方の原画を 211 px 四方に縮小し、1847 × 851 px の背景の左上から右に 52 px、下に 408 px の位置に原画の左上を合わせました。

**背景の生成指示文（原文）**

> Edit the supplied panoramic pixel-art postcard of Paris into a finished landscape layer. Keep its exact 2.17:1 wide panoramic framing and the same architecture, tree framing the scene on the left, spring sun dappling green bouquiniste book boxes, honey-coloured stone embankment, black lamppost, arched bridge and Notre-Dame across the shimmering turquoise Seine. Delicate sunlight on the open cream book pages, a few drifting pink blossom petals over the water. Important small change: prepare an empty little perch beside the open cream book. Under the green bookstall lid, let the stack of three horizontal red and ochre books on the LEFT be a touch wider and LOWER, with the top book a clear horizontal surface, dark blue and teal spines immediately behind it. Enough empty space for a tiny mascot to sit on top of the red books later. Keep the open book propped to its right. The shelf and this stack are EMPTY, add no character. Preserve this gentle clear spring morning, vibrant wide scenic view, deliberate crisp 16-bit pixel clusters, light and shadow in distinct stepped pixels as reference, no brushwork. No people, animals, figures, visible words, letters, signage, numbers, logos, frames or UI. One full-bleed rectangle to the edges; no added inset.

### パリの切手

- 画像　[stamps/paris-yamane-stamp.webp](stamps/paris-yamane-stamp.webp)
- 制作日　2026-12-30（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（image_gen）、Node.js の sharp（縮小・書き出し）
- 書き出し　512 × 512 px、透過 WebP

従来のパリの切手と、絵はがきに使った絵はがきを見せるヤマネの原画を参照し、切手の構図に合わせてキャラクターを描き直しました。

**画像の生成指示文（原文）**

> Precise-object-edit. Image 1 is the existing square collectible stamp of this city. Image 2 shows the exact little mascot to incorporate within its illustration. Create the matching 'travelling friends' edition of the Antipode stamp in the original's crisp 16-bit pixel art. The only new event is this happy little animal within the scene. Paris. Retain the beautiful blue spring sky, blossoming tree, green bookstall and open cream book, Notre-Dame's twin towers, stone bridge and turquoise water. The green bookstall is the main subject. Add ONE tiny happy golden Japanese dormouse seated on a small stack of two horizontal red books immediately LEFT OF the open ivory book within the green box. Make room for this by replacing a few left upright books with the little stack, leaving some colorful book spines and the propped open book clearly visible. The animal is about 20-22% of the full stamp width. Keep its outline distinct from the books. EXACTLY match the sprite in image 2, including its face, color and pose: a single fluffy golden caramel ball, rounded pink inside ears, a dark brown forehead stripe tapering down to a point, cream cheeks and belly, two smiling ^ ^ closed eyes, no nose or mouth, tiny paws, two little feet. It is proudly showing its miniature postcard of green hills with cream margins to the viewer. No separate head, no long limbs. No lettering on books or postcard. Preserve the five uppercase letters "PARIS" in cream chunky pixel type centered below between the two gold four-point stars. No text except PARIS.
> Copy image 1's complete original SQUARE stamp shape and design verbatim: front-on, no tilt, cream perforated paper, dark navy pixel outline with all FOUR sides and ALL corners fully visible, evenly spaced pixel-cut scallops, fine ochre gold inner rule, a dark navy name band at bottom in original position, no objects overlapping its text. Keep a narrow transparent safety margin around the entire serrated edge. Transparent alpha outside the stamp AND in each indentation. No opaque background or checkerboard. Everything inside printed area is opaque. Big clean stepped pixel shapes, warm lighting, dark crisp outlines, no photo, blur, smooth vector edges, vignette or drop shadow. No other animals, labels, logos, marks, postmarks, signatures or extra text. One centered stamp by itself.

## エディンバラ

### エディンバラの絵はがき

- 画像　[illustrations/edinburgh-usagi.png](illustrations/edinburgh-usagi.png)
- 制作日　2026-12-30（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（image_gen）、Node.js の sharp（縮小・書き出し）
- 書き出し　358 × 165 px、PNG

元のエディンバラの風景画と「旅する五匹のふわふわ動物たち」の5行目・3列目にいるカメラを持ったノウサギを参照し、風景にノウサギを描き加えました。

**画像の生成指示文（原文）**

> Use case: compositing, high-fidelity edit of image 1, the panoramic pixel-art Edinburgh postcard. Keep the exact full-width scene, proportions of the green bench, castle, sky, streetlamp, colours and framing unchanged.
> Place just ONE copy of the tiny camera-holding mascot sprite supplied in image 2, perched on the green bench seat near bottom left, centred at x=17%, feet at y=82.5%. The sprite is small, about a THIRD the width of the bench, only 4.3% of the whole landscape width (about 80 pixels wide on an 1847-pixel canvas and 100 pixels tall to ear tips). 
> Most important: match the actual sprite in image 2 precisely as if pasted and scaled proportionately, including its camera. Preserve the compact front-facing happy rabbit mascot exactly. A single almost perfect circular ball of dusty pink-tan fur with two light pink inner ears sticking up above the ball, cream oval on its lower half, two tiny joyful black curved closed chevron eyes above a tiny brown camera with one round lens, two round mitten paws holding it to its belly and two tiny nubs for feet. Both eyes and BOTH ears showing. No distinct head, no neck, no muzzle, no mouth, no nose, no shoulders, no visible legs. It is a perfectly round fluffy single puff with ears, NOT a realistic hare. Do not redesign the character or turn it into profile. Match its colour and proportions. A tiny contact shadow directly beneath it. 
> Everything else stays identical to image 1. Return one full-bleed extra-wide 2.17:1 horizontal landscape scene, keep the same crisp blocky 16-bit pixels. No labels, type, panels, border, additional characters, sticker outlines, zoom or crop.

### エディンバラの切手

- 画像　[stamps/edinburgh-stamp.webp](stamps/edinburgh-stamp.webp)
- 制作日　2026-12-30（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（image_gen）、Node.js の sharp（縮小・書き出し）
- 書き出し　512 × 512 px、透過 WebP

元のエディンバラ城の切手と、カメラを持ったノウサギの原画（05_usagi/03_camera.png）を参照し、お城を背に自撮りをする構図に仕上げました。

**画像の生成指示文（原文）**

> Precise-object-edit. Image 1 is our existing Edinburgh 16-bit pixel art stamp, image 2 is the exact Antipode Japanese hare mascot. Create ONE square collectible postage stamp by editing image 1. The picture IS the little rabbit's own travel selfie with Edinburgh Castle in warm autumn light!
> Keep the original sunlit buildings, castle on rocky crag, cloud shapes in lilac and peach, and burnt orange autumn foliage. In the LOWER RIGHT foreground of the illustration add just ONE round Japanese hare like the one in image 2, very close to the lens as if it is taking this picture itself. It pops up from behind the gold line above the nameplate, occupying about a third of the stamp's width. Cute slightly off-centre pose with a small tilt toward the left, both long ears fully in the frame; one little round paw held near cheek in joyful greeting, the other reaching toward the lens at the bottom right corner in foreshortened selfie perspective. No visible camera or phone as we see from the selfie camera's viewpoint. Keep the castle silhouette clear. Make this feel like an unposed happy souvenir photo. A few original autumn leaves visible below. No other figures.
> Match the exact soft, lovable simplicity of the animal from image 2. Head and body form ONE round dusty mushroom pink fluffy ball with two chunky long ears with pink insides. Tiny pair of close together black smiling upward chevron eyes ^ ^. NO mouth, nose, muzzle, whiskers or eyebrows. Cream fur patch on tummy. Tiny round mitten paws, no fingers or long arms, no accessories. Integrate its stepped dark contours and shading into the same chunky 16-bit pixel art.
> Keep ALL of the stamp's original graphic design intact, flat and straight-on with square proportions, perfectly even cream paper teeth, dark navy pixel outlines around all four sides, gold inner border, original navy title band at bottom with the exact nine capital letters "EDINBURGH" in cream pixel lettering centered between two gold four-point stars. Keep all illustration inside its gold frame. No other words, postmark, values, logos, panels, shadows or decoration. Whole square with every edge visible and a narrow transparent safety margin on four sides. True transparency around the paper and within the notches, no opaque background or checkerboard.

## ロンドン

### ロンドンの絵はがき

- 画像　[illustrations/london-shimaenaga.png](illustrations/london-shimaenaga.png)
- 制作日　2026-12-30（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（image_gen）、Node.js の sharp（縮小・書き出し）
- 書き出し　358 × 165 px、PNG

元のロンドンの風景画と、キャラクターの四方向の原画にあるシマエナガの後ろ姿を参照しました。川沿いの石の上に、羽を広げてテムズ川を眺めるシマエナガを描き加えました。

**画像の生成指示文（原文）**

> Precise-object-edit, a very small local change to our original Antipode postcard. Image 1 is the exact FULL-WIDTH London postcard to edit. Image 2 is the original rear-view sprite of our fluffy white Japanese long-tailed tit.
> Place just ONE little bird from image 2, BACK TURNED TO US, perched on the nearest stone parapet along the riverside footpath. Seat it on the bare stone ledge in the gap between the pink flowers and the bench, directly beneath the clock tower, with its feet touching the golden top edge of the wall about 42% from left and 83% down. It gazes across the Thames toward the sparkling water and clock tower, like a little traveler sharing our view. It's a small delightful discovery within the landscape: about 5% of the full canvas width. Keep the identical plump single snowy cream-white fluffy round silhouette, warm light catching its top, two tiny chestnut wings with dark ends, tiny charcoal tail in center and feet, no ears. Show joy through the pose: tip the head a bit, its two tiny wings lifted slightly out to the sides with delight. No visible face, no eyes on the back, no human details, no accessories. Add a little contact shadow on the ledge. Match the exact stepped pixels, outline and limited warm shading of the existing 16-bit pixel art, no smooth rendering.
> Preserve EVERYTHING ELSE as closely as possible, same wide horizontal 2.17:1 framing, same clock tower, glowing skyline, river reflections, same distant small red double-decker with EMPTY lit windows, same bridge, sky, tree, flowers, lamp, empty bench and wet paving. No zoom, no crop, no characters inside the bus, no other animals or people, no logos, no text, no hearts, no symbols, no frames or overlays.

### ロンドンの切手

- 画像　[stamps/london-shimaenaga-stamp.webp](stamps/london-shimaenaga-stamp.webp)
- 制作日　2026-12-30（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（image_gen）、Node.js の sharp（縮小・書き出し）
- 書き出し　512 × 512 px、透過 WebP

元のロンドンの切手と、カメラを持ったシマエナガの原画（02_shimaenaga/03_camera.png）を参照しました。赤いバスと時計塔を背景に、右下でシマエナガがカメラを構えています。

**画像の生成指示文（原文）**

> Precise-object-edit. Image 1 is the exact existing Antipode LONDON square stamp to edit. Image 2 is the character reference, our cheerful little white Japanese long-tailed tit holding a camera. Return ONE transparent square pixel-art postage stamp. Preserve the exact visual design of image 1. Change only the lower right part of the illustrated scene to add the character from image 2.
> In the near foreground, in the lower right corner inside the picture window beneath the clock tower, place ONE smiling bird, facing us and cradling its tiny vintage brown camera, just like image 2. A charming vacation photo moment. Let the bird fill about 25% of the full canvas width. Its face and camera should be clear at small size. The very bottom of its fluffy body can be cropped by the existing horizontal gold rule above the name band, a close foreground portrait safely in front of the scene. Keep the whole character INSIDE the picture area. Do not cover the bus front, tower, clock or lettering. Keep the bus windows empty.
> Match the supplied sprite faithfully: one single plump round snow-white silhouette with no neck, no ears, tiny dark triangular beak, simple joyful closed eyes like two short upward arcs, chestnut wings with darker tips holding the camera. Tiny stepped cream and peach highlights from street lights, crisp square pixel clusters and warm brown pixel outline. Keep it simple. No extra limbs, no clothing, no text on the camera, no other characters.
> Retain the large scarlet double-decker, two round glowing headlamps, streetlamp, wet reflections, Thames, illuminated clock tower, indigo sky and stars. Preserve the original bold 16-bit pixel art. Retain the exact full square stamp outline perfectly straight and front-on, cream paper with regular stepped perforations on all four edges, navy outlines, fine gold border, and the bottom navy name band reading exactly "LONDON" in widely spaced uppercase cream pixel letters with a gold four-point star on each side. All four corners visible, equal narrow transparent margins. True transparent alpha outside and in the notches only, solid opaque artwork inside. No tilt, shadow, mockup, background, watermark, extra lettering or numbers.

## 追加6か所の制作記録

制作資料の `manifest.json` にある12点の記録をもとに、制作日・ツール・参照画像・指示の内容をまとめました。生成時の指示は要約のみが残っており、下記では重複した表現を整理しています。モデル名は記録されていません。

制作時の確認は、各地の検索結果1件との目視比較までです。逆画像検索、権利確認、本番への採用承認は未完了です。

2026年12月30日、テスト版の切手6枚を Node.js の sharp で WebP に再圧縮しました。画像の再生成やサイズ変更は行わず、透明度は全画素で元の配信用ファイルと一致することを確認しました。容量は 1 KB を 1,000 バイトとして記載しています。

### サントリーニ島

#### サントリーニ島の絵はがき

- 画像　[illustrations/santorini.png](illustrations/santorini.png)
- 素材ID　`antipode-santorini-illustration-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　シマエナガ
- 参照画像　[リスボンの絵はがき](illustrations/lisbon-momonga.png)、オーナー提供の5匹の横向きシート
- 原画　`illustrations/santorini.png`（1847 × 851 px、PNG）
- 配信用　358 × 165 px、PNG

**生成時の指示（要約）**

白い家並みと青いドームが見えるサントリーニ島で、シマエナガが夕日を眺める。キャラクターは原画の丸い体形を保つ。リスボンの絵はがきに横長の構図とドットの密度をそろえる。文字や枠は入れない。

#### サントリーニ島の切手

- 画像　[stamps/santorini-stamp.webp](stamps/santorini-stamp.webp)
- 素材ID　`antipode-santorini-stamp-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　シマエナガ
- 参照画像　[リスボンの切手](stamps/lisbon-momonga-stamp.webp)、オーナー提供の5匹の横向きシート
- 原画　`stamps/santorini.png`（1254 × 1254 px、PNG）
- 配信用　512 × 512 px、透過 WebP（品質 95、317.2 KB → 117.1 KB）

**生成時の指示（要約）**

白い家並みと青いドームが見えるサントリーニ島で、シマエナガが夕日を眺める。キャラクターは原画の丸い体形を保つ。リスボンの切手に枠とドットの密度をそろえる。地名帯は「SANTORINI」とし、目打ちのくぼみを透過させる。

### ヴェネツィア

#### ヴェネツィアの絵はがき

- 画像　[illustrations/venice.png](illustrations/venice.png)
- 素材ID　`antipode-venice-illustration-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　モモンガ
- 参照画像　[リスボンの絵はがき](illustrations/lisbon-momonga.png)、オーナー提供の5匹の横向きシート
- 原画　`illustrations/venice.png`（1847 × 851 px、PNG）
- 配信用　358 × 165 px、PNG

**生成時の指示（要約）**

モモンガが運河を行くゴンドラからヴェネツィアの街並みを楽しむ。キャラクターは原画の丸い体形を保つ。リスボンの絵はがきに横長の構図とドットの密度をそろえる。文字や枠は入れない。

#### ヴェネツィアの切手

- 画像　[stamps/venice-stamp.webp](stamps/venice-stamp.webp)
- 素材ID　`antipode-venice-stamp-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　モモンガ
- 参照画像　[リスボンの切手](stamps/lisbon-momonga-stamp.webp)、オーナー提供の5匹の横向きシート
- 原画　`stamps/venice.png`（1254 × 1254 px、PNG）
- 配信用　512 × 512 px、透過 WebP（品質 90、351.8 KB → 116.1 KB）

**生成時の指示（要約）**

モモンガが運河を行くゴンドラからヴェネツィアの街並みを楽しむ。キャラクターは原画の丸い体形を保つ。リスボンの切手に枠とドットの密度をそろえる。地名帯は「VENEZIA」とし、目打ちのくぼみを透過させる。

### カッパドキア

#### カッパドキアの絵はがき

- 画像　[illustrations/cappadocia.png](illustrations/cappadocia.png)
- 素材ID　`antipode-cappadocia-illustration-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　タヌキ
- 参照画像　[リスボンの絵はがき](illustrations/lisbon-momonga.png)、オーナー提供の5匹の横向きシート
- 原画　`illustrations/cappadocia.png`（1847 × 851 px、PNG）
- 配信用　358 × 165 px、PNG

**生成時の指示（要約）**

タヌキが気球から朝焼けに染まるカッパドキアの奇岩の谷を眺める。キャラクターは原画の丸い体形を保つ。リスボンの絵はがきに横長の構図とドットの密度をそろえる。文字や枠は入れない。

#### カッパドキアの切手

- 画像　[stamps/cappadocia-stamp.webp](stamps/cappadocia-stamp.webp)
- 素材ID　`antipode-cappadocia-stamp-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　タヌキ
- 参照画像　[リスボンの切手](stamps/lisbon-momonga-stamp.webp)、オーナー提供の5匹の横向きシート
- 原画　`stamps/cappadocia.png`（1254 × 1254 px、PNG）
- 配信用　512 × 512 px、透過 WebP（品質 93、328.1 KB → 119.3 KB）

**生成時の指示（要約）**

タヌキが気球から朝焼けに染まるカッパドキアの奇岩の谷を眺める。キャラクターは原画の丸い体形を保つ。リスボンの切手に枠とドットの密度をそろえる。地名帯は「CAPPADOCIA」とし、目打ちのくぼみを透過させる。

### ウユニ

#### ウユニの絵はがき

- 画像　[illustrations/uyuni.png](illustrations/uyuni.png)
- 素材ID　`antipode-uyuni-illustration-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　イリオモテヤマネコ
- 参照画像　[リスボンの絵はがき](illustrations/lisbon-momonga.png)、オーナー提供の沖縄の2匹の四方向シート
- 原画　`illustrations/uyuni.png`（1847 × 851 px、PNG）
- 配信用　358 × 165 px、PNG

**生成時の指示（要約）**

空を映すウユニ塩原で、イリオモテヤマネコがカメラを構える。キャラクターは原画の丸い体形を保つ。リスボンの絵はがきに横長の構図とドットの密度をそろえる。文字や枠は入れない。

#### ウユニの切手

- 画像　[stamps/uyuni-stamp.webp](stamps/uyuni-stamp.webp)
- 素材ID　`antipode-uyuni-stamp-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　イリオモテヤマネコ
- 参照画像　[リスボンの切手](stamps/lisbon-momonga-stamp.webp)、オーナー提供の沖縄の2匹の四方向シート
- 原画　`stamps/uyuni.png`（1254 × 1254 px、PNG）
- 配信用　512 × 512 px、透過 WebP（品質 94、327.8 KB → 113.8 KB）

**生成時の指示（要約）**

空を映すウユニ塩原で、イリオモテヤマネコがカメラを構える。キャラクターは原画の丸い体形を保つ。リスボンの切手に枠とドットの密度をそろえる。地名帯は「UYUNI」とし、目打ちのくぼみを透過させる。

### 那覇

#### 那覇の絵はがき

- 画像　[illustrations/naha.png](illustrations/naha.png)
- 素材ID　`antipode-naha-illustration-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　ヤンバルクイナ
- 参照画像　[リスボンの絵はがき](illustrations/lisbon-momonga.png)、オーナー提供の沖縄の2匹の四方向シート
- 原画　`illustrations/naha.png`（1847 × 851 px、PNG）
- 配信用　358 × 165 px、PNG

**生成時の指示（要約）**

赤瓦と花に囲まれた那覇・首里の石畳で、ヤンバルクイナがシーサーを見上げる。キャラクターは原画の丸い体形を保つ。リスボンの絵はがきに横長の構図とドットの密度をそろえる。文字や枠は入れない。

#### 那覇の切手

- 画像　[stamps/naha-stamp.webp](stamps/naha-stamp.webp)
- 素材ID　`antipode-naha-stamp-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　ヤンバルクイナ
- 参照画像　[リスボンの切手](stamps/lisbon-momonga-stamp.webp)、オーナー提供の沖縄の2匹の四方向シート
- 原画　`stamps/naha.png`（1254 × 1254 px、PNG）
- 配信用　512 × 512 px、透過 WebP（品質 87、375.0 KB → 115.5 KB）

**生成時の指示（要約）**

赤瓦と花に囲まれた那覇・首里の石畳で、ヤンバルクイナがシーサーを見上げる。キャラクターは原画の丸い体形を保つ。リスボンの切手に枠とドットの密度をそろえる。地名帯は「NAHA」とし、目打ちのくぼみを透過させる。

### ロヴァニエミ

#### ロヴァニエミの絵はがき

- 画像　[illustrations/rovaniemi.png](illustrations/rovaniemi.png)
- 素材ID　`antipode-rovaniemi-illustration-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　ノウサギ
- 参照画像　[リスボンの絵はがき](illustrations/lisbon-momonga.png)、オーナー提供の5匹の横向きシート
- 原画　`illustrations/rovaniemi.png`（1847 × 851 px、PNG）
- 配信用　358 × 165 px、PNG

**生成時の指示（要約）**

雪のロヴァニエミに並ぶ木の家々と、小さな贈りものを抱えるノウサギを描く。キャラクターは原画の丸い体形を保つ。リスボンの絵はがきに横長の構図とドットの密度をそろえる。文字や枠は入れない。

#### ロヴァニエミの切手

- 画像　[stamps/rovaniemi-stamp.webp](stamps/rovaniemi-stamp.webp)
- 素材ID　`antipode-rovaniemi-stamp-20261230`
- 制作日　2026-12-30
- 使用ツール　ChatGPT Image Generation
- キャラクター　ノウサギ
- 参照画像　[リスボンの切手](stamps/lisbon-momonga-stamp.webp)、オーナー提供の5匹の横向きシート
- 原画　`stamps/rovaniemi.png`（1254 × 1254 px、PNG）
- 配信用　512 × 512 px、透過 WebP（品質 92、348.9 KB → 116.7 KB）

**生成時の指示（要約）**

雪のロヴァニエミに並ぶ木の家々と、小さな贈りものを抱えるノウサギを描く。キャラクターは原画の丸い体形を保つ。リスボンの切手に枠とドットの密度をそろえる。地名帯は「ROVANIEMI」とし、目打ちのくぼみを透過させる。

## 元絵の出どころ

### リスボンの元絵

- **風景（`lisbon.png`）**　オーナーによると、Figma AI で制作し、特定の作品をまねる指示はしていません。制作日と指示文の原文は未確認です。
- **切手（`lisboa-tram-28.png`）**　出どころ不明。オーナーの判断でこのまま使う（2026-12-30）

### パリ・エディンバラ・ロンドンの元絵

3都市の風景はリスボンの風景を、切手はリスボンの切手を見本にして生成しました。制作日は制作記録にある原画の保存日です。各指示文は保存していた英語の原文です。

切手の指示文には、リスボンの切手を “user-made” と記した箇所があります。この表現は生成時の指示に含まれていたもので、制作者を確認できたという意味ではありません。リスボンの切手の扱いは上記のオーナー判断に従います。

#### パリの元の風景

- 原画　`paris.png`
- 制作日　2026-12-29（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（`image_gen`）
- 参照画像　`lisbon.png`

<details>
<summary>生成時の指示文（原文）</summary>

> Create one NEW, full-bleed, very wide 2.17:1 landscape 16-bit PIXEL ART scene for a small illustrated postcard in Antipode. Use the supplied Lisbon scene as style reference only: imitate its deliberate hard square pixel clusters, stair-stepped silhouettes, dark outlines, dithered shading and warm tiny lights, same visual density as 358x165 pixel art blown up by nearest neighbour. Never use soft brush strokes, realism, blur, 3D or vector. Completely replace the setting, no trams, no Lisbon architecture. This should feel like a window into a quiet city with inviting lived-in details. Foreground, middle distance, far distance. Absolutely NO human figures, animals, lettering, numbers, logos, UI, borders, frame, postage stamp or captions. Keep key landmarks and objects inside the middle 70 percent vertically for a wide horizontal crop. PARIS in clear early spring morning light. On the left bank, a bouquiniste's hinged dark green rectangular book boxes sit directly on top of a pale stone wall lining the quay. In the left foreground ONE open green box with its raised green lid shelters delightful little rows of well-loved ochre, burgundy, teal clothbound books, an open ivory book propped up, no visible words. More green boxes recede in perspective. Fresh green leaves and a few soft pink blossoms frame the sky. Across the gently glinting pale turquoise Seine at centre-right the twin flat-topped towers and round rose window of Notre-Dame de Paris rise above its island, with a low stone arched bridge in the middle distance. Warm limestone and grey zinc Parisian roofs, a few golden-lit windows. Turquoise, buttery morning sunlight. No Eiffel tower, no signs or posters.

</details>

#### パリの元の切手

- 原画　`paris-stamp.png`
- 制作日　2026-12-29（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（`image_gen`）
- 参照画像　`lisboa-tram-28.png`

<details>
<summary>生成時の指示文（原文）</summary>

> Use the attached user-made Lisbon postage stamp as a precise SERIES TEMPLATE. Make ONE NEW SQUARE collectible city stamp. Keep the frame design, straight-on square geometry and proportions, grid density, warmth and pixel craft extremely consistent. True transparent alpha background outside every perforation. Full shape entirely in view, centred level, no rotation, no mockup, no backing, no extra shadow. Occupy almost the whole square with 2% clear padding. Eleven regular stepped teeth per edge in creamy vanilla paper with ink-navy contour. Slim nested gold, cream and navy keylines. Lower navy strip occupying about 8% of the height inside the frame, ivory widely spaced uppercase pixel slab-serif city name centred between TWO tiny gold four-point stars like the reference. No lettering anywhere else, no logos, postal marks or route numbers. Match the REAL CHUNKY SQUARE PIXEL CLUSTERS, deliberate hard stairsteps, small 16-bit pixel-art palette with deep dark outlines, NO smooth vector curves or painterly drawing. One bold foreground subject readable at 44px. All content inside the picture and the city name must change. Remove every Lisbon element including the tram, number, tram wires, Portuguese roofs, and old label. The ONLY text is "PARIS". A sunny early spring view of a Paris bouquiniste's open dark emerald-green book box attached to the pale limestone parapet along the Seine. Its prominent raised hinged green lid forms a sloping little roof above bright rows of old red, ochre and blue book spines, a single large open ivory book tilted towards us in the foreground. The iconic twin square Gothic towers and round rose window of the west face of Notre-Dame de Paris, seen smaller across the turquoise river, appear in the space above to the right. One arch of a stone bridge in the distance. Fresh leaves, hints of pink blossoms and a light powder-blue sky. Make the books and open green box unmistakable. No letters or marks on books. No other label.

</details>

#### エディンバラの元の風景

- 原画　`edinburgh.png`
- 制作日　2026-12-29（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（`image_gen`）
- 参照画像　`lisbon.png`

<details>
<summary>生成時の指示文（原文）</summary>

> Create one NEW, full-bleed, very wide 2.17:1 landscape 16-bit PIXEL ART scene for a small illustrated postcard in Antipode. Use the supplied Lisbon scene as style reference only: imitate its deliberate hard square pixel clusters, stair-stepped silhouettes, dark outlines, dithered shading and warm tiny lights, same visual density as 358x165 pixel art blown up by nearest neighbour. Never use soft brush strokes, realism, blur, 3D or vector. Completely replace the setting, no trams, no Lisbon architecture. This should feel like a window into a quiet city with inviting lived-in details. Foreground, middle distance, far distance. Absolutely NO human figures, animals, lettering, numbers, logos, UI, borders, frame, postage stamp or captions. Keep key landmarks and objects inside the middle 70 percent vertically for a wide horizontal crop. EDINBURGH, Scotland. Looking south from a quiet lamp-lined path in West Princes Street Gardens, late autumn in warm slanting afternoon light. Frame the view with russet, copper and golden leaves, a single empty green bench and black cast-iron lamp beside a path at lower left. A bold rugged grass and basalt crag rises beyond, and the real Edinburgh Castle sits on its summit middle centre. Broad historical Scottish sandstone fortress in north aspect with the long rectangular barracks and rows of windows to right, clustered gables, round half-moon battery and one small slate crown spire to left. No fantasy castle. Blue-violet retreating rain clouds with a broad band of pale apricot light behind the stone. Hazy layers of old slate rooftops on the left descending to the city. Mossy greens, plum shadows, honey windows. A still autumn afternoon.

</details>

#### エディンバラの元の切手

- 原画　`edinburgh-stamp.png`
- 制作日　2026-12-29（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（`image_gen`）
- 参照画像　`lisboa-tram-28.png`

<details>
<summary>生成時の指示文（原文）</summary>

> Use the attached user-made Lisbon postage stamp as a precise SERIES TEMPLATE. Make ONE NEW SQUARE collectible city stamp. Keep the frame design, straight-on square geometry and proportions, grid density, warmth and pixel craft extremely consistent. True transparent alpha background outside every perforation. Full shape entirely in view, centred level, no rotation, no mockup, no backing, no extra shadow. Occupy almost the whole square with 2% clear padding. Eleven regular stepped teeth per edge in creamy vanilla paper with ink-navy contour. Slim nested gold, cream and navy keylines. Lower navy strip occupying about 8% of the height inside the frame, ivory widely spaced uppercase pixel slab-serif city name centred between TWO tiny gold four-point stars like the reference. No lettering anywhere else, no logos, postal marks or route numbers. Match the REAL CHUNKY SQUARE PIXEL CLUSTERS, deliberate hard stairsteps, small 16-bit pixel-art palette with deep dark outlines, NO smooth vector curves or painterly drawing. One bold foreground subject readable at 44px. All content inside the picture and the city name must change. Remove every Lisbon element including the tram, number, tram wires, Portuguese roofs, and old label. The ONLY text is "EDINBURGH", carefully spell all nine letters E D I N B U R G H in ivory slab pixel capitals. Picture: the unmistakable Scottish EDINBURGH CASTLE itself, viewed from the north. Bold, broad, recognisable ashlar stone fortress rising from rugged dark Castle Rock, long tall block of honey sandstone barracks with strict rows of tiny windows on the right, clustered gabled roofs and turreted Palace with one small dark slate spire on the left and centre. Silvery low peach afternoon sunlight touches its stone. Strong silhouette dominates the entire picture against cloud streaks in a wistful blue-violet sky, a few amber windows. Purple heather and copper autumn leaves at the very bottom corners. No fairytale turrets, no banner, no text besides EDINBURGH.

</details>

#### ロンドンの元の風景

- 原画　`london.png`
- 制作日　2026-12-29（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（`image_gen`）
- 参照画像　`lisbon.png`

<details>
<summary>生成時の指示文（原文）</summary>

> Create one NEW, full-bleed, very wide 2.17:1 landscape 16-bit PIXEL ART scene for a small illustrated postcard in Antipode. Use the supplied Lisbon scene as style reference only: imitate its deliberate hard square pixel clusters, stair-stepped silhouettes, dark outlines, dithered shading and warm tiny lights, same visual density as 358x165 pixel art blown up by nearest neighbour. Never use soft brush strokes, realism, blur, 3D or vector. Completely replace the setting, no trams, no Lisbon architecture. This should feel like a window into a quiet city with inviting lived-in details. Foreground, middle distance, far distance. Absolutely NO human figures, animals, lettering, numbers, logos, UI, borders, frame, postage stamp or captions. Keep key landmarks and objects inside the middle 70 percent vertically for a wide horizontal crop. LONDON from the South Bank of the Thames at an intimate dusky blue hour just after rain. Look diagonally along green Westminster Bridge from the right foreground back towards the Palace of Westminster stretching on the left. A single unmistakable scarlet, vintage, London double-decker bus (two separate rows of warm windows, black rubber wheels) in the middle distance in side view driving on the bridge towards the right. One ornate green triple lantern at the near right edge. The Gothic Elizabeth Tower with luminous ivory clock, dark pointed spire and golden stone stands just left of centre on the far bank to the right of the palace, most of the tower within the frame. Long broken amber and red reflections ripple in dark royal blue water below the graceful arches. Lavender rose sliver on horizon, indigo rain clouds clearing. Visible wet pavement, no rails, no cables.

</details>

#### ロンドンの元の切手

- 原画　`london-stamp.png`
- 制作日　2026-12-29（日本時間）
- 使用ツール　Codex 内蔵の画像生成ツール（`image_gen`）
- 参照画像　`lisboa-tram-28.png`

<details>
<summary>生成時の指示文（原文）</summary>

> Use the attached user-made Lisbon postage stamp as a precise SERIES TEMPLATE. Make ONE NEW SQUARE collectible city stamp. Keep the frame design, straight-on square geometry and proportions, grid density, warmth and pixel craft extremely consistent. True transparent alpha background outside every perforation. Full shape entirely in view, centred level, no rotation, no mockup, no backing, no extra shadow. Occupy almost the whole square with 2% clear padding. Eleven regular stepped teeth per edge in creamy vanilla paper with ink-navy contour. Slim nested gold, cream and navy keylines. Lower navy strip occupying about 8% of the height inside the frame, ivory widely spaced uppercase pixel slab-serif city name centred between TWO tiny gold four-point stars like the reference. No lettering anywhere else, no logos, postal marks or route numbers. Match the REAL CHUNKY SQUARE PIXEL CLUSTERS, deliberate hard stairsteps, small 16-bit pixel-art palette with deep dark outlines, NO smooth vector curves or painterly drawing. One bold foreground subject readable at 44px. All content inside the picture and the city name must change. Remove every Lisbon element including the tram, number, tram wires, Portuguese roofs, and old label. The ONLY text is "LONDON". Picture: a distinctive vintage scarlet London DOUBLE-DECKER BUS with two rows of golden window light, two round headlights and a small black grille. Large three-quarter front left view on rubber tyres, driving towards us on a rain-glossed Westminster Bridge at indigo twilight, one old brass-lit green lamp on the left, Elizabeth Tower with its glowing clock and spire smaller but distinct at upper right, sliver of Thames. The red bus is the vibrant heart of this little scene. Absolutely no rails, tram cables or words on bus.

</details>
