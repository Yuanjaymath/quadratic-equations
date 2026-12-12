lessons[59] = {
  "title": "求解的近似值",
  "tip": "先保留根號，依題意選出合理的解，再代入題目給的近似值，最後四捨五入。",
  "sections": [
    {
      "no": "5",
      "title": "黃金比例",
      "pp": "184",
      "groups": [
        {
          "label": "類題 5",
          "sub": "例題 5",
          "items": [
            0
          ]
        },
        {
          "label": "熟練 5",
          "sub": "隨堂練習",
          "items": [
            1
          ]
        }
      ]
    },
    {
      "no": "練",
      "title": "面積與邊長",
      "pp": "",
      "groups": [
        {
          "label": "即時演練",
          "sub": "正方形與長方形",
          "items": [
            2
          ]
        }
      ]
    }
  ],
  "units": [
    {
      "name": "類題 5｜黃金比例畫框",
      "problem": "小雲想製作長方形畫框，長比寬等於長寬和比長。寬 20 公分，求長。取根號 5 約 2.24，四捨五入到整數位。",
      "w": 458,
      "instruction": "",
      "q": "work/questions/page59/01.png",
      "steps": [
        {
          "title": "設畫框長 x 公分",
          "eq": "x>20",
          "desc": "寬是 20 公分，長要大於寬。",
          "alt": "畫框的寬是二十公分，設長為 x 公分。長要大於二十，等一下要用這個條件選答案。",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page59/01-01.png",
          "width": 69
        },
        {
          "title": "先算長寬的和",
          "eq": "x+20",
          "desc": "把長 x 和寬 20 相加。",
          "alt": "看題目右邊的比，長加寬就是 x 加二十。",
          "start": 7.7,
          "reveal": 7.7,
          "img": "work/solutions/page59/01-02.png",
          "width": 69
        },
        {
          "title": "列出黃金比例",
          "eq": "x:20=(x+20):x",
          "desc": "長比寬，等於長寬和比長。",
          "alt": "左邊是長比寬，也就是 x 比二十。右邊用長寬的和，去比長，就是 x 加二十，比 x。",
          "prompt": "比的前後順序該怎麼排？",
          "start": 11.6,
          "reveal": 15.6,
          "img": "work/solutions/page59/01-03.png",
          "width": 193
        },
        {
          "title": "外項積等於內項積",
          "eq": "x\\cdot x=20(x+20)",
          "desc": "外項是兩個 x，內項是 20 和 x＋20。",
          "alt": "兩個最外面的 x 相乘，等於中間的二十乘以整個括號，x 加二十。",
          "prompt": "怎麼把比例式改寫成方程式？",
          "start": 23.7,
          "reveal": 28.0,
          "img": "work/solutions/page59/01-04.png",
          "width": 179
        },
        {
          "title": "分配乘開",
          "eq": "x^2=20x+400",
          "desc": "20 分別乘 x 和 20。",
          "alt": "左邊是 x 平方。右邊把二十乘進去，得到二十 x 加四百。",
          "start": 33.7,
          "reveal": 33.7,
          "img": "work/solutions/page59/01-05.png",
          "width": 159
        },
        {
          "title": "整理成標準式",
          "eq": "x^2-20x-400=0",
          "desc": "加 20x 和加 400 移到左邊都變減。",
          "alt": "加二十 x 移到左邊變成減二十 x。加四百移到左邊，也變成減四百。",
          "cue": "＋20x、＋400 → －20x、－400",
          "start": 39.4,
          "reveal": 39.4,
          "img": "work/solutions/page59/01-06.png",
          "width": 198
        },
        {
          "title": "找出三個係數",
          "eq": "a=1,\\ b=-20,\\ c=-400",
          "desc": "係數要連同正負號一起讀。",
          "alt": "準備套用公式解。二次項係數是一，一次項係數是負二十，常數項是負四百。",
          "start": 45.8,
          "reveal": 45.8,
          "img": "work/solutions/page59/01-07.png",
          "width": 288
        },
        {
          "title": "寫出公式解",
          "eq": "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
          "desc": "分母是 2a，根號內是 b²－4ac。",
          "alt": "分母是二乘以 a。分子先寫負 b，再寫正負根號，根號裡面是 b 平方減四 a c。",
          "start": 53.2,
          "reveal": 53.2,
          "img": "work/solutions/page59/01-08.png",
          "width": 173
        },
        {
          "title": "先算根號裡的數",
          "eq": "(-20)^2-4\\times1\\times(-400)",
          "desc": "把負 20 用括號括起來再平方。",
          "alt": "先算根號裡面。負二十整個平方，減掉四乘一再乘負四百。",
          "prompt": "負二十平方，負號要放在哪裡？",
          "start": 60.6,
          "reveal": 65.1,
          "img": "work/solutions/page59/01-09.png",
          "width": 257
        },
        {
          "title": "注意減掉負數",
          "eq": "400-(-1600)=2000",
          "desc": "減負 1600 等於加 1600。",
          "alt": "負二十的平方是四百。四乘一乘負四百，是負一千六百。四百減掉負一千六百，就得到兩千。",
          "start": 70.9,
          "reveal": 70.9,
          "img": "work/solutions/page59/01-10.png",
          "width": 240
        },
        {
          "title": "代回公式",
          "eq": "x=\\frac{20\\pm\\sqrt{2000}}{2}",
          "desc": "負 b 是正 20，分母 2a 是 2。",
          "alt": "負的負二十是正二十，分母是二。得到二分之，二十正負根號兩千。",
          "start": 80.0,
          "reveal": 80.0,
          "img": "work/solutions/page59/01-11.png",
          "width": 142
        },
        {
          "title": "找出完全平方因數",
          "eq": "2000=400\\times5=20^2\\times5",
          "desc": "400 是 20 的平方。",
          "alt": "兩千可以拆成四百乘五。四百剛好是二十的平方。",
          "prompt": "要留下根號五，兩千可以怎麼拆？",
          "start": 86.8,
          "reveal": 91.5,
          "img": "work/solutions/page59/01-12.png",
          "width": 264
        },
        {
          "title": "化簡根號",
          "eq": "\\sqrt{2000}=20\\sqrt{5}",
          "desc": "把根號 400 化成 20。",
          "alt": "根號四百等於二十，根號五保留，所以得到二十倍根號五。",
          "start": 96.4,
          "reveal": 96.4,
          "img": "work/solutions/page59/01-13.png",
          "width": 187
        },
        {
          "title": "分子兩項都除以 2",
          "eq": "x=\\frac{20\\pm20\\sqrt{5}}{2}=10\\pm10\\sqrt{5}",
          "desc": "常數和根號前的係數都要除以 2。",
          "alt": "二十除以二是十。根號五前面的二十，也要除以二。所以 x 等於十正負十倍根號五。",
          "start": 101.5,
          "reveal": 101.5,
          "img": "work/solutions/page59/01-14.png",
          "width": 284
        },
        {
          "title": "排除負的長度",
          "eq": "10-10\\sqrt{5}<0",
          "desc": "根號 5 大於 1，減號的解是負數。",
          "alt": "根號五大於一，所以十減十倍根號五小於零。長度不能是負數，要取加號。",
          "prompt": "兩個解都可以當畫框的長嗎？",
          "start": 109.8,
          "reveal": 113.9,
          "img": "work/solutions/page59/01-15.png",
          "width": 168
        },
        {
          "title": "代入題目給的近似值",
          "eq": "x\\approx10+10\\times2.24=32.4",
          "desc": "用 2.24 代替根號 5。",
          "alt": "把根號五換成二點二四。十加二十二點四，等於三十二點四。",
          "start": 121.0,
          "reveal": 121.0,
          "img": "work/solutions/page59/01-16.png",
          "width": 267
        },
        {
          "title": "答　長約 32 公分",
          "eq": "32.4\\approx 32",
          "desc": "十分位是 4，四捨五入到整數位。",
          "alt": "看十分位，四小於五，不進位。畫框的長約三十二公分，也確實比寬二十公分大。",
          "start": 127.0,
          "reveal": 127.0,
          "img": "work/solutions/page59/01-17.png",
          "width": 106
        }
      ],
      "orig": "work/questions/page59/01.png",
      "ow": 458,
      "video": "work/videos/page59/01.mp4",
      "duration": 135.762
    },
    {
      "name": "熟練 5｜鞋子的高度",
      "problem": "明娟身高 170 公分，下半身長 100 公分。穿鞋後全身身長比下半身長等於下半身長比上半身長，求鞋子高度。根號 5 約 2.24，四捨五入到整數位。",
      "w": 466,
      "instruction": "",
      "q": "work/questions/page59/02.png",
      "steps": [
        {
          "title": "算出上半身長",
          "eq": "170-100=70",
          "desc": "全身身高扣掉下半身長。",
          "alt": "明娟身高一百七十公分，下半身長一百公分。相減，得到上半身長七十公分。",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page59/02-01.png",
          "width": 163
        },
        {
          "title": "設鞋高為 x 公分",
          "eq": "x>0",
          "desc": "鞋子增加的高度必須是正數。",
          "alt": "設鞋子的高度為 x 公分。要找的是正的高度。",
          "start": 7.3,
          "reveal": 7.3,
          "img": "work/solutions/page59/02-02.png",
          "width": 55
        },
        {
          "title": "寫出穿鞋後的身長",
          "eq": "170+x,\\quad100+x,\\quad70",
          "desc": "全身和下半身加 x，上半身不變。",
          "alt": "穿上鞋，全身變成一百七十加 x，下半身變成一百加 x。上半身還是七十公分。",
          "prompt": "穿上鞋，哪兩個長度會一起增加？",
          "start": 11.9,
          "reveal": 16.6,
          "img": "work/solutions/page59/02-03.png",
          "width": 247
        },
        {
          "title": "依順序列比例式",
          "eq": "(170+x):(100+x)=(100+x):70",
          "desc": "下半身長在比例式中出現兩次。",
          "alt": "左邊是全身比下半身。右邊是下半身比上半身。注意，兩個下半身長都要加上鞋高。",
          "start": 24.3,
          "reveal": 24.3,
          "img": "work/solutions/page59/02-04.png",
          "width": 376
        },
        {
          "title": "外項積等於內項積",
          "eq": "70(170+x)=(100+x)^2",
          "desc": "兩個內項相同，乘積可寫成平方。",
          "alt": "外項相乘是七十乘以一百七十加 x。兩個內項相同，所以右邊是一百加 x，整個括號的平方。",
          "prompt": "右邊為什麼會出現平方？",
          "start": 32.9,
          "reveal": 36.8,
          "img": "work/solutions/page59/02-05.png",
          "width": 261
        },
        {
          "title": "用和的平方公式",
          "eq": "(100+x)^2=10000+200x+x^2",
          "desc": "中間項是 2 乘 100 再乘 x。",
          "alt": "一百的平方是一萬。中間項是二乘一百再乘 x，得到兩百 x。最後還有 x 平方。",
          "start": 45.1,
          "reveal": 45.1,
          "img": "work/solutions/page59/02-06.png",
          "width": 333
        },
        {
          "title": "展開原式左邊",
          "eq": "11900+70x=10000+200x+x^2",
          "desc": "70 乘 170 等於 11900。",
          "alt": "左邊用七十乘進去，得到一萬一千九百加七十 x。右邊寫下剛才的展開式。",
          "start": 53.2,
          "reveal": 53.2,
          "img": "work/solutions/page59/02-07.png",
          "width": 359
        },
        {
          "title": "移項到有二次項的一邊",
          "eq": "x^2+200x-70x+10000-11900=0",
          "desc": "先對調等號左右，再把右邊兩項移到左邊。",
          "alt": "把有 x 平方的這一邊寫在左邊。加七十 x 移過來變成減七十 x，加一萬一千九百也變成減。",
          "cue": "＋70x、＋11900 → －70x、－11900",
          "start": 60.0,
          "reveal": 60.0,
          "img": "work/solutions/page59/02-08.png",
          "width": 398
        },
        {
          "title": "合併同類項",
          "eq": "x^2+130x-1900=0",
          "desc": "200－70＝130，10000－11900＝－1900。",
          "alt": "兩百 x 減七十 x 是一百三十 x。一萬減一萬一千九百，是負一千九百。",
          "start": 68.1,
          "reveal": 68.1,
          "img": "work/solutions/page59/02-09.png",
          "width": 225
        },
        {
          "title": "找出係數",
          "eq": "a=1,\\ b=130,\\ c=-1900",
          "desc": "常數項要帶負號。",
          "alt": "二次項係數是一，一次項係數是一百三十，常數項是負一千九百。",
          "start": 74.8,
          "reveal": 74.8,
          "img": "work/solutions/page59/02-10.png",
          "width": 289
        },
        {
          "title": "寫出公式解",
          "eq": "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
          "desc": "先計算根號內的 b²－4ac。",
          "alt": "用公式解。分母是二 a，分子是負 b，正負根號，根號內是 b 平方減四 a c。",
          "start": 80.5,
          "reveal": 80.5,
          "img": "work/solutions/page59/02-11.png",
          "width": 173
        },
        {
          "title": "代入根號內的數",
          "eq": "130^2-4\\times1\\times(-1900)",
          "desc": "減去負數會變加。",
          "alt": "一百三十的平方，減掉四乘一再乘負一千九百。",
          "prompt": "常數項是負的，減掉這一項會變成什麼？",
          "start": 87.8,
          "reveal": 93.0,
          "img": "work/solutions/page59/02-12.png",
          "width": 249
        },
        {
          "title": "算出根號內的值",
          "eq": "16900+7600=24500",
          "desc": "130 的平方是 16900。",
          "alt": "一萬六千九百，加上七千六百，得到兩萬四千五百。",
          "start": 97.1,
          "reveal": 97.1,
          "img": "work/solutions/page59/02-13.png",
          "width": 244
        },
        {
          "title": "代回公式",
          "eq": "x=\\frac{-130\\pm\\sqrt{24500}}{2}",
          "desc": "負 b 是負 130，分母是 2。",
          "alt": "代回公式，得到二分之，負一百三十正負根號兩萬四千五百。",
          "start": 101.7,
          "reveal": 101.7,
          "img": "work/solutions/page59/02-14.png",
          "width": 174
        },
        {
          "title": "拆出平方數",
          "eq": "24500=4900\\times5=70^2\\times5",
          "desc": "4900 是 70 的平方。",
          "alt": "把兩萬四千五百拆成四千九百乘五。四千九百是七十的平方。",
          "start": 107.1,
          "reveal": 107.1,
          "img": "work/solutions/page59/02-15.png",
          "width": 291
        },
        {
          "title": "化簡根號",
          "eq": "\\sqrt{24500}=70\\sqrt{5}",
          "desc": "根號 4900 等於 70。",
          "alt": "所以根號兩萬四千五百，等於七十倍根號五。",
          "start": 112.9,
          "reveal": 112.9,
          "img": "work/solutions/page59/02-16.png",
          "width": 201
        },
        {
          "title": "分子兩項都除以 2",
          "eq": "x=\\frac{-130\\pm70\\sqrt{5}}{2}=-65\\pm35\\sqrt{5}",
          "desc": "負 130 除以 2 是負 65，70 除以 2 是 35。",
          "alt": "負一百三十除以二是負六十五。七十除以二是三十五。所以得到負六十五正負三十五倍根號五。",
          "start": 116.9,
          "reveal": 116.9,
          "img": "work/solutions/page59/02-17.png",
          "width": 333
        },
        {
          "title": "取正的鞋高",
          "eq": "-65-35\\sqrt{5}<0",
          "desc": "減號的解小於 0，不合題意。",
          "alt": "負六十五再減去一個正數，結果一定是負的。所以要選加號。",
          "prompt": "哪一個解一定不可能是鞋高？",
          "start": 125.8,
          "reveal": 129.7,
          "img": "work/solutions/page59/02-18.png",
          "width": 186
        },
        {
          "title": "用近似值計算",
          "eq": "x\\approx-65+35\\times2.24=13.4",
          "desc": "35 乘 2.24 得 78.4，再減 65。",
          "alt": "用二點二四代替根號五。三十五乘二點二四，得到七十八點四。再減六十五，得到十三點四。",
          "start": 135.5,
          "reveal": 135.5,
          "img": "work/solutions/page59/02-19.png",
          "width": 293
        },
        {
          "title": "答　鞋高約 13 公分",
          "eq": "13.4\\approx 13",
          "desc": "十分位是 4，捨去。",
          "alt": "四捨五入到整數位，鞋子高度約為十三公分。",
          "start": 144.5,
          "reveal": 144.5,
          "img": "work/solutions/page59/02-20.png",
          "width": 106
        }
      ],
      "orig": "work/questions/page59/02.png",
      "ow": 466,
      "video": "work/videos/page59/02.mp4",
      "duration": 149.768
    },
    {
      "name": "即時演練｜正方形的邊長",
      "problem": "正方形邊長比長方形的寬多 4 公分，長方形長 12 公分，正方形面積多 40 平方公分。求正方形邊長。根號 7 約 2.65，四捨五入到整數位。",
      "w": 808,
      "instruction": "",
      "q": "work/questions/page59/03-narrow.png",
      "steps": [
        {
          "title": "設正方形邊長為 x 公分",
          "eq": "x>4",
          "desc": "邊長比長方形的寬多 4 公分。",
          "alt": "這題直接把要找的正方形邊長設成 x 公分。它比長方形的寬多四公分，所以一定大於四。",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page59/03-01.png",
          "width": 55
        },
        {
          "title": "寫出長方形的寬",
          "eq": "x-4",
          "desc": "從較長的邊減去相差的 4 公分。",
          "alt": "正方形邊長比較長。要找長方形的寬，要把 x 減掉四。",
          "prompt": "長方形的寬要用加四，還是減四？",
          "start": 7.8,
          "reveal": 12.5,
          "img": "work/solutions/page59/03-02.png",
          "width": 55
        },
        {
          "title": "分別表示兩個面積",
          "eq": "x^2,\\quad12(x-4)",
          "desc": "正方形是邊長平方，長方形是長乘寬。",
          "alt": "正方形的面積是 x 平方。長方形的長是十二，乘上寬 x 減四，就得到長方形面積。",
          "start": 18.1,
          "reveal": 18.1,
          "img": "work/solutions/page59/03-03.png",
          "width": 154
        },
        {
          "title": "用面積差列式",
          "eq": "x^2=12(x-4)+40",
          "desc": "長方形的面積加 40 等於正方形面積。",
          "alt": "長方形面積比較小，要加上四十，才等於正方形面積。",
          "prompt": "四十要加在哪一個面積上？",
          "start": 25.9,
          "reveal": 29.9,
          "img": "work/solutions/page59/03-04.png",
          "width": 203
        },
        {
          "title": "分配乘開",
          "eq": "x^2=12x-48+40",
          "desc": "12 乘負 4 得負 48。",
          "alt": "十二乘 x 得十二 x。十二乘負四得負四十八。別漏掉後面的加四十。",
          "start": 35.0,
          "reveal": 35.0,
          "img": "work/solutions/page59/03-05.png",
          "width": 198
        },
        {
          "title": "合併常數",
          "eq": "x^2=12x-8",
          "desc": "負 48 加 40 得負 8。",
          "alt": "負四十八加四十，等於負八。",
          "start": 42.0,
          "reveal": 42.0,
          "img": "work/solutions/page59/03-06.png",
          "width": 132
        },
        {
          "title": "把 12x 移到左邊",
          "eq": "x^2-12x=-8",
          "desc": "二次項係數已是 1，可以直接配方。",
          "alt": "加十二 x 移到左邊變成減十二 x。常數負八留在右邊。",
          "cue": "＋12x → －12x",
          "start": 45.0,
          "reveal": 45.0,
          "img": "work/solutions/page59/03-07.png",
          "width": 158
        },
        {
          "title": "一次項係數取一半",
          "eq": "(-12)\\div2=-6",
          "desc": "連同負號一起除以 2。",
          "alt": "一次項係數是負十二，除以二得到負六。",
          "start": 50.5,
          "reveal": 50.5,
          "img": "work/solutions/page59/03-08.png",
          "width": 165
        },
        {
          "title": "取一半後再平方",
          "eq": "(-6)^2=36",
          "desc": "負 6 乘負 6 得到 36。",
          "alt": "把負六整個平方，算出要補的數是三十六。",
          "start": 54.3,
          "reveal": 54.3,
          "img": "work/solutions/page59/03-09.png",
          "width": 121
        },
        {
          "title": "等號兩邊都補 36",
          "eq": "x^2-12x+36=-8+36",
          "desc": "兩邊補上相同的數，等式才成立。",
          "alt": "左邊多了三十六，為了讓等式成立，右邊也要加三十六。",
          "extra": [
            {
              "title": "先看左邊",
              "eq": "x^2-12x+36=-8+?",
              "desc": "右邊的問號要填多少？",
              "alt": "左邊先補上三十六，右邊呢？",
              "start": 61.8,
              "img": "work/solutions/page59/03-10-sub12.png",
              "width": 245
            }
          ],
          "prompt": "三十六要補在哪裡？",
          "start": 58.2,
          "reveal": 65.8,
          "img": "work/solutions/page59/03-10.png",
          "width": 261
        },
        {
          "title": "左邊合成完全平方式",
          "eq": "(x-6)^2=-8+36",
          "desc": "括號裡填剛才算出的負 6。",
          "alt": "左邊合成 x 減六，整個括號的平方。右邊先保留負八加三十六。",
          "start": 70.6,
          "reveal": 70.6,
          "img": "work/solutions/page59/03-11.png",
          "width": 203
        },
        {
          "title": "算出右邊",
          "eq": "(x-6)^2=28",
          "desc": "負 8 加 36 等於 28。",
          "alt": "右邊負八加三十六，算出二十八。",
          "start": 76.7,
          "reveal": 76.7,
          "img": "work/solutions/page59/03-12.png",
          "width": 137
        },
        {
          "title": "取正、負平方根",
          "eq": "x-6=\\pm\\sqrt{28}",
          "desc": "平方根要考慮正、負兩種。",
          "alt": "所以 x 減六，等於正負根號二十八。",
          "start": 80.0,
          "reveal": 80.0,
          "img": "work/solutions/page59/03-13.png",
          "width": 165
        },
        {
          "title": "化簡根號",
          "eq": "\\sqrt{28}=\\sqrt{4\\times7}=2\\sqrt{7}",
          "desc": "根號 4 等於 2。",
          "alt": "二十八是四乘七。根號四等於二，所以化簡成兩倍根號七。",
          "start": 83.6,
          "reveal": 83.6,
          "img": "work/solutions/page59/03-14.png",
          "width": 257
        },
        {
          "title": "移項求出邊長",
          "eq": "x=6\\pm2\\sqrt{7}",
          "desc": "減 6 移到右邊變加 6。",
          "alt": "減六移到右邊變成加六，得到六正負兩倍根號七。",
          "cue": "－6 → ＋6",
          "start": 89.5,
          "reveal": 89.5,
          "img": "work/solutions/page59/03-15.png",
          "width": 140
        },
        {
          "title": "先檢查較小的解",
          "eq": "6-2\\times2.65=0.7<4",
          "desc": "若邊長約 0.7，長方形的寬會是負數。",
          "alt": "減號的解約是零點七公分。雖然是正數，卻比四小，這樣長方形的寬就變成負數了。",
          "prompt": "只要邊長是正數，就可以嗎？",
          "start": 93.8,
          "reveal": 98.3,
          "img": "work/solutions/page59/03-16.png",
          "width": 228
        },
        {
          "title": "計算較大的解",
          "eq": "x\\approx6+2\\times2.65=11.3",
          "desc": "根號 7 用題目給的 2.65 代替。",
          "alt": "加號的解，約是六加兩倍的二點六五，等於十一點三，符合大於四的條件。",
          "start": 106.1,
          "reveal": 106.1,
          "img": "work/solutions/page59/03-17.png",
          "width": 240
        },
        {
          "title": "答　正方形邊長約 11 公分",
          "eq": "11.3\\approx 11",
          "desc": "十分位是 3，捨去。",
          "alt": "取到整數位，正方形的邊長約十一公分。",
          "start": 112.4,
          "reveal": 112.4,
          "img": "work/solutions/page59/03-18.png",
          "width": 106
        }
      ],
      "orig": "work/questions/page59/03.png",
      "ow": 808,
      "video": "work/videos/page59/03.mp4",
      "duration": 117.148,
      "narrow": true
    }
  ]
};
