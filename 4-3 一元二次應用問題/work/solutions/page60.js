lessons[60] = {
  "title": "4-3 自我磨練",
  "tip": "列式前先確認未知數代表什麼。最後把每個解代回情境，檢查條件、單位和題目問的量。",
  "sections": [
    {
      "no": "1",
      "title": "年齡問題",
      "pp": "186～187",
      "groups": [
        {
          "label": "第 1 題",
          "sub": "自我評量",
          "items": [
            0
          ]
        }
      ]
    },
    {
      "no": "2",
      "title": "連續正奇數",
      "pp": "186～187",
      "groups": [
        {
          "label": "第 2 題",
          "sub": "自我評量",
          "items": [
            1
          ]
        }
      ]
    },
    {
      "no": "3",
      "title": "卡紙與邊框",
      "pp": "186～187",
      "groups": [
        {
          "label": "第 3 題",
          "sub": "自我評量",
          "items": [
            2
          ]
        }
      ]
    },
    {
      "no": "4",
      "title": "舞蹈教室收費",
      "pp": "186～187",
      "groups": [
        {
          "label": "第 4 題",
          "sub": "自我評量",
          "items": [
            3
          ]
        }
      ]
    },
    {
      "no": "5",
      "title": "正方形變長方形",
      "pp": "186～187",
      "groups": [
        {
          "label": "第 5 題",
          "sub": "自我評量",
          "items": [
            4
          ]
        }
      ]
    }
  ],
  "units": [
    {
      "name": "第 1 題｜媽媽目前的年齡",
      "problem": "媽媽目前比女兒大 30 歲。3 年前，女兒年齡的平方等於當時媽媽的年齡，求媽媽目前的年齡。",
      "w": 820,
      "instruction": "",
      "q": "work/questions/page60/01-narrow.png",
      "steps": [
        {
          "title": "設女兒目前 x 歲",
          "eq": "x,\\quad x+30",
          "desc": "媽媽比女兒大 30 歲。",
          "alt": "先把女兒現在的年齡設成 x 歲。媽媽大三十歲，所以媽媽現在是 x 加三十歲。",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page60/01-01.png",
          "width": 110
        },
        {
          "title": "回到三年前",
          "eq": "x-3,\\quad (x+30)-3",
          "desc": "兩人的年齡都要減 3。",
          "alt": "女兒三年前是 x 減三歲。媽媽也要從現在的 x 加三十，再減三歲。",
          "prompt": "回到三年前，只有女兒要減三嗎？",
          "start": 7.3,
          "reveal": 12.0,
          "img": "work/solutions/page60/01-02.png",
          "width": 208
        },
        {
          "title": "整理媽媽當時的年齡",
          "eq": "(x+30)-3=x+27",
          "desc": "30 減 3 等於 27。",
          "alt": "三十減三是二十七。所以媽媽當時是 x 加二十七歲。",
          "start": 18.6,
          "reveal": 18.6,
          "img": "work/solutions/page60/01-03.png",
          "width": 217
        },
        {
          "title": "用三年前的年齡列式",
          "eq": "(x-3)^2=x+27",
          "desc": "女兒當時的年齡要整個平方。",
          "alt": "把女兒三年前的年齡，x 減三，整個括號平方。這才等於媽媽三年前的年齡。",
          "prompt": "要平方的是現在的年齡，還是三年前的年齡？",
          "start": 24.2,
          "reveal": 29.5,
          "img": "work/solutions/page60/01-04.png",
          "width": 175
        },
        {
          "title": "用差的平方公式展開",
          "eq": "x^2-6x+9=x+27",
          "desc": "中間項是 2 乘 x 再乘負 3。",
          "alt": "展開左邊。第一項是 x 平方，中間項是負六 x，最後一項是九。",
          "start": 36.7,
          "reveal": 36.7,
          "img": "work/solutions/page60/01-05.png",
          "width": 211
        },
        {
          "title": "把右邊兩項移到左邊",
          "eq": "x^2-6x-x+9-27=0",
          "desc": "加 x 變減 x，加 27 變減 27。",
          "alt": "右邊的加 x 移過來變成減 x。加二十七移過來變成減二十七。",
          "cue": "＋x、＋27 → －x、－27",
          "start": 43.0,
          "reveal": 43.0,
          "img": "work/solutions/page60/01-06.png",
          "width": 250
        },
        {
          "title": "合併同類項",
          "eq": "x^2-7x-18=0",
          "desc": "負 6x 減 x 得負 7x，9 減 27 得負 18。",
          "alt": "負六 x 再減一個 x，得到負七 x。九減二十七，得到負十八。",
          "start": 48.8,
          "reveal": 48.8,
          "img": "work/solutions/page60/01-07.png",
          "width": 171
        },
        {
          "title": "左欄拆出二次項",
          "eq": "x\\times x=x^2",
          "desc": "左欄上下各填一個 x。",
          "alt": "用十字交乘法。左欄上面和下面各寫一個 x。直著乘，就是 x 平方。",
          "ab": [
            -9,
            2
          ],
          "cross": 1,
          "prompt": "先看二次項，哪兩項相乘是 x 平方？",
          "start": 54.7,
          "reveal": 59.8,
          "img": "work/solutions/page60/01-08.png",
          "width": 486
        },
        {
          "title": "右欄拆出常數項",
          "eq": "(-9)\\times 2=-18",
          "desc": "右上填負9，右下填正2。",
          "alt": "試著在右上角填負九，右下角填正二。直著乘等於負十八。",
          "ab": [
            -9,
            2
          ],
          "cross": 2,
          "extra": [
            {
              "title": "先決定正負號",
              "eq": "9\\times 2=18",
              "desc": "兩數必須一正一負。",
              "alt": "九乘以二等於十八。乘積是負數，所以一個是正數，另一個是負數。",
              "stage": "pair",
              "cross": 2,
              "ab": [
                -9,
                2
              ],
              "start": 71.5,
              "img": "work/solutions/page60/01-09-sub12.png",
              "width": 486
            }
          ],
          "prompt": "乘積是負十八，正負號怎麼選？",
          "start": 67.0,
          "reveal": 77.9,
          "img": "work/solutions/page60/01-09.png",
          "width": 486
        },
        {
          "title": "第一條斜線　左上到右下",
          "eq": "x\\times 2=2x",
          "desc": "藍線從左上到右下，x × (2)＝2x。",
          "alt": "相乘得到二 x，寫在右下方。",
          "ab": [
            -9,
            2
          ],
          "cross": 3,
          "extra": [
            {
              "title": "左上連到右下",
              "eq": "x\\times 2=?",
              "desc": "藍線連接左上和右下。",
              "alt": "從左上角的 x，連到右下角的正二。",
              "stage": "line",
              "cross": 3,
              "ab": [
                -9,
                2
              ],
              "start": 87.2,
              "img": "work/solutions/page60/01-10-sub15.png",
              "width": 486
            }
          ],
          "prompt": "先看藍色的斜線。",
          "start": 83.7,
          "reveal": 90.6,
          "img": "work/solutions/page60/01-10.png",
          "width": 486
        },
        {
          "title": "第二條斜線　左下到右上",
          "eq": "x\\times (-9)=-9x",
          "desc": "橘線從左下到右上，x × (－9)＝－9x。",
          "alt": "相乘得到負九 x，寫在右上方。",
          "ab": [
            -9,
            2
          ],
          "cross": 4,
          "extra": [
            {
              "title": "左下連到右上",
              "eq": "x\\times (-9)=?",
              "desc": "橘線連接左下和右上。",
              "alt": "沿著橘線，從左下角的 x，連到右上角的負九。",
              "stage": "line",
              "cross": 4,
              "ab": [
                -9,
                2
              ],
              "start": 97.5,
              "img": "work/solutions/page60/01-11-sub18.png",
              "width": 486
            }
          ],
          "prompt": "另一條斜線的乘積是多少？",
          "start": 93.5,
          "reveal": 101.9,
          "img": "work/solutions/page60/01-11.png",
          "width": 486
        },
        {
          "title": "核對一次項",
          "eq": "2x+(-9x)=-7x",
          "desc": "交叉乘積相加，正好等於原來的一次項。",
          "alt": "得到負七 x，跟原式的一次項相同，所以這樣排是對的。",
          "ab": [
            -9,
            2
          ],
          "cross": 5,
          "extra": [
            {
              "title": "交叉乘積相加",
              "eq": "2x+(-9x)=?",
              "desc": "把藍色和橘色的兩項相加。",
              "alt": "把二 x加上負九 x。",
              "stage": "sum",
              "cross": 5,
              "ab": [
                -9,
                2
              ],
              "start": 109.0,
              "img": "work/solutions/page60/01-12-sub21.png",
              "width": 486
            }
          ],
          "prompt": "怎麼知道這兩個數選對了？",
          "start": 105.0,
          "reveal": 111.2,
          "img": "work/solutions/page60/01-12.png",
          "width": 486
        },
        {
          "title": "橫著讀出兩個因式",
          "eq": "(x-9)(x+2)=0",
          "desc": "上排是 x－9，下排是 x＋2。",
          "alt": "把兩個括號相乘，等於零。",
          "ab": [
            -9,
            2
          ],
          "cross": 6,
          "extra": [
            {
              "title": "先讀上排",
              "eq": "(x-9)",
              "desc": "上排組成第一個因式。",
              "alt": "橫著讀。上排是 x 減九，放進第一個括號。",
              "stage": "upper",
              "cross": 6,
              "ab": [
                -9,
                2
              ],
              "start": 119.4,
              "img": "work/solutions/page60/01-13-sub24.png",
              "width": 486
            },
            {
              "title": "再讀下排",
              "eq": "(x+2)",
              "desc": "下排組成第二個因式。",
              "alt": "下排是 x 加二，放進第二個括號。",
              "stage": "lower",
              "cross": 6,
              "ab": [
                -9,
                2
              ],
              "start": 124.1,
              "img": "work/solutions/page60/01-13-sub25.png",
              "width": 486
            }
          ],
          "prompt": "兩個括號怎麼寫？",
          "start": 116.1,
          "reveal": 127.5,
          "img": "work/solutions/page60/01-13.png",
          "width": 486
        },
        {
          "title": "令各因式等於 0",
          "eq": "x-9=0或x+2=0",
          "desc": "乘積是 0，至少有一個因式是 0。",
          "alt": "可能是 x 減九等於零，也可能是 x 加二等於零。",
          "start": 130.3,
          "reveal": 130.3,
          "img": "work/solutions/page60/01-14.png",
          "width": 236
        },
        {
          "title": "分別移項求解",
          "eq": "x=9或x=-2",
          "desc": "－9 移項變 ＋9，＋2 移項變 －2。",
          "alt": "第一式，減九移到右邊變成加九，得到 x 等於九。第二式，加二移項變成減二，得到 x 等於負二。",
          "start": 134.4,
          "reveal": 134.4,
          "img": "work/solutions/page60/01-15.png",
          "width": 183
        },
        {
          "title": "選出女兒目前的年齡",
          "eq": "x=9",
          "desc": "負 2 歲不合理，所以女兒現在 9 歲。",
          "alt": "年齡不能是負數，排除負二。女兒現在九歲。",
          "start": 143.2,
          "reveal": 143.2,
          "img": "work/solutions/page60/01-16.png",
          "width": 55
        },
        {
          "title": "換算媽媽目前的年齡",
          "eq": "9+30=39",
          "desc": "媽媽比女兒大 30 歲。",
          "alt": "題目問媽媽現在幾歲。女兒九歲，再加三十，媽媽就是三十九歲。",
          "prompt": "九歲是誰的年齡？",
          "start": 148.2,
          "reveal": 151.5,
          "img": "work/solutions/page60/01-17.png",
          "width": 126
        },
        {
          "title": "驗算　媽媽現在 39 歲",
          "eq": "(9-3)^2=6^2=36=39-3",
          "desc": "三年前女兒 6 歲，媽媽 36 歲。",
          "alt": "三年前，女兒六歲，媽媽三十六歲。六的平方正好等於三十六，所以媽媽目前三十九歲。",
          "start": 158.1,
          "reveal": 158.1,
          "img": "work/solutions/page60/01-18.png",
          "width": 282
        }
      ],
      "orig": "work/questions/page60/01.png",
      "ow": 820,
      "video": "work/videos/page60/01.mp4",
      "duration": 167.674,
      "narrow": true
    },
    {
      "name": "第 2 題｜連續正奇數",
      "problem": "有三個連續正奇數，它們的平方和為 251，求這三個數。",
      "w": 566,
      "instruction": "",
      "q": "work/questions/page60/02-narrow.png",
      "steps": [
        {
          "title": "找出相鄰奇數的差",
          "eq": "3-1=2,\\quad5-3=2",
          "desc": "相鄰奇數每次相差 2。",
          "alt": "先看一、三、五。三減一是二，五減三也是二。相鄰的奇數相差二。",
          "prompt": "連續奇數會相差一嗎？",
          "start": 0,
          "reveal": 3.8,
          "img": "work/solutions/page60/02-01.png",
          "width": 219
        },
        {
          "title": "設中間的奇數為 x",
          "eq": "x-2,\\quad x,\\quad x+2",
          "desc": "往前減 2，往後加 2。",
          "alt": "把中間的正奇數設為 x。前一個是 x 減二，後一個是 x 加二。",
          "start": 11.3,
          "reveal": 11.3,
          "img": "work/solutions/page60/02-02.png",
          "width": 179
        },
        {
          "title": "用平方和列式",
          "eq": "(x-2)^2+x^2+(x+2)^2=251",
          "desc": "三個數各自平方，再相加。",
          "alt": "每個數都先平方，再加起來，總和是兩百五十一。第一個和第三個數都要加上括號。",
          "start": 17.1,
          "reveal": 17.1,
          "img": "work/solutions/page60/02-03.png",
          "width": 307
        },
        {
          "title": "展開第一個平方",
          "eq": "(x-2)^2=x^2-4x+4",
          "desc": "中間項是 2 乘 x 再乘負 2。",
          "alt": "先展開 x 減二的平方。得到 x 平方減四 x 加四。",
          "start": 24.7,
          "reveal": 24.7,
          "img": "work/solutions/page60/02-04.png",
          "width": 218
        },
        {
          "title": "展開第三個平方",
          "eq": "(x+2)^2=x^2+4x+4",
          "desc": "這次中間項是正 4x。",
          "alt": "再展開 x 加二的平方。得到 x 平方加四 x 加四。",
          "start": 29.7,
          "reveal": 29.7,
          "img": "work/solutions/page60/02-05.png",
          "width": 218
        },
        {
          "title": "一次項互相抵消",
          "eq": "(x^2-4x+4)+x^2+(x^2+4x+4)=251",
          "desc": "負 4x 和正 4x 的和是 0。",
          "alt": "把兩個展開式放回去。紅色的負四 x 和正四 x 相加，剛好抵消。",
          "prompt": "哪兩項相加會等於零？",
          "start": 34.7,
          "reveal": 38.4,
          "img": "work/solutions/page60/02-06.png",
          "width": 398
        },
        {
          "title": "合併同類項",
          "eq": "3x^2+8=251",
          "desc": "三個 x²，加上兩個 4。",
          "alt": "剩下三個 x 平方，還有四加四。所以三 x 平方加八，等於兩百五十一。",
          "start": 44.7,
          "reveal": 44.7,
          "img": "work/solutions/page60/02-07.png",
          "width": 147
        },
        {
          "title": "把加 8 移到右邊",
          "eq": "3x^2=251-8=243",
          "desc": "加 8 移到右邊變減 8。",
          "alt": "加八移到右邊變成減八。兩百五十一減八，等於兩百四十三。",
          "cue": "＋8 → －8",
          "start": 51.6,
          "reveal": 51.6,
          "img": "work/solutions/page60/02-08.png",
          "width": 214
        },
        {
          "title": "除以係數 3",
          "eq": "x^2=243\\div3=81",
          "desc": "243 除以 3 等於 81。",
          "alt": "兩百四十三除以三，得到 x 平方等於八十一。",
          "start": 57.4,
          "reveal": 57.4,
          "img": "work/solutions/page60/02-09.png",
          "width": 183
        },
        {
          "title": "取正、負平方根",
          "eq": "x=\\pm9",
          "desc": "正 9 和負 9 的平方都是 81。",
          "alt": "九和負九的平方都是八十一，開平方根要先寫正負九。",
          "start": 61.4,
          "reveal": 61.4,
          "img": "work/solutions/page60/02-10.png",
          "width": 81
        },
        {
          "title": "保留正奇數",
          "eq": "x=9",
          "desc": "題目要正奇數，排除負 9。",
          "alt": "這題指定正奇數，所以中間的數只能是九。",
          "prompt": "哪一個解符合題目的正奇數條件？",
          "start": 66.2,
          "reveal": 70.8,
          "img": "work/solutions/page60/02-11.png",
          "width": 55
        },
        {
          "title": "算出前後兩個奇數",
          "eq": "9-2=7,\\quad9+2=11",
          "desc": "比 9 小 2 和大 2 的奇數分別是 7、11。",
          "alt": "九減二是七，九加二是十一。",
          "start": 74.8,
          "reveal": 74.8,
          "img": "work/solutions/page60/02-12.png",
          "width": 233
        },
        {
          "title": "答　7、9、11",
          "eq": "7^2+9^2+11^2=49+81+121=251",
          "desc": "三個數都是正奇數，平方和也符合。",
          "alt": "七、九、十一的平方分別是四十九、八十一和一百二十一。加起來正好是兩百五十一，所以答案是七、九、十一。",
          "start": 77.8,
          "reveal": 77.8,
          "img": "work/solutions/page60/02-13.png",
          "width": 382
        }
      ],
      "orig": "work/questions/page60/02.png",
      "ow": 566,
      "video": "work/videos/page60/02.mp4",
      "duration": 89.23,
      "narrow": true
    },
    {
      "name": "第 3 題｜卡紙與邊框",
      "problem": "長方形卡紙的長比寬多 4 公分。從中間剪掉一個長方形，四周各留 1 公分。剪下的面積比剩餘卡紙多 4 平方公分，求原卡紙的長和寬。",
      "w": 827,
      "instruction": "",
      "q": "work/questions/page60/03-narrow.png",
      "steps": [
        {
          "title": "設原卡紙寬 x 公分",
          "eq": "x,\\quad x+4",
          "desc": "原來的長比寬多 4 公分。",
          "alt": "先看整張卡紙。設原來的寬是 x 公分，長就比它多四公分，是 x 加四。",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page60/03-01.png",
          "width": 97
        },
        {
          "title": "算出剪下部分的寬",
          "eq": "x-1-1=x-2",
          "desc": "上下各留 1 公分，所以 x 必須大於 2。",
          "alt": "看裡面的白色長方形。上面和下面各要留一公分，所以寬是 x 減二。原本的寬必須大於二公分。",
          "prompt": "四周都留一公分，寬總共要減多少？",
          "start": 6.9,
          "reveal": 11.8,
          "img": "work/solutions/page60/03-02.png",
          "width": 173
        },
        {
          "title": "算出剪下部分的長",
          "eq": "(x+4)-1-1=x+2",
          "desc": "左右各留 1 公分。",
          "alt": "長的方向也一樣。左邊和右邊各扣一公分，原來的 x 加四就剩下 x 加二。",
          "start": 20.9,
          "reveal": 20.9,
          "img": "work/solutions/page60/03-03.png",
          "width": 230
        },
        {
          "title": "算整張卡紙的面積",
          "eq": "x(x+4)=x^2+4x",
          "desc": "原來的寬乘以原來的長。",
          "alt": "整張卡紙的面積，是 x 乘以 x 加四。乘開得到 x 平方加四 x。",
          "start": 27.6,
          "reveal": 27.6,
          "img": "work/solutions/page60/03-04.png",
          "width": 187
        },
        {
          "title": "算剪下的白色面積",
          "eq": "(x-2)(x+2)=x^2-4",
          "desc": "利用平方差公式，2 的平方是 4。",
          "alt": "剪下的部分，寬是 x 減二，長是 x 加二。用平方差公式，得到 x 平方減四。",
          "start": 33.8,
          "reveal": 33.8,
          "img": "work/solutions/page60/03-05.png",
          "width": 233
        },
        {
          "title": "算剩餘的灰色面積",
          "eq": "(x^2+4x)-(x^2-4)",
          "desc": "從整張面積扣掉白色面積。",
          "alt": "灰色的邊框，就是整張卡紙，減去中間剪下的白色長方形。減掉的整個式子要加括號。",
          "prompt": "圖上的灰色面積，要用哪兩塊面積相減？",
          "start": 41.3,
          "reveal": 46.5,
          "img": "work/solutions/page60/03-06.png",
          "width": 204
        },
        {
          "title": "去括號並化簡",
          "eq": "x^2+4x-x^2+4=4x+4",
          "desc": "括號前有減號，裡面兩項都要變號。",
          "alt": "減去 x 平方減四，去括號之後是負 x 平方加四。兩個平方項抵消，邊框面積是四 x 加四。",
          "start": 54.3,
          "reveal": 54.3,
          "img": "work/solutions/page60/03-07.png",
          "width": 261
        },
        {
          "title": "用面積差列式",
          "eq": "x^2-4=(4x+4)+4",
          "desc": "剪下面積等於剩餘面積再加 4。",
          "alt": "剪下的白色部分比較大，所以灰色面積要再加四，才等於白色面積。",
          "prompt": "題目說多四平方公分，哪一塊比較大？",
          "start": 62.9,
          "reveal": 68.0,
          "img": "work/solutions/page60/03-08.png",
          "width": 216
        },
        {
          "title": "合併右邊的常數",
          "eq": "x^2-4=4x+8",
          "desc": "4 加 4 得到 8。",
          "alt": "右邊的四加四等於八，所以右邊是四 x 加八。",
          "start": 73.8,
          "reveal": 73.8,
          "img": "work/solutions/page60/03-09.png",
          "width": 158
        },
        {
          "title": "將右邊的兩項移到左邊",
          "eq": "x^2-4x-4-8=0",
          "desc": "加 4x 變減 4x，加 8 變減 8。",
          "alt": "加四 x 移到左邊變成減四 x。加八移到左邊變成減八。原本的負四也要保留。",
          "cue": "＋4x、＋8 → －4x、－8",
          "start": 77.9,
          "reveal": 77.9,
          "img": "work/solutions/page60/03-10.png",
          "width": 198
        },
        {
          "title": "合併常數項",
          "eq": "x^2-4x-12=0",
          "desc": "負 4 減 8 得負 12。",
          "alt": "負四減八等於負十二。整理好，就能做十字交乘。",
          "start": 85.6,
          "reveal": 85.6,
          "img": "work/solutions/page60/03-11.png",
          "width": 171
        },
        {
          "title": "左欄拆出二次項",
          "eq": "x\\times x=x^2",
          "desc": "左欄上下各填一個 x。",
          "alt": "用十字交乘法。左欄上面和下面各寫一個 x。直著乘，就是 x 平方。",
          "ab": [
            -6,
            2
          ],
          "cross": 1,
          "prompt": "先看二次項，哪兩項相乘是 x 平方？",
          "start": 90.8,
          "reveal": 95.8,
          "img": "work/solutions/page60/03-12.png",
          "width": 486
        },
        {
          "title": "右欄拆出常數項",
          "eq": "(-6)\\times 2=-12",
          "desc": "右上填負6，右下填正2。",
          "alt": "試著在右上角填負六，右下角填正二。直著乘等於負十二。",
          "ab": [
            -6,
            2
          ],
          "cross": 2,
          "extra": [
            {
              "title": "先決定正負號",
              "eq": "6\\times 2=12",
              "desc": "兩數必須一正一負。",
              "alt": "六乘以二等於十二。乘積是負數，所以一個是正數，另一個是負數。",
              "stage": "pair",
              "cross": 2,
              "ab": [
                -6,
                2
              ],
              "start": 107.6,
              "img": "work/solutions/page60/03-13-sub17.png",
              "width": 486
            }
          ],
          "prompt": "乘積是負十二，正負號怎麼選？",
          "start": 103.0,
          "reveal": 114.2,
          "img": "work/solutions/page60/03-13.png",
          "width": 486
        },
        {
          "title": "第一條斜線　左上到右下",
          "eq": "x\\times 2=2x",
          "desc": "藍線從左上到右下，x × (2)＝2x。",
          "alt": "相乘得到二 x，寫在右下方。",
          "ab": [
            -6,
            2
          ],
          "cross": 3,
          "extra": [
            {
              "title": "左上連到右下",
              "eq": "x\\times 2=?",
              "desc": "藍線連接左上和右下。",
              "alt": "從左上角的 x，連到右下角的正二。",
              "stage": "line",
              "cross": 3,
              "ab": [
                -6,
                2
              ],
              "start": 123.4,
              "img": "work/solutions/page60/03-14-sub20.png",
              "width": 486
            }
          ],
          "prompt": "先看藍色的斜線。",
          "start": 119.9,
          "reveal": 126.8,
          "img": "work/solutions/page60/03-14.png",
          "width": 486
        },
        {
          "title": "第二條斜線　左下到右上",
          "eq": "x\\times (-6)=-6x",
          "desc": "橘線從左下到右上，x × (－6)＝－6x。",
          "alt": "相乘得到負六 x，寫在右上方。",
          "ab": [
            -6,
            2
          ],
          "cross": 4,
          "extra": [
            {
              "title": "左下連到右上",
              "eq": "x\\times (-6)=?",
              "desc": "橘線連接左下和右上。",
              "alt": "沿著橘線，從左下角的 x，連到右上角的負六。",
              "stage": "line",
              "cross": 4,
              "ab": [
                -6,
                2
              ],
              "start": 133.8,
              "img": "work/solutions/page60/03-15-sub23.png",
              "width": 486
            }
          ],
          "prompt": "另一條斜線的乘積是多少？",
          "start": 129.7,
          "reveal": 138.1,
          "img": "work/solutions/page60/03-15.png",
          "width": 486
        },
        {
          "title": "核對一次項",
          "eq": "2x+(-6x)=-4x",
          "desc": "交叉乘積相加，正好等於原來的一次項。",
          "alt": "得到負四 x，跟原式的一次項相同，所以這樣排是對的。",
          "ab": [
            -6,
            2
          ],
          "cross": 5,
          "extra": [
            {
              "title": "交叉乘積相加",
              "eq": "2x+(-6x)=?",
              "desc": "把藍色和橘色的兩項相加。",
              "alt": "把二 x加上負六 x。",
              "stage": "sum",
              "cross": 5,
              "ab": [
                -6,
                2
              ],
              "start": 145.2,
              "img": "work/solutions/page60/03-16-sub26.png",
              "width": 486
            }
          ],
          "prompt": "怎麼知道這兩個數選對了？",
          "start": 141.2,
          "reveal": 147.4,
          "img": "work/solutions/page60/03-16.png",
          "width": 486
        },
        {
          "title": "橫著讀出兩個因式",
          "eq": "(x-6)(x+2)=0",
          "desc": "上排是 x－6，下排是 x＋2。",
          "alt": "把兩個括號相乘，等於零。",
          "ab": [
            -6,
            2
          ],
          "cross": 6,
          "extra": [
            {
              "title": "先讀上排",
              "eq": "(x-6)",
              "desc": "上排組成第一個因式。",
              "alt": "橫著讀。上排是 x 減六，放進第一個括號。",
              "stage": "upper",
              "cross": 6,
              "ab": [
                -6,
                2
              ],
              "start": 155.7,
              "img": "work/solutions/page60/03-17-sub29.png",
              "width": 486
            },
            {
              "title": "再讀下排",
              "eq": "(x+2)",
              "desc": "下排組成第二個因式。",
              "alt": "下排是 x 加二，放進第二個括號。",
              "stage": "lower",
              "cross": 6,
              "ab": [
                -6,
                2
              ],
              "start": 160.3,
              "img": "work/solutions/page60/03-17-sub30.png",
              "width": 486
            }
          ],
          "prompt": "兩個括號怎麼寫？",
          "start": 152.3,
          "reveal": 163.7,
          "img": "work/solutions/page60/03-17.png",
          "width": 486
        },
        {
          "title": "令各因式等於 0",
          "eq": "x-6=0或x+2=0",
          "desc": "乘積是 0，至少有一個因式是 0。",
          "alt": "可能是 x 減六等於零，也可能是 x 加二等於零。",
          "start": 166.4,
          "reveal": 166.4,
          "img": "work/solutions/page60/03-18.png",
          "width": 236
        },
        {
          "title": "分別移項求解",
          "eq": "x=6或x=-2",
          "desc": "－6 移項變 ＋6，＋2 移項變 －2。",
          "alt": "第一式，減六移到右邊變成加六，得到 x 等於六。第二式，加二移項變成減二，得到 x 等於負二。",
          "start": 170.6,
          "reveal": 170.6,
          "img": "work/solutions/page60/03-19.png",
          "width": 183
        },
        {
          "title": "選出原來的寬",
          "eq": "x>2\\quad\\Rightarrow\\quad x=6",
          "desc": "負 2 不合，原卡紙寬 6 公分。",
          "alt": "寬必須大於二，負二不合題意。所以原本的寬是六公分。",
          "start": 179.4,
          "reveal": 179.4,
          "img": "work/solutions/page60/03-20.png",
          "width": 178
        },
        {
          "title": "算出原來的長",
          "eq": "6+4=10",
          "desc": "原卡紙長 10 公分。",
          "alt": "原來的長比寬多四公分，所以長是六加四，等於十公分。",
          "start": 184.9,
          "reveal": 184.9,
          "img": "work/solutions/page60/03-21.png",
          "width": 109
        },
        {
          "title": "檢查白色和灰色面積",
          "eq": "4\\times8=32,\\quad60-32=28",
          "desc": "整張面積是 60，白色 32，灰色 28。",
          "alt": "整張十乘六是六十。剪下來的部分四乘八是三十二。剩下的邊框面積就是六十減三十二，等於二十八。",
          "start": 190.0,
          "reveal": 190.0,
          "img": "work/solutions/page60/03-22.png",
          "width": 272
        },
        {
          "title": "答　長 10 公分、寬 6 公分",
          "eq": "32-28=4",
          "desc": "剪下的面積確實多 4 平方公分。",
          "alt": "三十二減二十八正好是四，符合條件。原卡紙長十公分，寬六公分。",
          "start": 200.0,
          "reveal": 200.0,
          "img": "work/solutions/page60/03-23.png",
          "width": 122
        }
      ],
      "orig": "work/questions/page60/03.png",
      "ow": 827,
      "video": "work/videos/page60/03.mp4",
      "duration": 207.946,
      "narrow": true
    },
    {
      "name": "第 4 題｜舞蹈教室收費",
      "problem": "預定招收 30 名學生，每人收 1000 元，若人數少於 30，每少 1 人，每人加收 50 元。共收到 31200 元，求學生人數。",
      "w": 822,
      "instruction": "",
      "q": "work/questions/page60/04-narrow.png",
      "steps": [
        {
          "title": "先檢查原定收費",
          "eq": "30\\times1000=30000",
          "desc": "原定總額與實收的 31200 元不同。",
          "alt": "如果三十人各付一千元，總共是三萬元，和題目給的三萬一千兩百元不同。來看少收學生，加收費用的情況。",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page60/04-01.png",
          "width": 202
        },
        {
          "title": "設少了 x 人",
          "eq": "30-x",
          "desc": "實際學生數是原定人數減去 x。",
          "alt": "設比原定少了 x 人，實際招收的學生就有三十減 x 人。",
          "start": 9.5,
          "reveal": 9.5,
          "img": "work/solutions/page60/04-02.png",
          "width": 69
        },
        {
          "title": "算每人實付費用",
          "eq": "1000+50x",
          "desc": "每少 1 人，每人增加 50 元。",
          "alt": "少一人，每位學生要多付五十元。少了 x 人，每人就要付一千加五十 x 元。",
          "start": 14.4,
          "reveal": 14.4,
          "img": "work/solutions/page60/04-03.png",
          "width": 122
        },
        {
          "title": "用總收入列式",
          "eq": "(30-x)(1000+50x)=31200",
          "desc": "人數乘以每人費用。",
          "alt": "實際人數乘上每人費用，等於三萬一千兩百元。",
          "start": 21.5,
          "reveal": 21.5,
          "img": "work/solutions/page60/04-04.png",
          "width": 317
        },
        {
          "title": "分配相乘",
          "eq": "30000+1500x-1000x-50x^2=31200",
          "desc": "30 和負 x 各乘進去兩次。",
          "alt": "先用三十乘進去，得到三萬和一千五百 x。再用負 x 乘進去，得到負一千 x 和負五十 x 平方。",
          "start": 25.8,
          "reveal": 25.8,
          "img": "work/solutions/page60/04-05.png",
          "width": 426
        },
        {
          "title": "合併一次項",
          "eq": "-50x^2+500x+30000=31200",
          "desc": "1500x 減 1000x 是 500x。",
          "alt": "一千五百 x 減一千 x，得到五百 x。把二次項寫在最前面。",
          "start": 34.3,
          "reveal": 34.3,
          "img": "work/solutions/page60/04-06.png",
          "width": 338
        },
        {
          "title": "把 31200 移到左邊",
          "eq": "-50x^2+500x-1200=0",
          "desc": "30000 減 31200 等於負 1200。",
          "alt": "加三萬一千兩百移到左邊變成減三萬一千兩百。三萬減去這個數，剩下負一千兩百。",
          "cue": "＋31200 → －31200",
          "start": 40.0,
          "reveal": 40.0,
          "img": "work/solutions/page60/04-07.png",
          "width": 271
        },
        {
          "title": "各項除以負 50",
          "eq": "x^2-10x+24=0",
          "desc": "500 除以負 50 是負 10。",
          "alt": "每一項都除以負五十。得到 x 平方減十 x 加二十四，等於零。",
          "prompt": "二次項係數是負五十，怎麼把它變成一？",
          "start": 47.5,
          "reveal": 52.7,
          "img": "work/solutions/page60/04-08.png",
          "width": 185
        },
        {
          "title": "左欄拆出二次項",
          "eq": "x\\times x=x^2",
          "desc": "左欄上下各填一個 x。",
          "alt": "用十字交乘法。左欄上面和下面各寫一個 x。直著乘，就是 x 平方。",
          "ab": [
            -4,
            -6
          ],
          "cross": 1,
          "prompt": "先看二次項，哪兩項相乘是 x 平方？",
          "start": 58.7,
          "reveal": 63.7,
          "img": "work/solutions/page60/04-09.png",
          "width": 486
        },
        {
          "title": "右欄拆出常數項",
          "eq": "(-4)\\times (-6)=24",
          "desc": "右上填負4，右下填負6。",
          "alt": "試著在右上角填負四，右下角填負六。直著乘等於二十四。",
          "ab": [
            -4,
            -6
          ],
          "cross": 2,
          "extra": [
            {
              "title": "先決定正負號",
              "eq": "4\\times 6=24",
              "desc": "兩數都要是負數。",
              "alt": "四乘以六等於二十四。乘積是正數，兩數要同號。一次項係數是負的，所以兩個都用負數。",
              "stage": "pair",
              "cross": 2,
              "ab": [
                -4,
                -6
              ],
              "start": 75.5,
              "img": "work/solutions/page60/04-10-sub12.png",
              "width": 486
            }
          ],
          "prompt": "乘積是二十四，正負號怎麼選？",
          "start": 70.9,
          "reveal": 84.6,
          "img": "work/solutions/page60/04-10.png",
          "width": 486
        },
        {
          "title": "第一條斜線　左上到右下",
          "eq": "x\\times (-6)=-6x",
          "desc": "藍線從左上到右下，x × (－6)＝－6x。",
          "alt": "相乘得到負六 x，寫在右下方。",
          "ab": [
            -4,
            -6
          ],
          "cross": 3,
          "extra": [
            {
              "title": "左上連到右下",
              "eq": "x\\times (-6)=?",
              "desc": "藍線連接左上和右下。",
              "alt": "從左上角的 x，連到右下角的負六。",
              "stage": "line",
              "cross": 3,
              "ab": [
                -4,
                -6
              ],
              "start": 94.0,
              "img": "work/solutions/page60/04-11-sub15.png",
              "width": 486
            }
          ],
          "prompt": "先看藍色的斜線。",
          "start": 90.5,
          "reveal": 97.3,
          "img": "work/solutions/page60/04-11.png",
          "width": 486
        },
        {
          "title": "第二條斜線　左下到右上",
          "eq": "x\\times (-4)=-4x",
          "desc": "橘線從左下到右上，x × (－4)＝－4x。",
          "alt": "相乘得到負四 x，寫在右上方。",
          "ab": [
            -4,
            -6
          ],
          "cross": 4,
          "extra": [
            {
              "title": "左下連到右上",
              "eq": "x\\times (-4)=?",
              "desc": "橘線連接左下和右上。",
              "alt": "沿著橘線，從左下角的 x，連到右上角的負四。",
              "stage": "line",
              "cross": 4,
              "ab": [
                -4,
                -6
              ],
              "start": 104.5,
              "img": "work/solutions/page60/04-12-sub18.png",
              "width": 486
            }
          ],
          "prompt": "另一條斜線的乘積是多少？",
          "start": 100.5,
          "reveal": 108.8,
          "img": "work/solutions/page60/04-12.png",
          "width": 486
        },
        {
          "title": "核對一次項",
          "eq": "-6x+(-4x)=-10x",
          "desc": "交叉乘積相加，正好等於原來的一次項。",
          "alt": "得到負十 x，跟原式的一次項相同，所以這樣排是對的。",
          "ab": [
            -4,
            -6
          ],
          "cross": 5,
          "extra": [
            {
              "title": "交叉乘積相加",
              "eq": "-6x+(-4x)=?",
              "desc": "把藍色和橘色的兩項相加。",
              "alt": "把負六 x加上負四 x。",
              "stage": "sum",
              "cross": 5,
              "ab": [
                -4,
                -6
              ],
              "start": 116.0,
              "img": "work/solutions/page60/04-13-sub21.png",
              "width": 486
            }
          ],
          "prompt": "怎麼知道這兩個數選對了？",
          "start": 112.0,
          "reveal": 118.3,
          "img": "work/solutions/page60/04-13.png",
          "width": 486
        },
        {
          "title": "橫著讀出兩個因式",
          "eq": "(x-4)(x-6)=0",
          "desc": "上排是 x－4，下排是 x－6。",
          "alt": "把兩個括號相乘，等於零。",
          "ab": [
            -4,
            -6
          ],
          "cross": 6,
          "extra": [
            {
              "title": "先讀上排",
              "eq": "(x-4)",
              "desc": "上排組成第一個因式。",
              "alt": "橫著讀。上排是 x 減四，放進第一個括號。",
              "stage": "upper",
              "cross": 6,
              "ab": [
                -4,
                -6
              ],
              "start": 126.5,
              "img": "work/solutions/page60/04-14-sub24.png",
              "width": 486
            },
            {
              "title": "再讀下排",
              "eq": "(x-6)",
              "desc": "下排組成第二個因式。",
              "alt": "下排是 x 減六，放進第二個括號。",
              "stage": "lower",
              "cross": 6,
              "ab": [
                -4,
                -6
              ],
              "start": 131.2,
              "img": "work/solutions/page60/04-14-sub25.png",
              "width": 486
            }
          ],
          "prompt": "兩個括號怎麼寫？",
          "start": 123.2,
          "reveal": 134.6,
          "img": "work/solutions/page60/04-14.png",
          "width": 486
        },
        {
          "title": "令各因式等於 0",
          "eq": "x-4=0或x-6=0",
          "desc": "乘積是 0，至少有一個因式是 0。",
          "alt": "可能是 x 減四等於零，也可能是 x 減六等於零。",
          "start": 137.4,
          "reveal": 137.4,
          "img": "work/solutions/page60/04-15.png",
          "width": 236
        },
        {
          "title": "分別移項求解",
          "eq": "x=4或x=6",
          "desc": "－4 移項變 ＋4，－6 移項變 ＋6。",
          "alt": "第一式，減四移到右邊變成加四，得到 x 等於四。第二式，減六移項變成加六，得到 x 等於六。",
          "start": 141.6,
          "reveal": 141.6,
          "img": "work/solutions/page60/04-16.png",
          "width": 158
        },
        {
          "title": "少 4 人的情況",
          "eq": "30-4=26",
          "desc": "少了 4 人，實際招收 26 人。",
          "alt": "四和六代表少掉的人數。先看少四人，三十減四，實際有二十六人。",
          "prompt": "四人和六人是實際招收的人數嗎？",
          "start": 150.3,
          "reveal": 155.0,
          "img": "work/solutions/page60/04-17.png",
          "width": 122
        },
        {
          "title": "驗算 26 人",
          "eq": "26\\times(1000+4\\times50)=31200",
          "desc": "每人付 1200 元。",
          "alt": "少四人，每人加收兩百元。二十六人各付一千兩百元，總額正好是三萬一千兩百元。",
          "start": 161.8,
          "reveal": 161.8,
          "img": "work/solutions/page60/04-18.png",
          "width": 312
        },
        {
          "title": "少 6 人的情況",
          "eq": "30-6=24",
          "desc": "少了 6 人，實際招收 24 人。",
          "alt": "再看少六人。三十減六，實際有二十四人。",
          "start": 169.6,
          "reveal": 169.6,
          "img": "work/solutions/page60/04-19.png",
          "width": 122
        },
        {
          "title": "驗算 24 人",
          "eq": "24\\times(1000+6\\times50)=31200",
          "desc": "每人付 1300 元。",
          "alt": "少六人，每人加收三百元。二十四人各付一千三百元，總額也是三萬一千兩百元。",
          "start": 174.3,
          "reveal": 174.3,
          "img": "work/solutions/page60/04-20.png",
          "width": 312
        },
        {
          "title": "答　26 人或 24 人",
          "eq": "26\\times1200=24\\times1300",
          "desc": "兩種情況都符合題意。",
          "alt": "這兩種人數都少於三十人，也都符合實收金額。所以答案是二十六人或二十四人。",
          "start": 181.9,
          "reveal": 181.9,
          "img": "work/solutions/page60/04-21.png",
          "width": 241
        }
      ],
      "orig": "work/questions/page60/04.png",
      "ow": 822,
      "video": "work/videos/page60/04.mp4",
      "duration": 190.512,
      "narrow": true
    },
    {
      "name": "第 5 題｜正方形變長方形",
      "problem": "將正方形的一邊減少 2 公分，另一邊變成原來的 3 倍。新長方形面積比原正方形多 20 平方公分，求原邊長。",
      "w": 803,
      "instruction": "",
      "q": "work/questions/page60/05-narrow.png",
      "steps": [
        {
          "title": "設正方形的邊長是 x 公分",
          "eq": "x>2",
          "desc": "一邊減少 2 公分後仍要大於 0。",
          "alt": "先設原正方形的邊長是 x 公分。因為還要減掉兩公分，邊長必須大於二。",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page60/05-01.png",
          "width": 55
        },
        {
          "title": "分別表示新長方形的兩邊",
          "eq": "x-2,\\quad3x",
          "desc": "一邊減 2，另一邊乘以 3。",
          "alt": "一邊縮短兩公分，變成 x 減二。另一邊是原來的三倍，就是三 x。",
          "prompt": "變成三倍，要乘以三還是加三？",
          "start": 6.9,
          "reveal": 11.5,
          "img": "work/solutions/page60/05-02.png",
          "width": 110
        },
        {
          "title": "寫出新舊面積",
          "eq": "3x(x-2),\\quad x^2",
          "desc": "新面積是長乘寬，原面積是邊長平方。",
          "alt": "新長方形的面積是三 x 乘以 x 減二。原本的正方形面積是 x 平方。",
          "start": 18.0,
          "reveal": 18.0,
          "img": "work/solutions/page60/05-03.png",
          "width": 152
        },
        {
          "title": "用多出的面積列式",
          "eq": "3x(x-2)=x^2+20",
          "desc": "新面積等於原面積加 20。",
          "alt": "新面積比較大，所以原正方形的面積要加二十，才等於新面積。",
          "prompt": "二十要加在哪一邊？",
          "start": 24.4,
          "reveal": 27.9,
          "img": "work/solutions/page60/05-04.png",
          "width": 202
        },
        {
          "title": "分配乘開",
          "eq": "3x^2-6x=x^2+20",
          "desc": "3x 要分別乘 x 和負 2。",
          "alt": "三 x 乘 x 是三 x 平方。三 x 乘負二，得到負六 x。",
          "start": 33.5,
          "reveal": 33.5,
          "img": "work/solutions/page60/05-05.png",
          "width": 196
        },
        {
          "title": "把右邊兩項移到左邊",
          "eq": "3x^2-x^2-6x-20=0",
          "desc": "加 x² 和加 20 移到左邊都變減。",
          "alt": "加 x 平方移到左邊變成減 x 平方。加二十移到左邊變成減二十。",
          "cue": "＋x²、＋20 → －x²、－20",
          "start": 38.9,
          "reveal": 38.9,
          "img": "work/solutions/page60/05-06.png",
          "width": 236
        },
        {
          "title": "合併二次項",
          "eq": "2x^2-6x-20=0",
          "desc": "3 個 x² 減 1 個 x²，剩 2 個。",
          "alt": "三 x 平方減一個 x 平方，剩下二 x 平方。",
          "start": 45.1,
          "reveal": 45.1,
          "img": "work/solutions/page60/05-07.png",
          "width": 185
        },
        {
          "title": "各項除以 2",
          "eq": "x^2-3x-10=0",
          "desc": "二次項係數化為 1。",
          "alt": "各項都除以二，得到 x 平方減三 x 減十，等於零。",
          "start": 49.0,
          "reveal": 49.0,
          "img": "work/solutions/page60/05-08.png",
          "width": 171
        },
        {
          "title": "左欄拆出二次項",
          "eq": "x\\times x=x^2",
          "desc": "左欄上下各填一個 x。",
          "alt": "用十字交乘法。左欄上面和下面各寫一個 x。直著乘，就是 x 平方。",
          "ab": [
            -5,
            2
          ],
          "cross": 1,
          "prompt": "先看二次項，哪兩項相乘是 x 平方？",
          "start": 53.6,
          "reveal": 58.6,
          "img": "work/solutions/page60/05-09.png",
          "width": 486
        },
        {
          "title": "右欄拆出常數項",
          "eq": "(-5)\\times 2=-10",
          "desc": "右上填負5，右下填正2。",
          "alt": "試著在右上角填負五，右下角填正二。直著乘等於負十。",
          "ab": [
            -5,
            2
          ],
          "cross": 2,
          "extra": [
            {
              "title": "先決定正負號",
              "eq": "5\\times 2=10",
              "desc": "兩數必須一正一負。",
              "alt": "五乘以二等於十。乘積是負數，所以一個是正數，另一個是負數。",
              "stage": "pair",
              "cross": 2,
              "ab": [
                -5,
                2
              ],
              "start": 70.3,
              "img": "work/solutions/page60/05-10-sub13.png",
              "width": 486
            }
          ],
          "prompt": "乘積是負十，正負號怎麼選？",
          "start": 65.8,
          "reveal": 76.6,
          "img": "work/solutions/page60/05-10.png",
          "width": 486
        },
        {
          "title": "第一條斜線　左上到右下",
          "eq": "x\\times 2=2x",
          "desc": "藍線從左上到右下，x × (2)＝2x。",
          "alt": "相乘得到二 x，寫在右下方。",
          "ab": [
            -5,
            2
          ],
          "cross": 3,
          "extra": [
            {
              "title": "左上連到右下",
              "eq": "x\\times 2=?",
              "desc": "藍線連接左上和右下。",
              "alt": "從左上角的 x，連到右下角的正二。",
              "stage": "line",
              "cross": 3,
              "ab": [
                -5,
                2
              ],
              "start": 85.8,
              "img": "work/solutions/page60/05-11-sub16.png",
              "width": 486
            }
          ],
          "prompt": "先看藍色的斜線。",
          "start": 82.3,
          "reveal": 89.2,
          "img": "work/solutions/page60/05-11.png",
          "width": 486
        },
        {
          "title": "第二條斜線　左下到右上",
          "eq": "x\\times (-5)=-5x",
          "desc": "橘線從左下到右上，x × (－5)＝－5x。",
          "alt": "相乘得到負五 x，寫在右上方。",
          "ab": [
            -5,
            2
          ],
          "cross": 4,
          "extra": [
            {
              "title": "左下連到右上",
              "eq": "x\\times (-5)=?",
              "desc": "橘線連接左下和右上。",
              "alt": "沿著橘線，從左下角的 x，連到右上角的負五。",
              "stage": "line",
              "cross": 4,
              "ab": [
                -5,
                2
              ],
              "start": 96.1,
              "img": "work/solutions/page60/05-12-sub19.png",
              "width": 486
            }
          ],
          "prompt": "另一條斜線的乘積是多少？",
          "start": 92.1,
          "reveal": 100.4,
          "img": "work/solutions/page60/05-12.png",
          "width": 486
        },
        {
          "title": "核對一次項",
          "eq": "2x+(-5x)=-3x",
          "desc": "交叉乘積相加，正好等於原來的一次項。",
          "alt": "得到負三 x，跟原式的一次項相同，所以這樣排是對的。",
          "ab": [
            -5,
            2
          ],
          "cross": 5,
          "extra": [
            {
              "title": "交叉乘積相加",
              "eq": "2x+(-5x)=?",
              "desc": "把藍色和橘色的兩項相加。",
              "alt": "把二 x加上負五 x。",
              "stage": "sum",
              "cross": 5,
              "ab": [
                -5,
                2
              ],
              "start": 107.5,
              "img": "work/solutions/page60/05-13-sub22.png",
              "width": 486
            }
          ],
          "prompt": "怎麼知道這兩個數選對了？",
          "start": 103.5,
          "reveal": 109.7,
          "img": "work/solutions/page60/05-13.png",
          "width": 486
        },
        {
          "title": "橫著讀出兩個因式",
          "eq": "(x-5)(x+2)=0",
          "desc": "上排是 x－5，下排是 x＋2。",
          "alt": "把兩個括號相乘，等於零。",
          "ab": [
            -5,
            2
          ],
          "cross": 6,
          "extra": [
            {
              "title": "先讀上排",
              "eq": "(x-5)",
              "desc": "上排組成第一個因式。",
              "alt": "橫著讀。上排是 x 減五，放進第一個括號。",
              "stage": "upper",
              "cross": 6,
              "ab": [
                -5,
                2
              ],
              "start": 117.9,
              "img": "work/solutions/page60/05-14-sub25.png",
              "width": 486
            },
            {
              "title": "再讀下排",
              "eq": "(x+2)",
              "desc": "下排組成第二個因式。",
              "alt": "下排是 x 加二，放進第二個括號。",
              "stage": "lower",
              "cross": 6,
              "ab": [
                -5,
                2
              ],
              "start": 122.6,
              "img": "work/solutions/page60/05-14-sub26.png",
              "width": 486
            }
          ],
          "prompt": "兩個括號怎麼寫？",
          "start": 114.6,
          "reveal": 125.9,
          "img": "work/solutions/page60/05-14.png",
          "width": 486
        },
        {
          "title": "令各因式等於 0",
          "eq": "x-5=0或x+2=0",
          "desc": "乘積是 0，至少有一個因式是 0。",
          "alt": "可能是 x 減五等於零，也可能是 x 加二等於零。",
          "start": 128.7,
          "reveal": 128.7,
          "img": "work/solutions/page60/05-15.png",
          "width": 236
        },
        {
          "title": "分別移項求解",
          "eq": "x=5或x=-2",
          "desc": "－5 移項變 ＋5，＋2 移項變 －2。",
          "alt": "第一式，減五移到右邊變成加五，得到 x 等於五。第二式，加二移項變成減二，得到 x 等於負二。",
          "start": 132.8,
          "reveal": 132.8,
          "img": "work/solutions/page60/05-16.png",
          "width": 183
        },
        {
          "title": "保留符合條件的解",
          "eq": "x>2\\quad\\Rightarrow\\quad x=5",
          "desc": "負 2 不能表示原邊長。",
          "alt": "原邊長要大於二公分。所以負二不合題意，留下五。",
          "start": 141.6,
          "reveal": 141.6,
          "img": "work/solutions/page60/05-17.png",
          "width": 178
        },
        {
          "title": "驗算新面積",
          "eq": "(3\\times5)(5-2)=15\\times3=45",
          "desc": "新長方形長 15 公分，寬 3 公分。",
          "alt": "原邊長如果是五，變成三倍的那一邊是十五，縮短的那一邊是三。新面積就是四十五平方公分。",
          "start": 146.8,
          "reveal": 146.8,
          "img": "work/solutions/page60/05-18.png",
          "width": 289
        },
        {
          "title": "答　原邊長是 5 公分",
          "eq": "45-5^2=45-25=20",
          "desc": "新面積確實比原面積多 20 平方公分。",
          "alt": "原面積是五的平方，也就是二十五。四十五減二十五，正好多二十。所以正方形原來的邊長是五公分。",
          "start": 155.3,
          "reveal": 155.3,
          "img": "work/solutions/page60/05-19.png",
          "width": 240
        }
      ],
      "orig": "work/questions/page60/05.png",
      "ow": 803,
      "video": "work/videos/page60/05.mp4",
      "duration": 166.2,
      "narrow": true
    }
  ]
};
