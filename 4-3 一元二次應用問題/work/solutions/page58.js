lessons[58] = {
  "title": "路寬問題與收費問題",
  "tip": "路寬題先數要扣掉幾段路。收費題先分清楚，x 代表人數還是人數的變化量。",
  "sections": [
    {
      "no": "3",
      "title": "路寬問題",
      "pp": "182",
      "groups": [
        {
          "label": "類題 3",
          "sub": "例題 3",
          "items": [
            0
          ]
        },
        {
          "label": "熟練 3",
          "sub": "隨堂練習",
          "items": [
            1
          ]
        }
      ]
    },
    {
      "no": "4",
      "title": "收費問題",
      "pp": "183",
      "groups": [
        {
          "label": "類題 4",
          "sub": "例題 4",
          "items": [
            2
          ]
        },
        {
          "label": "熟練 4",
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
      "name": "類題 3｜花圃間的道路",
      "problem": "長 15 公尺、寬 10 公尺的土地，四周和中間闢等寬道路，兩個等面積花圃合占總面積的 16/25，求路寬。",
      "w": 433,
      "instruction": "",
      "q": "work/questions/page58/01.png",
      "steps": [
        {
          "title": "設路寬為 x 公尺",
          "eq": "0<x<5",
          "desc": "寬 10 公尺，上下兩條路合計不到 10 公尺。",
          "alt": "白色的是道路，灰色的是花圃。設路寬為 x 公尺。上下兩條路不能占滿十公尺，所以 x 必須小於五。",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page58/01-01.png",
          "width": 94
        },
        {
          "title": "算整塊土地面積",
          "eq": "15\\times10=150",
          "desc": "土地面積是 150 平方公尺。",
          "alt": "長十五公尺，寬十公尺，相乘得到一百五十平方公尺。",
          "start": 9.5,
          "reveal": 9.5,
          "img": "work/solutions/page58/01-02.png",
          "width": 148
        },
        {
          "title": "算兩個花圃的總面積",
          "eq": "150\\times\\frac{16}{25}=96",
          "desc": "150 除以 25 是 6，再乘 16。",
          "alt": "兩個花圃合起來占全部的二十五分之十六。先把一百五十除以二十五，再乘十六，等於九十六平方公尺。",
          "prompt": "二十五分之十六，指的是哪一塊面積？",
          "start": 14.5,
          "reveal": 19.4,
          "img": "work/solutions/page58/01-03.png",
          "width": 144
        },
        {
          "title": "橫向扣掉三段路",
          "eq": "15-x-x-x=15-3x",
          "desc": "左邊、中間、右邊各扣一段 x。",
          "alt": "看圖由左往右數。左邊一條，中間一條，右邊還有一條。兩個花圃拼在一起，總長是十五減三 x。",
          "prompt": "沿著十五公尺這一邊，會經過幾段白色道路？",
          "start": 28.6,
          "reveal": 34.0,
          "img": "work/solutions/page58/01-04.png",
          "width": 250
        },
        {
          "title": "直向扣掉兩段路",
          "eq": "10-x-x=10-2x",
          "desc": "上、下各扣一段 x。",
          "alt": "從上往下看，只經過上下兩條路，所以花圃的寬是十減二 x。",
          "start": 43.6,
          "reveal": 43.6,
          "img": "work/solutions/page58/01-05.png",
          "width": 211
        },
        {
          "title": "用花圃面積列式",
          "eq": "(15-3x)(10-2x)=96",
          "desc": "兩個花圃並排，長乘以寬就是總面積。",
          "alt": "把拼在一起的長和寬相乘，就等於兩個花圃的總面積，九十六。",
          "start": 49.1,
          "reveal": 49.1,
          "img": "work/solutions/page58/01-06.png",
          "width": 250
        },
        {
          "title": "分配相乘",
          "eq": "150-30x-30x+6x^2=96",
          "desc": "負 3x 乘負 2x 得正 6x²。",
          "alt": "十五分別乘十和負二 x，得到一百五十和負三十 x。再用負三 x 乘進去，得到負三十 x 和正六 x 平方。",
          "start": 54.5,
          "reveal": 54.5,
          "img": "work/solutions/page58/01-07.png",
          "width": 291
        },
        {
          "title": "合併同類項",
          "eq": "6x^2-60x+150=96",
          "desc": "兩個負 30x 合成負 60x。",
          "alt": "兩個負三十 x 加起來是負六十 x。把二次項寫在最前面。",
          "start": 63.6,
          "reveal": 63.6,
          "img": "work/solutions/page58/01-08.png",
          "width": 225
        },
        {
          "title": "把 96 移到左邊",
          "eq": "6x^2-60x+54=0",
          "desc": "150 減 96 等於 54。",
          "alt": "加九十六移到左邊變成減九十六。一百五十減九十六，剩下五十四。",
          "cue": "＋96 → －96",
          "start": 69.1,
          "reveal": 69.1,
          "img": "work/solutions/page58/01-09.png",
          "width": 198
        },
        {
          "title": "各項除以 6",
          "eq": "x^2-10x+9=0",
          "desc": "三項的係數都有公因數 6。",
          "alt": "每一項都除以六，得到 x 平方減十 x 加九，等於零。",
          "start": 75.6,
          "reveal": 75.6,
          "img": "work/solutions/page58/01-10.png",
          "width": 171
        },
        {
          "title": "左欄拆出二次項",
          "eq": "x\\times x=x^2",
          "desc": "左欄上下各填一個 x。",
          "alt": "用十字交乘法。左欄上面和下面各寫一個 x。直著乘，就是 x 平方。",
          "ab": [
            -1,
            -9
          ],
          "cross": 1,
          "prompt": "先看二次項，哪兩項相乘是 x 平方？",
          "start": 80.3,
          "reveal": 85.3,
          "img": "work/solutions/page58/01-11.png",
          "width": 486
        },
        {
          "title": "右欄拆出常數項",
          "eq": "(-1)\\times (-9)=9",
          "desc": "右上填負1，右下填負9。",
          "alt": "試著在右上角填負一，右下角填負九。直著乘等於九。",
          "ab": [
            -1,
            -9
          ],
          "cross": 2,
          "extra": [
            {
              "title": "先決定正負號",
              "eq": "1\\times 9=9",
              "desc": "兩數都要是負數。",
              "alt": "一乘以九等於九。乘積是正數，兩數要同號。一次項係數是負的，所以兩個都用負數。",
              "stage": "pair",
              "cross": 2,
              "ab": [
                -1,
                -9
              ],
              "start": 96.7,
              "img": "work/solutions/page58/01-12-sub15.png",
              "width": 486
            }
          ],
          "prompt": "乘積是九，正負號怎麼選？",
          "start": 92.5,
          "reveal": 105.3,
          "img": "work/solutions/page58/01-12.png",
          "width": 486
        },
        {
          "title": "第一條斜線　左上到右下",
          "eq": "x\\times (-9)=-9x",
          "desc": "藍線從左上到右下，x × (－9)＝－9x。",
          "alt": "相乘得到負九 x，寫在右下方。",
          "ab": [
            -1,
            -9
          ],
          "cross": 3,
          "extra": [
            {
              "title": "左上連到右下",
              "eq": "x\\times (-9)=?",
              "desc": "藍線連接左上和右下。",
              "alt": "從左上角的 x，連到右下角的負九。",
              "stage": "line",
              "cross": 3,
              "ab": [
                -1,
                -9
              ],
              "start": 114.2,
              "img": "work/solutions/page58/01-13-sub18.png",
              "width": 486
            }
          ],
          "prompt": "先看藍色的斜線。",
          "start": 110.8,
          "reveal": 117.6,
          "img": "work/solutions/page58/01-13.png",
          "width": 486
        },
        {
          "title": "第二條斜線　左下到右上",
          "eq": "x\\times (-1)=-x",
          "desc": "橘線從左下到右上，x × (－1)＝－x。",
          "alt": "相乘得到負 x，寫在右上方。",
          "ab": [
            -1,
            -9
          ],
          "cross": 4,
          "extra": [
            {
              "title": "左下連到右上",
              "eq": "x\\times (-1)=?",
              "desc": "橘線連接左下和右上。",
              "alt": "沿著橘線，從左下角的 x，連到右上角的負一。",
              "stage": "line",
              "cross": 4,
              "ab": [
                -1,
                -9
              ],
              "start": 124.8,
              "img": "work/solutions/page58/01-14-sub21.png",
              "width": 486
            }
          ],
          "prompt": "另一條斜線的乘積是多少？",
          "start": 120.7,
          "reveal": 129.1,
          "img": "work/solutions/page58/01-14.png",
          "width": 486
        },
        {
          "title": "核對一次項",
          "eq": "-9x+(-x)=-10x",
          "desc": "交叉乘積相加，正好等於原來的一次項。",
          "alt": "得到負十 x，跟原式的一次項相同，所以這樣排是對的。",
          "ab": [
            -1,
            -9
          ],
          "cross": 5,
          "extra": [
            {
              "title": "交叉乘積相加",
              "eq": "-9x+(-x)=?",
              "desc": "把藍色和橘色的兩項相加。",
              "alt": "把負九 x加上負 x。",
              "stage": "sum",
              "cross": 5,
              "ab": [
                -1,
                -9
              ],
              "start": 136.1,
              "img": "work/solutions/page58/01-15-sub24.png",
              "width": 486
            }
          ],
          "prompt": "怎麼知道這兩個數選對了？",
          "start": 132.1,
          "reveal": 138.3,
          "img": "work/solutions/page58/01-15.png",
          "width": 486
        },
        {
          "title": "橫著讀出兩個因式",
          "eq": "(x-1)(x-9)=0",
          "desc": "上排是 x－1，下排是 x－9。",
          "alt": "把兩個括號相乘，等於零。",
          "ab": [
            -1,
            -9
          ],
          "cross": 6,
          "extra": [
            {
              "title": "先讀上排",
              "eq": "(x-1)",
              "desc": "上排組成第一個因式。",
              "alt": "橫著讀。上排是 x 減一，放進第一個括號。",
              "stage": "upper",
              "cross": 6,
              "ab": [
                -1,
                -9
              ],
              "start": 146.5,
              "img": "work/solutions/page58/01-16-sub27.png",
              "width": 486
            },
            {
              "title": "再讀下排",
              "eq": "(x-9)",
              "desc": "下排組成第二個因式。",
              "alt": "下排是 x 減九，放進第二個括號。",
              "stage": "lower",
              "cross": 6,
              "ab": [
                -1,
                -9
              ],
              "start": 151.2,
              "img": "work/solutions/page58/01-16-sub28.png",
              "width": 486
            }
          ],
          "prompt": "兩個括號怎麼寫？",
          "start": 143.1,
          "reveal": 154.6,
          "img": "work/solutions/page58/01-16.png",
          "width": 486
        },
        {
          "title": "令各因式等於 0",
          "eq": "x-1=0或x-9=0",
          "desc": "乘積是 0，至少有一個因式是 0。",
          "alt": "可能是 x 減一等於零，也可能是 x 減九等於零。",
          "start": 157.3,
          "reveal": 157.3,
          "img": "work/solutions/page58/01-17.png",
          "width": 236
        },
        {
          "title": "分別移項求解",
          "eq": "x=1或x=9",
          "desc": "－1 移項變 ＋1，－9 移項變 ＋9。",
          "alt": "第一式，減一移到右邊變成加一，得到 x 等於一。第二式，減九移項變成加九，得到 x 等於九。",
          "start": 161.4,
          "reveal": 161.4,
          "img": "work/solutions/page58/01-18.png",
          "width": 158
        },
        {
          "title": "用路寬限制選解",
          "eq": "0<x<5\\quad\\Rightarrow\\quad x=1",
          "desc": "9 公尺超過上限，只有 1 公尺可行。",
          "alt": "路寬必須小於五公尺，所以九不合題意，只留下 一。",
          "prompt": "九公尺也能當路寬嗎？",
          "start": 170.1,
          "reveal": 173.9,
          "img": "work/solutions/page58/01-19.png",
          "width": 218
        },
        {
          "title": "答　道路寬 1 公尺",
          "eq": "(15-3)(10-2)=12\\times8=96",
          "desc": "花圃總面積是 96 平方公尺。",
          "alt": "代回去，長十二，寬八，面積正好是九十六平方公尺。所以道路寬一公尺。",
          "start": 178.7,
          "reveal": 178.7,
          "img": "work/solutions/page58/01-20.png",
          "width": 317
        }
      ],
      "orig": "work/questions/page58/01.png",
      "ow": 433,
      "video": "work/videos/page58/01.mp4",
      "duration": 187.258
    },
    {
      "name": "熟練 3｜十字形道路",
      "problem": "長 20 公尺、寬 14 公尺的長方形草地開闢等寬十字形道路，與長寬平行，剩餘草地為 187 平方公尺，求路寬。",
      "w": 464,
      "instruction": "",
      "q": "work/questions/page58/02.png",
      "steps": [
        {
          "title": "設路寬為 x 公尺",
          "eq": "0<x<14",
          "desc": "道路寬度必須小於草地的短邊。",
          "alt": "設十字形道路的寬是 x 公尺。草地的短邊只有十四公尺，還有草地留下，所以路寬一定小於十四。",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page58/02-01.png",
          "width": 108
        },
        {
          "title": "橫向扣掉直的道路",
          "eq": "20-x",
          "desc": "沿著長邊只經過一條直的道路。",
          "alt": "從左往右看，只經過一條白色的直路。把左右的草地拼起來，總長是二十減 x。",
          "prompt": "橫著看，要扣掉幾段路寬？",
          "start": 8.8,
          "reveal": 13.0,
          "img": "work/solutions/page58/02-02.png",
          "width": 69
        },
        {
          "title": "直向扣掉橫的道路",
          "eq": "14-x",
          "desc": "沿著短邊只經過一條橫的道路。",
          "alt": "再從上往下看，要扣掉一條橫的道路，拼起來的寬是十四減 x。",
          "start": 20.3,
          "reveal": 20.3,
          "img": "work/solutions/page58/02-03.png",
          "width": 69
        },
        {
          "title": "用剩餘草地面積列式",
          "eq": "(20-x)(14-x)=187",
          "desc": "將四塊草地拼成一個長方形。",
          "alt": "四塊灰色的草地拼在一起，長乘寬，就是剩下來的一百八十七平方公尺。",
          "prompt": "一百八十七是道路面積，還是草地面積？",
          "start": 25.8,
          "reveal": 31.0,
          "img": "work/solutions/page58/02-04.png",
          "width": 236
        },
        {
          "title": "展開兩個括號",
          "eq": "280-20x-14x+x^2=187",
          "desc": "負 x 乘負 x 等於正 x²。",
          "alt": "二十乘十四等於兩百八十。兩個交叉項是負二十 x 和負十四 x。最後負 x 乘負 x 得到正 x 平方。",
          "start": 37.1,
          "reveal": 37.1,
          "img": "work/solutions/page58/02-05.png",
          "width": 291
        },
        {
          "title": "合併同類項",
          "eq": "x^2-34x+280=187",
          "desc": "負 20x 加負 14x 得負 34x。",
          "alt": "一次項合併成負三十四 x，再按照次數從高到低排列。",
          "start": 46.5,
          "reveal": 46.5,
          "img": "work/solutions/page58/02-06.png",
          "width": 225
        },
        {
          "title": "把 187 移到左邊",
          "eq": "x^2-34x+93=0",
          "desc": "280 減 187 等於 93。",
          "alt": "加一百八十七移到左邊變成減一百八十七。兩百八十減一百八十七，等於九十三。",
          "cue": "＋187 → －187",
          "start": 51.5,
          "reveal": 51.5,
          "img": "work/solutions/page58/02-07.png",
          "width": 185
        },
        {
          "title": "左欄拆出二次項",
          "eq": "x\\times x=x^2",
          "desc": "左欄上下各填一個 x。",
          "alt": "用十字交乘法。左欄上面和下面各寫一個 x。直著乘，就是 x 平方。",
          "ab": [
            -3,
            -31
          ],
          "cross": 1,
          "prompt": "先看二次項，哪兩項相乘是 x 平方？",
          "start": 58.7,
          "reveal": 63.8,
          "img": "work/solutions/page58/02-08.png",
          "width": 486
        },
        {
          "title": "右欄拆出常數項",
          "eq": "(-3)\\times (-31)=93",
          "desc": "右上填負3，右下填負31。",
          "alt": "試著在右上角填負三，右下角填負三十一。直著乘等於九十三。",
          "ab": [
            -3,
            -31
          ],
          "cross": 2,
          "extra": [
            {
              "title": "先決定正負號",
              "eq": "3\\times 31=93",
              "desc": "兩數都要是負數。",
              "alt": "三乘以三十一等於九十三。乘積是正數，兩數要同號。一次項係數是負的，所以兩個都用負數。",
              "stage": "pair",
              "cross": 2,
              "ab": [
                -3,
                -31
              ],
              "start": 75.5,
              "img": "work/solutions/page58/02-09-sub12.png",
              "width": 486
            }
          ],
          "prompt": "乘積是九十三，正負號怎麼選？",
          "start": 71.0,
          "reveal": 84.9,
          "img": "work/solutions/page58/02-09.png",
          "width": 486
        },
        {
          "title": "第一條斜線　左上到右下",
          "eq": "x\\times (-31)=-31x",
          "desc": "藍線從左上到右下，x × (－31)＝－31x。",
          "alt": "相乘得到負三十一 x，寫在右下方。",
          "ab": [
            -3,
            -31
          ],
          "cross": 3,
          "extra": [
            {
              "title": "左上連到右下",
              "eq": "x\\times (-31)=?",
              "desc": "藍線連接左上和右下。",
              "alt": "從左上角的 x，連到右下角的負三十一。",
              "stage": "line",
              "cross": 3,
              "ab": [
                -3,
                -31
              ],
              "start": 94.4,
              "img": "work/solutions/page58/02-10-sub15.png",
              "width": 486
            }
          ],
          "prompt": "先看藍色的斜線。",
          "start": 91.0,
          "reveal": 98.1,
          "img": "work/solutions/page58/02-10.png",
          "width": 486
        },
        {
          "title": "第二條斜線　左下到右上",
          "eq": "x\\times (-3)=-3x",
          "desc": "橘線從左下到右上，x × (－3)＝－3x。",
          "alt": "相乘得到負三 x，寫在右上方。",
          "ab": [
            -3,
            -31
          ],
          "cross": 4,
          "extra": [
            {
              "title": "左下連到右上",
              "eq": "x\\times (-3)=?",
              "desc": "橘線連接左下和右上。",
              "alt": "沿著橘線，從左下角的 x，連到右上角的負三。",
              "stage": "line",
              "cross": 4,
              "ab": [
                -3,
                -31
              ],
              "start": 105.6,
              "img": "work/solutions/page58/02-11-sub18.png",
              "width": 486
            }
          ],
          "prompt": "另一條斜線的乘積是多少？",
          "start": 101.6,
          "reveal": 109.9,
          "img": "work/solutions/page58/02-11.png",
          "width": 486
        },
        {
          "title": "核對一次項",
          "eq": "-31x+(-3x)=-34x",
          "desc": "交叉乘積相加，正好等於原來的一次項。",
          "alt": "得到負三十四 x，跟原式的一次項相同，所以這樣排是對的。",
          "ab": [
            -3,
            -31
          ],
          "cross": 5,
          "extra": [
            {
              "title": "交叉乘積相加",
              "eq": "-31x+(-3x)=?",
              "desc": "把藍色和橘色的兩項相加。",
              "alt": "把負三十一 x加上負三 x。",
              "stage": "sum",
              "cross": 5,
              "ab": [
                -3,
                -31
              ],
              "start": 117.1,
              "img": "work/solutions/page58/02-12-sub21.png",
              "width": 486
            }
          ],
          "prompt": "怎麼知道這兩個數選對了？",
          "start": 113.1,
          "reveal": 119.8,
          "img": "work/solutions/page58/02-12.png",
          "width": 486
        },
        {
          "title": "橫著讀出兩個因式",
          "eq": "(x-3)(x-31)=0",
          "desc": "上排是 x－3，下排是 x－31。",
          "alt": "把兩個括號相乘，等於零。",
          "ab": [
            -3,
            -31
          ],
          "cross": 6,
          "extra": [
            {
              "title": "先讀上排",
              "eq": "(x-3)",
              "desc": "上排組成第一個因式。",
              "alt": "橫著讀。上排是 x 減三，放進第一個括號。",
              "stage": "upper",
              "cross": 6,
              "ab": [
                -3,
                -31
              ],
              "start": 128.4,
              "img": "work/solutions/page58/02-13-sub24.png",
              "width": 486
            },
            {
              "title": "再讀下排",
              "eq": "(x-31)",
              "desc": "下排組成第二個因式。",
              "alt": "下排是 x 減三十一，放進第二個括號。",
              "stage": "lower",
              "cross": 6,
              "ab": [
                -3,
                -31
              ],
              "start": 133.1,
              "img": "work/solutions/page58/02-13-sub25.png",
              "width": 486
            }
          ],
          "prompt": "兩個括號怎麼寫？",
          "start": 125.1,
          "reveal": 136.8,
          "img": "work/solutions/page58/02-13.png",
          "width": 486
        },
        {
          "title": "令各因式等於 0",
          "eq": "x-3=0或x-31=0",
          "desc": "乘積是 0，至少有一個因式是 0。",
          "alt": "可能是 x 減三等於零，也可能是 x 減三十一等於零。",
          "start": 139.6,
          "reveal": 139.6,
          "img": "work/solutions/page58/02-14.png",
          "width": 249
        },
        {
          "title": "分別移項求解",
          "eq": "x=3或x=31",
          "desc": "－3 移項變 ＋3，－31 移項變 ＋31。",
          "alt": "第一式，減三移到右邊變成加三，得到 x 等於三。第二式，減三十一移項變成加三十一，得到 x 等於三十一。",
          "start": 144.0,
          "reveal": 144.0,
          "img": "work/solutions/page58/02-15.png",
          "width": 171
        },
        {
          "title": "依路寬範圍取解",
          "eq": "0<x<14\\quad\\Rightarrow\\quad x=3",
          "desc": "31 公尺比草地的短邊還長。",
          "alt": "三十一公尺超過短邊十四公尺，所以路寬只能是三公尺。",
          "prompt": "回頭看圖，哪個解放不進草地？",
          "start": 153.8,
          "reveal": 158.4,
          "img": "work/solutions/page58/02-16.png",
          "width": 231
        },
        {
          "title": "答　道路寬 3 公尺",
          "eq": "(20-3)(14-3)=17\\times11=187",
          "desc": "剩餘面積符合題目。",
          "alt": "拼起來的長是十七，寬是十一，乘起來正好是一百八十七。道路寬三公尺。",
          "start": 163.5,
          "reveal": 163.5,
          "img": "work/solutions/page58/02-17.png",
          "width": 344
        }
      ],
      "orig": "work/questions/page58/02.png",
      "ow": 464,
      "video": "work/videos/page58/02.mp4",
      "duration": 171.85
    },
    {
      "name": "類題 4｜夏令營收費",
      "problem": "夏令營預計招攬 20 人，每人收 300 元。少於 20 人時每減少 1 人，每人加收 10 元。共收到 5040 元，求參加人數。",
      "w": 456,
      "instruction": "",
      "q": "work/questions/page58/03.png",
      "steps": [
        {
          "title": "設少了 x 人",
          "eq": "20-x",
          "desc": "x 是少掉的人數，實際人數是 20－x。",
          "alt": "先設比預計少了 x 人。原本預計二十人，所以實際參加的是二十減 x 人。",
          "prompt": "如果把少掉的人數設成 x，實際有幾人？",
          "start": 0,
          "reveal": 5.1,
          "img": "work/solutions/page58/03-01.png",
          "width": 69
        },
        {
          "title": "算每人的加收金額",
          "eq": "10\\times x=10x",
          "desc": "每少 1 人，每人多付 10 元。",
          "alt": "每少一個人，每位參加者就多付十元。少了 x 人，每人就多付十 x 元。",
          "start": 11.9,
          "reveal": 11.9,
          "img": "work/solutions/page58/03-02.png",
          "width": 132
        },
        {
          "title": "寫出每人費用",
          "eq": "300+10x",
          "desc": "在原定的 300 元上加收。",
          "alt": "原本每人三百元，加上十 x 元，就是實際每人的費用。",
          "start": 18.7,
          "reveal": 18.7,
          "img": "work/solutions/page58/03-03.png",
          "width": 109
        },
        {
          "title": "列出總收入",
          "eq": "(20-x)(300+10x)=5040",
          "desc": "實際人數乘每人費用。",
          "alt": "用實際參加的人數，乘以每人費用，總共收到五千零四十元。",
          "start": 23.6,
          "reveal": 23.6,
          "img": "work/solutions/page58/03-04.png",
          "width": 290
        },
        {
          "title": "分配相乘",
          "eq": "6000+200x-300x-10x^2=5040",
          "desc": "20 和負 x 都要乘進第二個括號。",
          "alt": "先用二十乘，得到六千和兩百 x。再用負 x 乘，得到負三百 x 和負十 x 平方。",
          "start": 29.1,
          "reveal": 29.1,
          "img": "work/solutions/page58/03-05.png",
          "width": 372
        },
        {
          "title": "合併一次項",
          "eq": "-10x^2-100x+6000=5040",
          "desc": "200x 減 300x 是負 100x。",
          "alt": "兩百 x 減三百 x，得到負一百 x。把負十 x 平方移到最前面排列。",
          "start": 36.5,
          "reveal": 36.5,
          "img": "work/solutions/page58/03-06.png",
          "width": 311
        },
        {
          "title": "把 5040 移到左邊",
          "eq": "-10x^2-100x+960=0",
          "desc": "6000 減 5040 等於 960。",
          "alt": "加五千零四十移到左邊變成減五千零四十。六千減去五千零四十，剩下九百六十。",
          "cue": "＋5040 → －5040",
          "start": 42.9,
          "reveal": 42.9,
          "img": "work/solutions/page58/03-07.png",
          "width": 257
        },
        {
          "title": "各項除以負 10",
          "eq": "x^2+10x-96=0",
          "desc": "負數除以負數變正，正數除以負數變負。",
          "alt": "每一項都除以負十。前兩項變成正的，九百六十除以負十，得到負九十六。",
          "prompt": "要讓二次項係數變成一，各項該除以多少？",
          "start": 50.7,
          "reveal": 56.0,
          "img": "work/solutions/page58/03-08.png",
          "width": 185
        },
        {
          "title": "左欄拆出二次項",
          "eq": "x\\times x=x^2",
          "desc": "左欄上下各填一個 x。",
          "alt": "用十字交乘法。左欄上面和下面各寫一個 x。直著乘，就是 x 平方。",
          "ab": [
            -6,
            16
          ],
          "cross": 1,
          "prompt": "先看二次項，哪兩項相乘是 x 平方？",
          "start": 63.1,
          "reveal": 68.2,
          "img": "work/solutions/page58/03-09.png",
          "width": 486
        },
        {
          "title": "右欄拆出常數項",
          "eq": "(-6)\\times 16=-96",
          "desc": "右上填負6，右下填正16。",
          "alt": "試著在右上角填負六，右下角填正十六。直著乘等於負九十六。",
          "ab": [
            -6,
            16
          ],
          "cross": 2,
          "extra": [
            {
              "title": "先決定正負號",
              "eq": "6\\times 16=96",
              "desc": "兩數必須一正一負。",
              "alt": "六乘以十六等於九十六。乘積是負數，所以一個是正數，另一個是負數。",
              "stage": "pair",
              "cross": 2,
              "ab": [
                -6,
                16
              ],
              "start": 80.2,
              "img": "work/solutions/page58/03-10-sub13.png",
              "width": 486
            }
          ],
          "prompt": "乘積是負九十六，正負號怎麼選？",
          "start": 75.4,
          "reveal": 87.0,
          "img": "work/solutions/page58/03-10.png",
          "width": 486
        },
        {
          "title": "第一條斜線　左上到右下",
          "eq": "x\\times 16=16x",
          "desc": "藍線從左上到右下，x × (16)＝16x。",
          "alt": "相乘得到十六 x，寫在右下方。",
          "ab": [
            -6,
            16
          ],
          "cross": 3,
          "extra": [
            {
              "title": "左上連到右下",
              "eq": "x\\times 16=?",
              "desc": "藍線連接左上和右下。",
              "alt": "從左上角的 x，連到右下角的正十六。",
              "stage": "line",
              "cross": 3,
              "ab": [
                -6,
                16
              ],
              "start": 96.6,
              "img": "work/solutions/page58/03-11-sub16.png",
              "width": 486
            }
          ],
          "prompt": "先看藍色的斜線。",
          "start": 93.1,
          "reveal": 100.2,
          "img": "work/solutions/page58/03-11.png",
          "width": 486
        },
        {
          "title": "第二條斜線　左下到右上",
          "eq": "x\\times (-6)=-6x",
          "desc": "橘線從左下到右上，x × (－6)＝－6x。",
          "alt": "相乘得到負六 x，寫在右上方。",
          "ab": [
            -6,
            16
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
                16
              ],
              "start": 107.4,
              "img": "work/solutions/page58/03-12-sub19.png",
              "width": 486
            }
          ],
          "prompt": "另一條斜線的乘積是多少？",
          "start": 103.3,
          "reveal": 111.7,
          "img": "work/solutions/page58/03-12.png",
          "width": 486
        },
        {
          "title": "核對一次項",
          "eq": "16x+(-6x)=10x",
          "desc": "交叉乘積相加，正好等於原來的一次項。",
          "alt": "得到十 x，跟原式的一次項相同，所以這樣排是對的。",
          "ab": [
            -6,
            16
          ],
          "cross": 5,
          "extra": [
            {
              "title": "交叉乘積相加",
              "eq": "16x+(-6x)=?",
              "desc": "把藍色和橘色的兩項相加。",
              "alt": "把十六 x加上負六 x。",
              "stage": "sum",
              "cross": 5,
              "ab": [
                -6,
                16
              ],
              "start": 118.8,
              "img": "work/solutions/page58/03-13-sub22.png",
              "width": 486
            }
          ],
          "prompt": "怎麼知道這兩個數選對了？",
          "start": 114.9,
          "reveal": 121.2,
          "img": "work/solutions/page58/03-13.png",
          "width": 486
        },
        {
          "title": "橫著讀出兩個因式",
          "eq": "(x-6)(x+16)=0",
          "desc": "上排是 x－6，下排是 x＋16。",
          "alt": "把兩個括號相乘，等於零。",
          "ab": [
            -6,
            16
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
                16
              ],
              "start": 129.3,
              "img": "work/solutions/page58/03-14-sub25.png",
              "width": 486
            },
            {
              "title": "再讀下排",
              "eq": "(x+16)",
              "desc": "下排組成第二個因式。",
              "alt": "下排是 x 加十六，放進第二個括號。",
              "stage": "lower",
              "cross": 6,
              "ab": [
                -6,
                16
              ],
              "start": 134.0,
              "img": "work/solutions/page58/03-14-sub26.png",
              "width": 486
            }
          ],
          "prompt": "兩個括號怎麼寫？",
          "start": 126.0,
          "reveal": 137.6,
          "img": "work/solutions/page58/03-14.png",
          "width": 486
        },
        {
          "title": "令各因式等於 0",
          "eq": "x-6=0或x+16=0",
          "desc": "乘積是 0，至少有一個因式是 0。",
          "alt": "可能是 x 減六等於零，也可能是 x 加十六等於零。",
          "start": 140.3,
          "reveal": 140.3,
          "img": "work/solutions/page58/03-15.png",
          "width": 249
        },
        {
          "title": "分別移項求解",
          "eq": "x=6或x=-16",
          "desc": "－6 移項變 ＋6，＋16 移項變 －16。",
          "alt": "第一式，減六移到右邊變成加六，得到 x 等於六。第二式，加十六移項變成減十六，得到 x 等於負十六。",
          "start": 144.6,
          "reveal": 144.6,
          "img": "work/solutions/page58/03-16.png",
          "width": 197
        },
        {
          "title": "找出少掉的人數",
          "eq": "x>0\\quad\\Rightarrow\\quad x=6",
          "desc": "少掉的人數不能是負 16。",
          "alt": "因為參加人數少於二十，少掉的人數一定是正的。所以取六，表示少了六個人。",
          "start": 154.1,
          "reveal": 154.1,
          "img": "work/solutions/page58/03-17.png",
          "width": 178
        },
        {
          "title": "換回參加人數",
          "eq": "20-6=14",
          "desc": "題目問實際參加的人數。",
          "alt": "還要用原本的二十人減去六人，得到十四人。",
          "prompt": "六是最後的答案嗎？",
          "start": 161.4,
          "reveal": 164.9,
          "img": "work/solutions/page58/03-18.png",
          "width": 126
        },
        {
          "title": "答　共有 14 人參加",
          "eq": "14\\times(300+60)=5040",
          "desc": "每人 360 元，總收入符合。",
          "alt": "每人加收六十元，十四人各付三百六十元，總共五千零四十元。所以有十四人參加。",
          "start": 169.0,
          "reveal": 169.0,
          "img": "work/solutions/page58/03-19.png",
          "width": 246
        }
      ],
      "orig": "work/questions/page58/03.png",
      "ow": 456,
      "video": "work/videos/page58/03.mp4",
      "duration": 177.946
    },
    {
      "name": "熟練 4｜客運票價",
      "problem": "客運票價每人 200 元，超過 12 人後，每增加 1 人，每人減收 10 元。某車班收到 2470 元，求乘客人數。",
      "w": 461,
      "instruction": "",
      "q": "work/questions/page58/04.png",
      "steps": [
        {
          "title": "確認人數超過 12 人",
          "eq": "12\\times200=2400<2470",
          "desc": "若不超過 12 人，最多收到 2400 元。",
          "alt": "十二人各付兩百元，最多只有兩千四百元。這一班收到兩千四百七十元，所以確實超過十二人。",
          "prompt": "這一班有沒有超過十二人？",
          "start": 0,
          "reveal": 3.9,
          "img": "work/solutions/page58/04-01.png",
          "width": 256
        },
        {
          "title": "設多了 x 人",
          "eq": "12+x",
          "desc": "x 是超過 12 人的部分。",
          "alt": "設超過十二人的部分是 x 人。所以全車有十二加 x 人。",
          "start": 12.6,
          "reveal": 12.6,
          "img": "work/solutions/page58/04-02.png",
          "width": 69
        },
        {
          "title": "算每人的票價",
          "eq": "200-10x",
          "desc": "每多 1 人，每位乘客都少付 10 元。",
          "alt": "多了 x 人，每個人就少付十 x 元。原價兩百元減掉十 x 元，才是實付票價。",
          "start": 18.0,
          "reveal": 18.0,
          "img": "work/solutions/page58/04-03.png",
          "width": 109
        },
        {
          "title": "用車資總額列式",
          "eq": "(12+x)(200-10x)=2470",
          "desc": "乘車人數乘以每人的票價。",
          "alt": "十二加 x，乘以兩百減十 x，等於兩千四百七十。",
          "start": 25.3,
          "reveal": 25.3,
          "img": "work/solutions/page58/04-04.png",
          "width": 290
        },
        {
          "title": "分配相乘",
          "eq": "2400-120x+200x-10x^2=2470",
          "desc": "12 和 x 都要乘進第二個括號。",
          "alt": "十二乘進去是兩千四百和負一百二十 x。再用 x 乘進去，是兩百 x 和負十 x 平方。",
          "start": 29.9,
          "reveal": 29.9,
          "img": "work/solutions/page58/04-05.png",
          "width": 372
        },
        {
          "title": "合併一次項",
          "eq": "-10x^2+80x+2400=2470",
          "desc": "負 120x 加 200x 等於 80x。",
          "alt": "負一百二十 x 加兩百 x，等於八十 x。",
          "start": 37.7,
          "reveal": 37.7,
          "img": "work/solutions/page58/04-06.png",
          "width": 298
        },
        {
          "title": "把 2470 移到左邊",
          "eq": "-10x^2+80x-70=0",
          "desc": "2400 減 2470 等於負 70。",
          "alt": "加兩千四百七十移到左邊變成減兩千四百七十。常數項剩下負七十。",
          "cue": "＋2470 → －2470",
          "start": 41.2,
          "reveal": 41.2,
          "img": "work/solutions/page58/04-07.png",
          "width": 230
        },
        {
          "title": "各項除以負 10",
          "eq": "x^2-8x+7=0",
          "desc": "注意每一項的正負號。",
          "alt": "各項除以負十。八十 x 變成負八 x，負七十變成正七。",
          "start": 47.8,
          "reveal": 47.8,
          "img": "work/solutions/page58/04-08.png",
          "width": 158
        },
        {
          "title": "左欄拆出二次項",
          "eq": "x\\times x=x^2",
          "desc": "左欄上下各填一個 x。",
          "alt": "用十字交乘法。左欄上面和下面各寫一個 x。直著乘，就是 x 平方。",
          "ab": [
            -1,
            -7
          ],
          "cross": 1,
          "prompt": "先看二次項，哪兩項相乘是 x 平方？",
          "start": 53.4,
          "reveal": 58.4,
          "img": "work/solutions/page58/04-09.png",
          "width": 486
        },
        {
          "title": "右欄拆出常數項",
          "eq": "(-1)\\times (-7)=7",
          "desc": "右上填負1，右下填負7。",
          "alt": "試著在右上角填負一，右下角填負七。直著乘等於七。",
          "ab": [
            -1,
            -7
          ],
          "cross": 2,
          "extra": [
            {
              "title": "先決定正負號",
              "eq": "1\\times 7=7",
              "desc": "兩數都要是負數。",
              "alt": "一乘以七等於七。乘積是正數，兩數要同號。一次項係數是負的，所以兩個都用負數。",
              "stage": "pair",
              "cross": 2,
              "ab": [
                -1,
                -7
              ],
              "start": 69.9,
              "img": "work/solutions/page58/04-10-sub12.png",
              "width": 486
            }
          ],
          "prompt": "乘積是七，正負號怎麼選？",
          "start": 65.6,
          "reveal": 78.5,
          "img": "work/solutions/page58/04-10.png",
          "width": 486
        },
        {
          "title": "第一條斜線　左上到右下",
          "eq": "x\\times (-7)=-7x",
          "desc": "藍線從左上到右下，x × (－7)＝－7x。",
          "alt": "相乘得到負七 x，寫在右下方。",
          "ab": [
            -1,
            -7
          ],
          "cross": 3,
          "extra": [
            {
              "title": "左上連到右下",
              "eq": "x\\times (-7)=?",
              "desc": "藍線連接左上和右下。",
              "alt": "從左上角的 x，連到右下角的負七。",
              "stage": "line",
              "cross": 3,
              "ab": [
                -1,
                -7
              ],
              "start": 87.5,
              "img": "work/solutions/page58/04-11-sub15.png",
              "width": 486
            }
          ],
          "prompt": "先看藍色的斜線。",
          "start": 84.0,
          "reveal": 90.9,
          "img": "work/solutions/page58/04-11.png",
          "width": 486
        },
        {
          "title": "第二條斜線　左下到右上",
          "eq": "x\\times (-1)=-x",
          "desc": "橘線從左下到右上，x × (－1)＝－x。",
          "alt": "相乘得到負 x，寫在右上方。",
          "ab": [
            -1,
            -7
          ],
          "cross": 4,
          "extra": [
            {
              "title": "左下連到右上",
              "eq": "x\\times (-1)=?",
              "desc": "橘線連接左下和右上。",
              "alt": "沿著橘線，從左下角的 x，連到右上角的負一。",
              "stage": "line",
              "cross": 4,
              "ab": [
                -1,
                -7
              ],
              "start": 98.1,
              "img": "work/solutions/page58/04-12-sub18.png",
              "width": 486
            }
          ],
          "prompt": "另一條斜線的乘積是多少？",
          "start": 94.0,
          "reveal": 102.4,
          "img": "work/solutions/page58/04-12.png",
          "width": 486
        },
        {
          "title": "核對一次項",
          "eq": "-7x+(-x)=-8x",
          "desc": "交叉乘積相加，正好等於原來的一次項。",
          "alt": "得到負八 x，跟原式的一次項相同，所以這樣排是對的。",
          "ab": [
            -1,
            -7
          ],
          "cross": 5,
          "extra": [
            {
              "title": "交叉乘積相加",
              "eq": "-7x+(-x)=?",
              "desc": "把藍色和橘色的兩項相加。",
              "alt": "把負七 x加上負 x。",
              "stage": "sum",
              "cross": 5,
              "ab": [
                -1,
                -7
              ],
              "start": 109.4,
              "img": "work/solutions/page58/04-13-sub21.png",
              "width": 486
            }
          ],
          "prompt": "怎麼知道這兩個數選對了？",
          "start": 105.4,
          "reveal": 111.6,
          "img": "work/solutions/page58/04-13.png",
          "width": 486
        },
        {
          "title": "橫著讀出兩個因式",
          "eq": "(x-1)(x-7)=0",
          "desc": "上排是 x－1，下排是 x－7。",
          "alt": "把兩個括號相乘，等於零。",
          "ab": [
            -1,
            -7
          ],
          "cross": 6,
          "extra": [
            {
              "title": "先讀上排",
              "eq": "(x-1)",
              "desc": "上排組成第一個因式。",
              "alt": "橫著讀。上排是 x 減一，放進第一個括號。",
              "stage": "upper",
              "cross": 6,
              "ab": [
                -1,
                -7
              ],
              "start": 119.8,
              "img": "work/solutions/page58/04-14-sub24.png",
              "width": 486
            },
            {
              "title": "再讀下排",
              "eq": "(x-7)",
              "desc": "下排組成第二個因式。",
              "alt": "下排是 x 減七，放進第二個括號。",
              "stage": "lower",
              "cross": 6,
              "ab": [
                -1,
                -7
              ],
              "start": 124.5,
              "img": "work/solutions/page58/04-14-sub25.png",
              "width": 486
            }
          ],
          "prompt": "兩個括號怎麼寫？",
          "start": 116.5,
          "reveal": 127.9,
          "img": "work/solutions/page58/04-14.png",
          "width": 486
        },
        {
          "title": "令各因式等於 0",
          "eq": "x-1=0或x-7=0",
          "desc": "乘積是 0，至少有一個因式是 0。",
          "alt": "可能是 x 減一等於零，也可能是 x 減七等於零。",
          "start": 130.7,
          "reveal": 130.7,
          "img": "work/solutions/page58/04-15.png",
          "width": 236
        },
        {
          "title": "分別移項求解",
          "eq": "x=1或x=7",
          "desc": "－1 移項變 ＋1，－7 移項變 ＋7。",
          "alt": "第一式，減一移到右邊變成加一，得到 x 等於一。第二式，減七移項變成加七，得到 x 等於七。",
          "start": 134.8,
          "reveal": 134.8,
          "img": "work/solutions/page58/04-16.png",
          "width": 158
        },
        {
          "title": "第一種人數",
          "eq": "12+1=13",
          "desc": "多 1 人，每張票減 10 元。",
          "alt": "如果只多一人，這一班就有十三人。",
          "prompt": "這兩個解都是正數，要怎麼檢查？",
          "start": 143.5,
          "reveal": 148.1,
          "img": "work/solutions/page58/04-17.png",
          "width": 122
        },
        {
          "title": "驗算 13 人",
          "eq": "13\\times(200-10)=2470",
          "desc": "13 人各付 190 元。",
          "alt": "每人付一百九十元，十三人合計兩千四百七十元，符合題意。",
          "start": 151.5,
          "reveal": 151.5,
          "img": "work/solutions/page58/04-18.png",
          "width": 246
        },
        {
          "title": "第二種人數",
          "eq": "12+7=19",
          "desc": "多 7 人，每張票減 70 元。",
          "alt": "如果多七人，這一班就有十九人。",
          "start": 157.0,
          "reveal": 157.0,
          "img": "work/solutions/page58/04-19.png",
          "width": 122
        },
        {
          "title": "驗算 19 人",
          "eq": "19\\times(200-70)=2470",
          "desc": "19 人各付 130 元。",
          "alt": "每人付一百三十元，十九人也剛好付了兩千四百七十元。",
          "start": 160.3,
          "reveal": 160.3,
          "img": "work/solutions/page58/04-20.png",
          "width": 246
        },
        {
          "title": "答　13 人或 19 人",
          "eq": "13\\times190=19\\times130",
          "desc": "兩種人數都符合，兩個答案都要寫。",
          "alt": "人數較多的時候，每人付得比較少。兩種情況的總收入相同，所以十三人和十九人都要保留。",
          "start": 165.3,
          "reveal": 165.3,
          "img": "work/solutions/page58/04-21.png",
          "width": 214
        }
      ],
      "orig": "work/questions/page58/04.png",
      "ow": 461,
      "video": "work/videos/page58/04.mp4",
      "duration": 174.696
    }
  ]
};
