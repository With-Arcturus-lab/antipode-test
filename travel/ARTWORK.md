# 「世界を向く」絵はがきと切手の制作記録

テスト版で使用している4都市の8点を収録しています。制作日はキャラクター入りの版を作った日（日本時間）です。指示文は制作時の英語の原文を掲載しています。

| 旅先 | 絵はがき | 切手 |
| --- | --- | --- |
| リスボン | [絵はがき](illustrations/lisbon-momonga.png) | [切手](stamps/lisbon-momonga-stamp.webp) |
| パリ | [絵はがき](illustrations/paris-yamane.png) | [切手](stamps/paris-yamane-stamp.webp) |
| エディンバラ | [絵はがき](illustrations/edinburgh-usagi.png) | [切手](stamps/edinburgh-stamp.webp) |
| ロンドン | [絵はがき](illustrations/london-shimaenaga.png) | [切手](stamps/london-shimaenaga-stamp.webp) |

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
