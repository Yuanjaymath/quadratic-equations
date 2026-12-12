lessons[57] = {
  "title": "支付問題與整數的計算",
  "tip": "先用 x 表示一個量，再找出另一個量。解出方程式後，別忘了回到題目檢查。",
  "sections": [
    {
      "no": "1",
      "title": "支付問題",
      "pp": "180",
      "groups": [
        {
          "label": "類題 1",
          "sub": "例題 1",
          "items": [
            0
          ]
        },
        {
          "label": "熟練 1",
          "sub": "隨堂練習",
          "items": [
            1
          ]
        }
      ]
    },
    {
      "no": "2",
      "title": "整數的計算",
      "pp": "181",
      "groups": [
        {
          "label": "類題 2",
          "sub": "例題 2",
          "items": [
            2
          ]
        },
        {
          "label": "熟練 2",
          "sub": "隨堂練習",
          "items": [
            3
          ]
        }
      ]
    }
  ],
  "units": [
    {
      "name": "類題 1｜康乃馨的朵數",
      "problem": "靜如想買一束康乃馨送給媽媽，若一朵康乃馨的價格是靜如購買康乃馨數量的 7 倍多 8 元，結帳時付了 500 元並找回 200 元，則靜如送給媽媽的一束康乃馨共有多少朵？",
      "instruction": "",
      "q": "work/questions/page57/01.png",
      "w": 462,
      "steps": [
        {
          "title": "先算實付金額",
          "eq": "500-200=300",
          "desc": "付出的錢扣掉找零，才是花費。",
          "alt": "靜如拿出五百元，店員找回兩百元。五百減兩百，這束花實際花了三百元。",
          "prompt": "花的總價是五百元嗎？",
          "start": 0,
          "reveal": 3.7,
          "img": "work/solutions/page57/01-01.png",
          "width": 180
        },
        {
          "title": "設買了 x 朵",
          "eq": "x=1,\\,2,\\,3,\\,\\ldots",
          "desc": "朵數一定是正整數。",
          "alt": "題目問一束有幾朵。我們用 x 代表朵數。買花的朵數必須是正整數。",
          "start": 11.0,
          "reveal": 11.0,
          "img": "work/solutions/page57/01-02.png",
          "width": 151
        },
        {
          "title": "寫出一朵的價格",
          "eq": "7x+8",
          "desc": "朵數的 7 倍，再多 8 元。",
          "alt": "多八元，就是再加八。所以一朵的價格是七 x 加八元。",
          "prompt": "朵數的七倍多八元，怎麼寫？",
          "extra": [
            {
              "title": "先找出七倍",
              "eq": "7x",
              "desc": "把朵數乘以 7。",
              "alt": "朵數是 x，七倍就是七 x。",
              "start": 22.2,
              "img": "work/solutions/page57/01-03-sub4.png",
              "width": 32
            }
          ],
          "start": 17.9,
          "reveal": 25.0,
          "img": "work/solutions/page57/01-03.png",
          "width": 64
        },
        {
          "title": "朵數乘以單價",
          "eq": "x(7x+8)=300",
          "desc": "每一朵都要付 7x＋8 元。",
          "alt": "單價要用括號整個括起來，再乘以朵數 x。這樣就等於總價三百。",
          "prompt": "知道一朵的價格，整束怎麼算？",
          "start": 30.5,
          "reveal": 35.0,
          "img": "work/solutions/page57/01-04.png",
          "width": 165
        },
        {
          "title": "分配乘開",
          "eq": "7x^2+8x=300",
          "desc": "括號外的 x 要乘進每一項。",
          "alt": "第一項是七 x 平方，第二項是八 x。",
          "prompt": "括號外的 x 要乘幾次？",
          "extra": [
            {
              "title": "分別相乘",
              "eq": "x\\cdot 7x+x\\cdot 8=300",
              "desc": "先乘 7x，再乘 8。",
              "alt": "用 x 乘七 x，再用 x 乘八。",
              "start": 44.9,
              "img": "work/solutions/page57/01-05-sub9.png",
              "width": 185
            }
          ],
          "start": 41.1,
          "reveal": 47.8,
          "img": "work/solutions/page57/01-05.png",
          "width": 159
        },
        {
          "title": "把 300 移到左邊",
          "eq": "7x^2+8x-300=0",
          "desc": "移項後，右邊剩下 0。",
          "alt": "加三百移到左邊，變成減三百，右邊等於零。",
          "cue": "＋300 → －300",
          "start": 51.3,
          "reveal": 51.3,
          "img": "work/solutions/page57/01-06.png",
          "width": 198
        },
        {
          "title": "左欄拆出二次項",
          "eq": "x\\times7x=7x^2",
          "desc": "左上填 x，左下填 7x，直乘得到 7x²。",
          "alt": "現在用十字交乘法。先看左邊這一欄，上面寫 x，下面寫七 x。直著乘，剛好是七 x 平方。",
          "prompt": "七 x 平方，可以拆成哪兩項相乘？",
          "cross": 1,
          "start": 55.5,
          "reveal": 60.3,
          "img": "work/solutions/page57/01-07.png",
          "width": 486
        },
        {
          "title": "右欄試放一負一正",
          "eq": "(-6)\\times50=-300",
          "desc": "右上填負 6，右下填正 50，直乘得到負 300。",
          "alt": "先試著把負六填在右上角，正五十填在右下角。",
          "prompt": "右邊這一欄，直著乘要得到多少？",
          "cross": 2,
          "start": 69.7,
          "reveal": 82.0,
          "extra": [
            {
              "title": "先找 300 的因數",
              "desc": "要乘出負 300，兩數必須一正一負。",
              "eq": "6\\times50=300",
              "alt": "先看三百的因數。六乘以五十是三百。要得到負三百，兩個數就要一正一負。",
              "start": 74.2,
              "cross": 2,
              "stage": "pair",
              "img": "work/solutions/page57/01-08-sub15.png",
              "width": 486
            }
          ],
          "img": "work/solutions/page57/01-08.png",
          "width": 486
        },
        {
          "title": "第一條斜線　左上到右下",
          "eq": "x\\times50=50x",
          "desc": "沿藍線，用左上的 x 乘右下的 50。",
          "alt": "相乘得到五十 x，寫在右下方。",
          "prompt": "看藍色這條斜線。",
          "cross": 3,
          "start": 86.3,
          "reveal": 92.3,
          "extra": [
            {
              "title": "第一條斜線　左上到右下",
              "desc": "左上的 x 要乘右下的 50。",
              "eq": "x\\times 50=?",
              "alt": "從左上角的 x，連到右下角的正五十。",
              "start": 88.2,
              "cross": 3,
              "stage": "line",
              "img": "work/solutions/page57/01-09-sub18.png",
              "width": 486
            }
          ],
          "img": "work/solutions/page57/01-09.png",
          "width": 486
        },
        {
          "title": "第二條斜線　左下到右上",
          "eq": "7x\\times(-6)=-42x",
          "desc": "沿橘線，用左下的 7x 乘右上的負 6。",
          "alt": "正數乘負數，得到負四十二 x，寫在右上方。",
          "prompt": "另一條斜線的乘積，是正的還是負的？",
          "cross": 4,
          "start": 94.9,
          "reveal": 106.9,
          "extra": [
            {
              "title": "第二條斜線　左下到右上",
              "desc": "左下的 7x 要乘右上的負 6。",
              "eq": "7x\\times(-6)=?",
              "alt": "再看橘色這條斜線。從左下角的七 x，連到右上角的負六。",
              "start": 99.9,
              "cross": 4,
              "stage": "line",
              "img": "work/solutions/page57/01-10-sub21.png",
              "width": 486
            }
          ],
          "img": "work/solutions/page57/01-10.png",
          "width": 486
        },
        {
          "title": "把兩個交叉乘積相加",
          "eq": "50x+(-42x)=8x",
          "desc": "50x－42x＝8x，正好等於原式的一次項。",
          "alt": "也就是五十 x 減四十二 x，等於八 x。和原式的一次項一樣，所以這樣排是對的。",
          "prompt": "怎麼知道負六和五十放對位置了？",
          "cross": 5,
          "start": 109.9,
          "reveal": 119.8,
          "extra": [
            {
              "title": "交叉乘積相加",
              "desc": "把藍色和橘色的兩項相加。",
              "eq": "50x+(-42x)=?",
              "alt": "把藍色的五十 x，加上橘色的負四十二 x。",
              "start": 114.4,
              "cross": 5,
              "stage": "sum",
              "img": "work/solutions/page57/01-11-sub24.png",
              "width": 486
            }
          ],
          "img": "work/solutions/page57/01-11.png",
          "width": 486
        },
        {
          "title": "橫著讀出兩個因式",
          "eq": "(x-6)(7x+50)=0",
          "desc": "上排是 x－6，下排是 7x＋50，兩個因式相乘等於 0。",
          "alt": "兩個括號相乘，等於零。",
          "prompt": "要寫成兩個括號，這次該往哪個方向讀？",
          "cross": 6,
          "start": 125.0,
          "reveal": 139.6,
          "extra": [
            {
              "title": "橫著讀上排",
              "desc": "上排的兩項組成第一個因式。",
              "eq": "(x-6)",
              "alt": "最後，改成橫著讀。上排是 x 減六，寫進第一個括號。",
              "start": 130.1,
              "cross": 6,
              "stage": "upper",
              "img": "work/solutions/page57/01-12-sub27.png",
              "width": 486
            },
            {
              "title": "橫著讀下排",
              "desc": "下排的兩項組成第二個因式。",
              "eq": "(7x+50)",
              "alt": "下排是七 x 加五十，寫進第二個括號。",
              "start": 135.8,
              "cross": 6,
              "stage": "lower",
              "img": "work/solutions/page57/01-12-sub28.png",
              "width": 486
            }
          ],
          "img": "work/solutions/page57/01-12.png",
          "width": 486
        },
        {
          "title": "分成兩種可能",
          "eq": "x-6=0或7x+50=0",
          "desc": "乘積是 0，至少有一個因式是 0。",
          "alt": "可能是 x 減六等於零，也可能是七 x 加五十等於零。",
          "prompt": "兩個因式相乘等於零，代表什麼？",
          "start": 143.4,
          "reveal": 148.0,
          "img": "work/solutions/page57/01-13.png",
          "width": 263
        },
        {
          "title": "解第一個方程式",
          "eq": "x-6=0\\ \\Rightarrow\\ x=6",
          "desc": "減 6 移到右邊變成加 6。",
          "alt": "先看第一個。減六移到右邊，變成加六，得到 x 等於六。",
          "cue": "－6 → ＋6",
          "start": 152.5,
          "reveal": 152.5,
          "img": "work/solutions/page57/01-14.png",
          "width": 192
        },
        {
          "title": "解第二個方程式",
          "eq": "7x=-50",
          "desc": "加 50 移到右邊變成減 50。",
          "alt": "再看第二個。加五十移到右邊，變成減五十。所以七 x 等於負五十。",
          "cue": "＋50 → －50",
          "start": 158.2,
          "reveal": 158.2,
          "img": "work/solutions/page57/01-15.png",
          "width": 108
        },
        {
          "title": "除以係數 7",
          "eq": "x=-\\frac{50}{7}",
          "desc": "負數不能表示花的朵數。",
          "alt": "負五十除以七，得到負的七分之五十。朵數不可能是負的，這個解不合題意。",
          "start": 165.3,
          "reveal": 165.3,
          "img": "work/solutions/page57/01-16.png",
          "width": 89
        },
        {
          "title": "回算一朵的價格",
          "eq": "7\\times 6+8=50",
          "desc": "代入 6 朵，每朵 50 元。",
          "alt": "七乘以六，再加八，算出每朵五十元。",
          "prompt": "如果買六朵，一朵是多少元？",
          "start": 172.2,
          "reveal": 176.6,
          "img": "work/solutions/page57/01-17.png",
          "width": 148
        },
        {
          "title": "答　一束有 6 朵",
          "eq": "6\\times50=300",
          "desc": "6 朵的總價正好是 300 元。",
          "alt": "六朵，每朵五十元，一共三百元，和實付金額相同。靜如買了六朵康乃馨。",
          "start": 180.4,
          "reveal": 180.4,
          "img": "work/solutions/page57/01-18.png",
          "width": 131
        }
      ],
      "ow": 462,
      "video": "work/videos/page57/01.mp4",
      "duration": 188.807,
      "orig": "work/questions/page57/01.png"
    },
    {
      "name": "熟練 1｜公益捐款",
      "problem": "艾美與洛基參加公益活動，已知艾美捐助的金額為洛基捐助金額的 2 倍少 40 元，若將兩人捐助的金額相乘得 24000，則艾美與洛基分別捐助多少元？",
      "instruction": "",
      "q": "work/questions/page57/02.png",
      "w": 445,
      "steps": [
        {
          "title": "設洛基捐 x 元",
          "eq": "x>0",
          "desc": "艾美的金額是拿洛基的來比較。",
          "alt": "題目用洛基的金額來描述艾美捐了多少。所以先設洛基捐了 x 元。",
          "prompt": "先設誰的金額，另一個人會比較好寫？",
          "start": 0,
          "reveal": 4.9,
          "img": "work/solutions/page57/02-01.png",
          "width": 55
        },
        {
          "title": "表示艾美的捐款",
          "eq": "2x-40",
          "desc": "洛基金額的 2 倍，再減 40 元。",
          "alt": "先把洛基的金額乘以二，再減四十。艾美就捐了二 x 減四十元。",
          "start": 11.0,
          "reveal": 11.0,
          "img": "work/solutions/page57/02-02.png",
          "width": 78
        },
        {
          "title": "兩筆金額相乘",
          "eq": "x(2x-40)=24000",
          "desc": "題目給的是兩筆金額的乘積。",
          "alt": "題目說相乘。用 x 乘上整個括號，二 x 減四十，等於兩萬四千。",
          "prompt": "這裡的兩萬四千，是和，還是積？",
          "start": 17.2,
          "reveal": 22.1,
          "img": "work/solutions/page57/02-03.png",
          "width": 205
        },
        {
          "title": "用分配律展開",
          "eq": "2x^2-40x=24000",
          "desc": "x 分別乘以 2x 和負 40。",
          "alt": "x 乘二 x 是二 x 平方。再用 x 乘負四十，得到負四十 x。",
          "start": 28.5,
          "reveal": 28.5,
          "img": "work/solutions/page57/02-04.png",
          "width": 200
        },
        {
          "title": "各項都除以 2",
          "eq": "x^2-20x=12000",
          "desc": "讓二次項係數變成 1，方便配方。",
          "alt": "每一項都除以二，得到 x 平方減二十 x，等於一萬兩千。",
          "start": 34.4,
          "reveal": 34.4,
          "img": "work/solutions/page57/02-05.png",
          "width": 186
        },
        {
          "title": "一次項係數取一半",
          "eq": "(-20)\\div 2=-10",
          "desc": "係數是負 20，要連負號一起算。",
          "alt": "係數是負二十。負二十除以二，等於負十。",
          "prompt": "準備配方，一次項係數是多少？",
          "start": 39.4,
          "reveal": 44.0,
          "img": "work/solutions/page57/02-06.png",
          "width": 178
        },
        {
          "title": "把負 10 平方",
          "eq": "(-10)^2=100",
          "desc": "負 10 乘以負 10 是正 100。",
          "alt": "把負十整個平方，就得到要補的一百。",
          "start": 48.8,
          "reveal": 48.8,
          "img": "work/solutions/page57/02-07.png",
          "width": 147
        },
        {
          "title": "等號兩邊都補 100",
          "eq": "x^2-20x+100=12000+100",
          "desc": "兩邊補相同的數，等式才成立。",
          "alt": "左邊多了一百，為了讓等式成立，右邊也要加一百。看一下，兩邊紅色的數一樣。",
          "prompt": "如果左邊加一百，右邊要怎麼辦？",
          "extra": [
            {
              "title": "先看左邊",
              "eq": "x^2-20x+100=12000+?",
              "desc": "右邊該補多少？",
              "alt": "左邊加上一百，右邊的問號該填多少呢？",
              "start": 56.8,
              "img": "work/solutions/page57/02-08-sub11.png",
              "width": 287
            }
          ],
          "start": 52.1,
          "reveal": 61.5,
          "img": "work/solutions/page57/02-08.png",
          "width": 316
        },
        {
          "title": "左邊合成完全平方式",
          "eq": "(x-10)^2=12000+100",
          "desc": "括號裡用剛才取一半得到的負 10。",
          "alt": "剛才取一半得到負十，所以左邊可以合成，x 減十，整個括號的平方。",
          "start": 69.0,
          "reveal": 69.0,
          "img": "work/solutions/page57/02-09.png",
          "width": 257
        },
        {
          "title": "先算右邊",
          "eq": "(x-10)^2=12100",
          "desc": "12000 加上 100 等於 12100。",
          "alt": "右邊一萬兩千加一百，等於一萬兩千一百。",
          "start": 75.1,
          "reveal": 75.1,
          "img": "work/solutions/page57/02-10.png",
          "width": 191
        },
        {
          "title": "取正、負平方根",
          "eq": "x-10=\\pm 110",
          "desc": "正 110 和負 110 的平方都符合。",
          "alt": "所以 x 減十，等於正負一百一十。",
          "prompt": "哪兩個數的平方，等於一萬兩千一百？",
          "extra": [
            {
              "title": "試算平方",
              "eq": "110^2=12100",
              "desc": "再想想它的相反數。",
              "alt": "一百一十的平方符合。別忘了，負一百一十的平方也一樣。",
              "start": 83.8,
              "img": "work/solutions/page57/02-11-sub16.png",
              "width": 148
            }
          ],
          "start": 78.9,
          "reveal": 89.4,
          "img": "work/solutions/page57/02-11.png",
          "width": 158
        },
        {
          "title": "把減 10 移到右邊",
          "eq": "x=10\\pm110",
          "desc": "減 10 移到右邊變成加 10。",
          "alt": "減十移到右邊變成加十。整理一下，x 等於十，正負一百一十。",
          "cue": "－10 → ＋10",
          "start": 92.8,
          "reveal": 92.8,
          "img": "work/solutions/page57/02-12.png",
          "width": 135
        },
        {
          "title": "排除負值，洛基捐 120 元",
          "eq": "x=120或x=-100",
          "desc": "10＋110＝120，10－110＝－100。",
          "alt": "十加一百一十，是一百二十。十減一百一十，是負一百。捐款不會是負的，所以洛基捐了一百二十元。",
          "start": 99.1,
          "reveal": 99.1,
          "img": "work/solutions/page57/02-13.png",
          "width": 237
        },
        {
          "title": "代回艾美的金額",
          "eq": "2\\times120-40=200",
          "desc": "艾美比洛基捐款的 2 倍少 40 元。",
          "alt": "把一百二十代回二 x 減四十。兩倍是兩百四十，再減四十，艾美捐了兩百元。",
          "prompt": "剛才求出的是洛基的金額，艾美呢？",
          "start": 109.0,
          "reveal": 113.8,
          "img": "work/solutions/page57/02-14.png",
          "width": 205
        },
        {
          "title": "依題目順序回答",
          "eq": "200\\times120=24000",
          "desc": "艾美捐 200 元，洛基捐 120 元。",
          "alt": "兩百乘一百二十，正好是兩萬四千。依照題目的順序，艾美捐兩百元，洛基捐一百二十元。",
          "start": 121.3,
          "reveal": 121.3,
          "img": "work/solutions/page57/02-15.png",
          "width": 202
        }
      ],
      "orig": "work/questions/page57/02.png",
      "ow": 445,
      "video": "work/videos/page57/02.mp4",
      "duration": 130.92
    },
    {
      "name": "類題 2｜連續負整數",
      "problem": "有三個連續負整數，它們的平方和為 245，求此連續三個負整數。",
      "instruction": "",
      "q": "work/questions/page57/03.png",
      "w": 462,
      "steps": [
        {
          "title": "設中間的數是 x",
          "eq": "x-1,\\quad x,\\quad x+1",
          "desc": "連續整數往左減 1，往右加 1。",
          "alt": "把中間的數設成 x。小一的就是 x 減一，大一的就是 x 加一。這樣寫，左右剛好對稱。",
          "prompt": "三個連續整數，選哪一個當 x 比較方便？",
          "start": 0,
          "reveal": 5.2,
          "img": "work/solutions/page57/03-01.png",
          "width": 179
        },
        {
          "title": "三個數各自平方再相加",
          "eq": "(x-1)^2+x^2+(x+1)^2=245",
          "desc": "平方和要先平方，再求和。",
          "alt": "是先把每個數各自平方，再加起來。所以兩旁的數都要用括號括起來，整個平方，最後的和是兩百四十五。",
          "prompt": "平方和，是先加還是先平方？",
          "start": 13.8,
          "reveal": 18.2,
          "img": "work/solutions/page57/03-02.png",
          "width": 307
        },
        {
          "title": "展開第一個平方",
          "eq": "(x-1)^2=x^2-2x+1",
          "desc": "中間項是 2 乘 x 再乘負 1。",
          "alt": "先展開 x 減一的平方。中間項是負二 x，最後一項是負一的平方，等於一。",
          "start": 27.7,
          "reveal": 27.7,
          "img": "work/solutions/page57/03-03.png",
          "width": 218
        },
        {
          "title": "展開第三個平方",
          "eq": "(x+1)^2=x^2+2x+1",
          "desc": "這次中間項是正的 2x。",
          "alt": "再展開 x 加一的平方。這一次，中間項是正二 x。",
          "start": 34.8,
          "reveal": 34.8,
          "img": "work/solutions/page57/03-04.png",
          "width": 218
        },
        {
          "title": "找出互相抵消的項",
          "eq": "(x^2-2x+1)+x^2+(x^2+2x+1)=245",
          "desc": "負 2x 加 2x 等於 0。",
          "alt": "負二 x 和正二 x 加起來等於零。這就是剛才選中間那個數當 x 的好處。",
          "prompt": "把兩個展開式放回去，哪兩項會抵消？",
          "start": 40.0,
          "reveal": 45.1,
          "img": "work/solutions/page57/03-05.png",
          "width": 398
        },
        {
          "title": "合併同類項",
          "eq": "3x^2+2=245",
          "desc": "三個 x² 相加，另有兩個 1。",
          "alt": "還有三個 x 平方，以及一加一。所以三 x 平方加二，等於兩百四十五。",
          "start": 51.6,
          "reveal": 51.6,
          "img": "work/solutions/page57/03-06.png",
          "width": 147
        },
        {
          "title": "把加 2 移到右邊",
          "eq": "3x^2=245-2=243",
          "desc": "加 2 移到右邊變成減 2。",
          "alt": "加二移到右邊，變成減二。兩百四十五減二，等於兩百四十三。",
          "cue": "＋2 → －2",
          "start": 58.1,
          "reveal": 58.1,
          "img": "work/solutions/page57/03-07.png",
          "width": 214
        },
        {
          "title": "除以係數 3",
          "eq": "x^2=243\\div 3=81",
          "desc": "三個 x² 共 243，一個就是 81。",
          "alt": "把兩百四十三除以三，得到 x 平方等於八十一。",
          "start": 64.3,
          "reveal": 64.3,
          "img": "work/solutions/page57/03-08.png",
          "width": 183
        },
        {
          "title": "取正、負平方根",
          "eq": "x=\\pm 9",
          "desc": "9 和負 9 的平方都是 81。",
          "alt": "九和負九的平方都是八十一，所以方程式有兩個解。",
          "prompt": "平方等於八十一，只有九嗎？",
          "start": 68.5,
          "reveal": 72.8,
          "img": "work/solutions/page57/03-09.png",
          "width": 81
        },
        {
          "title": "只保留負的解",
          "eq": "x=-9",
          "desc": "中間的數也必須是負整數。",
          "alt": "題目指定三個都是負整數。因此中間的數只能是負九。",
          "prompt": "哪一個解符合題意？",
          "start": 77.3,
          "reveal": 80.8,
          "img": "work/solutions/page57/03-10.png",
          "width": 78
        },
        {
          "title": "算出左右兩個數",
          "eq": "-9-1=-10,\\quad -9+1=-8",
          "desc": "比負 9 小 1 是負 10，大 1 是負 8。",
          "alt": "負九再減一，往左走一格是負十。負九加一，往右走一格是負八。",
          "start": 86.1,
          "reveal": 86.1,
          "img": "work/solutions/page57/03-11.png",
          "width": 329
        },
        {
          "title": "驗算　100＋81＋64＝245",
          "eq": "(-10)^2+(-9)^2+(-8)^2=245",
          "desc": "答案是負 10、負 9、負 8。",
          "alt": "這三個數的平方，分別是一百、八十一和六十四。加起來正好是兩百四十五。所以答案是負十、負九、負八。",
          "start": 92.4,
          "reveal": 92.4,
          "img": "work/solutions/page57/03-12.png",
          "width": 318
        }
      ],
      "orig": "work/questions/page57/03.png",
      "ow": 462,
      "video": "work/videos/page57/03.mp4",
      "duration": 103.914
    },
    {
      "name": "熟練 2｜相差 2 的正整數",
      "problem": "有兩個正整數，它們相差 2，且相乘為 360，求此兩正整數。",
      "instruction": "",
      "q": "work/questions/page57/04.png",
      "w": 445,
      "steps": [
        {
          "title": "設較小的正整數是 x",
          "eq": "x>0",
          "desc": "先從較小的數開始。",
          "alt": "我們先把較小的正整數設成 x。記住，x 一定大於零。",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page57/04-01.png",
          "width": 55
        },
        {
          "title": "寫出較大的數",
          "eq": "x+2",
          "desc": "用較小的數加 2，就得到較大的數。",
          "alt": "從較小的數往上加二，所以較大的數是 x 加二。",
          "prompt": "兩數相差二，較大的數怎麼寫？",
          "start": 5.3,
          "reveal": 9.7,
          "img": "work/solutions/page57/04-02.png",
          "width": 51
        },
        {
          "title": "用乘積列方程式",
          "eq": "x(x+2)=360",
          "desc": "較小的數乘以較大的數是 360。",
          "alt": "把兩個數相乘。用 x 乘以整個括號，x 加二，等於三百六十。",
          "start": 13.9,
          "reveal": 13.9,
          "img": "work/solutions/page57/04-03.png",
          "width": 152
        },
        {
          "title": "分配乘開",
          "eq": "x^2+2x=360",
          "desc": "x 要分別乘以 x 和 2。",
          "alt": "x 乘 x 是 x 平方，x 乘二是二 x。",
          "start": 19.9,
          "reveal": 19.9,
          "img": "work/solutions/page57/04-04.png",
          "width": 146
        },
        {
          "title": "把 360 移到左邊",
          "eq": "x^2+2x-360=0",
          "desc": "右邊變成 0，準備因式分解。",
          "alt": "加三百六十移到左邊，變成減三百六十。",
          "cue": "＋360 → －360",
          "start": 23.5,
          "reveal": 23.5,
          "img": "work/solutions/page57/04-05.png",
          "width": 185
        },
        {
          "title": "找一正一負的兩個數",
          "eq": "20\\times(-18)=-360",
          "desc": "乘積是負數，兩數必須異號。",
          "alt": "先試二十和負十八。它們相乘，正好是負三百六十。",
          "prompt": "哪兩個數相乘是負三百六十，相加又是二？",
          "extra": [
            {
              "title": "先找相差 2 的因數",
              "eq": "18\\times20=360",
              "desc": "相加要是正 2，絕對值大的取正。",
              "alt": "先看三百六十。十八乘二十是三百六十，兩個因數剛好差二。",
              "start": 32.8,
              "img": "work/solutions/page57/04-06-sub7.png",
              "width": 148
            }
          ],
          "start": 27.3,
          "reveal": 39.2,
          "img": "work/solutions/page57/04-06.png",
          "width": 212
        },
        {
          "title": "檢查一次項係數",
          "eq": "20+(-18)=2",
          "desc": "兩數相加就是 x 的係數。",
          "alt": "二十加上負十八，得到正二，剛好等於一次項係數。",
          "start": 44.7,
          "reveal": 44.7,
          "img": "work/solutions/page57/04-07.png",
          "width": 162
        },
        {
          "title": "寫成兩個因式相乘",
          "eq": "(x-18)(x+20)=0",
          "desc": "將負 18 和正 20 分別放進括號。",
          "alt": "所以左邊可以分解成，x 減十八，乘以 x 加二十。",
          "start": 49.3,
          "reveal": 49.3,
          "img": "work/solutions/page57/04-08.png",
          "width": 209
        },
        {
          "title": "令各因式等於 0",
          "eq": "x-18=0或x+20=0",
          "desc": "乘積是 0，至少有一個因式是 0。",
          "alt": "可能是 x 減十八等於零，也可能是 x 加二十等於零。",
          "start": 53.9,
          "reveal": 53.9,
          "img": "work/solutions/page57/04-09.png",
          "width": 263
        },
        {
          "title": "分別移項求解",
          "eq": "x=18或x=-20",
          "desc": "減 18 變加 18，加 20 變減 20。",
          "alt": "減十八移到右邊變成加十八。另一式，加二十移到右邊變成減二十。所以 x 可能是十八，也可能是負二十。",
          "start": 58.3,
          "reveal": 58.3,
          "img": "work/solutions/page57/04-10.png",
          "width": 210
        },
        {
          "title": "保留正整數",
          "eq": "x=18",
          "desc": "負 20 不合題意，較小的數是 18。",
          "alt": "題目要的是正整數，負二十不合題意，留下十八。",
          "prompt": "這兩個解都能用嗎？",
          "start": 68.4,
          "reveal": 71.9,
          "img": "work/solutions/page57/04-11.png",
          "width": 72
        },
        {
          "title": "求較大的數",
          "eq": "18+2=20",
          "desc": "把 18 代回 x＋2。",
          "alt": "十八是較小的數，加二就得到較大的數，二十。",
          "start": 76.4,
          "reveal": 76.4,
          "img": "work/solutions/page57/04-12.png",
          "width": 126
        },
        {
          "title": "驗算差與乘積",
          "eq": "20-18=2,\\quad18\\times20=360",
          "desc": "兩個正整數是 18 和 20。",
          "alt": "二十減十八等於二，十八乘二十也確實等於三百六十。因此兩個正整數是十八和二十。",
          "start": 80.6,
          "reveal": 80.6,
          "img": "work/solutions/page57/04-13.png",
          "width": 299
        }
      ],
      "orig": "work/questions/page57/04.png",
      "ow": 445,
      "video": "work/videos/page57/04.mp4",
      "duration": 89.782
    }
  ]
};
