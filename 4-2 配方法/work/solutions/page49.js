lessons[49] = {
  "title": "平方根解法",
  "tip": "形如 (ax＋b)²＝c（c ≥ 0）的方程式，可利用平方根的概念求解。",
  "sections": [
    {
      "no": "1",
      "title": "利用平方根求解",
      "pp": "161",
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
            1,
            2
          ],
          "head": "work/questions/page49/prompt-1-1.png",
          "hw": 238
        }
      ]
    },
    {
      "no": "2",
      "title": "平方根求解",
      "pp": "162",
      "groups": [
        {
          "label": "類題 2",
          "sub": "例題 2",
          "items": [
            3,
            4
          ],
          "head": "work/questions/page49/prompt-2-0.png",
          "hw": 238
        },
        {
          "label": "熟練 2",
          "sub": "隨堂練習",
          "items": [
            5,
            6
          ],
          "head": "work/questions/page49/prompt-2-1.png",
          "hw": 217
        }
      ]
    }
  ],
  "units": [
    {
      "name": "類題 1",
      "q": "work/questions/page49/01.png",
      "w": 370,
      "orig": "work/questions/page49/01.png",
      "ow": 370,
      "steps": [
        {
          "eq": "9x^2=7",
          "title": "找出平方項",
          "desc": "平方項前面乘了 9。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "先找出 x，再代回原式檢驗。你看，x 的平方，前面還乘了九。",
          "img": "work/solutions/page49/01-01.png",
          "width": 86
        },
        {
          "eq": "x^2=\\frac{7}{9}",
          "title": "乘 9 移到右邊",
          "desc": "乘法移過等號變除法。",
          "cue": "× 9 → ÷ 9",
          "start": 6.6,
          "reveal": 9.2,
          "prompt": "怎麼讓平方項單獨留下呢？",
          "alt": "把乘九移到右邊，變成除以九。得到 x 的平方等於九分之七。",
          "img": "work/solutions/page49/01-02.png",
          "width": 70
        },
        {
          "eq": "x=\\pm\\sqrt{\\frac{7}{9}}",
          "title": "取正、負平方根",
          "desc": "相反數的平方相同。",
          "start": 15.0,
          "reveal": 16.8,
          "prompt": "只有正的解嗎？",
          "alt": "一個數和它的相反數，平方後都一樣。根號前記得加上正負號。",
          "img": "work/solutions/page49/01-03.png",
          "width": 124
        },
        {
          "eq": "x=\\pm\\frac{\\sqrt{7}}{3}",
          "title": "分子、分母分別開根號",
          "desc": "根號 9 等於 3。",
          "start": 22.8,
          "reveal": 24.9,
          "prompt": "分母可以怎麼化簡？",
          "alt": "分子保留根號七，分母的根號九等於三。兩個解就是正負三分之根號七。",
          "img": "work/solutions/page49/01-04.png",
          "width": 111
        },
        {
          "eq": "9\\times\\left(\\frac{\\sqrt{7}}{3}\\right)^2=9\\times\\frac{7}{9}=7",
          "title": "代回正的解",
          "desc": "左邊算出 7，符合原式。",
          "start": 31.7,
          "reveal": 37.8,
          "prompt": "先檢查正的解",
          "alt": "三分之根號七平方後，是九分之七。再乘以九，剛好等於七。",
          "img": "work/solutions/page49/01-05.png",
          "width": 262,
          "extra": [
            {
              "eq": "9\\times\\left(\\frac{\\sqrt{7}}{3}\\right)^2",
              "title": "先代入正的解",
              "desc": "依照算式順序化簡。",
              "start": 33.6,
              "alt": "先代入正的解",
              "img": "work/solutions/page49/01-05-sub0.png",
              "width": 128
            },
            {
              "eq": "9\\times\\left(\\frac{\\sqrt{7}}{3}\\right)^2=9\\times\\frac{7}{9}",
              "title": "先算平方",
              "desc": "依照算式順序化簡。",
              "start": 35.9,
              "alt": "先算平方",
              "img": "work/solutions/page49/01-05-sub1.png",
              "width": 215
            }
          ]
        },
        {
          "eq": "9\\times\\left(-\\frac{\\sqrt{7}}{3}\\right)^2=9\\times\\frac{7}{9}=7",
          "title": "代回負的解",
          "desc": "負號一起平方，結果也是 7。",
          "start": 39.9,
          "reveal": 46.4,
          "prompt": "負的解也符合嗎？",
          "alt": "記得負號也要放進括號裡。負負得正，結果還是七，兩個解都正確。",
          "img": "work/solutions/page49/01-06.png",
          "width": 283,
          "extra": [
            {
              "eq": "9\\times\\left(-\\frac{\\sqrt{7}}{3}\\right)^2",
              "title": "負號要一起平方",
              "desc": "依照算式順序化簡。",
              "start": 41.7,
              "alt": "負號要一起平方",
              "img": "work/solutions/page49/01-06-sub0.png",
              "width": 149
            },
            {
              "eq": "9\\times\\left(-\\frac{\\sqrt{7}}{3}\\right)^2=9\\times\\frac{7}{9}",
              "title": "負負得正",
              "desc": "依照算式順序化簡。",
              "start": 44.3,
              "alt": "負負得正",
              "img": "work/solutions/page49/01-06-sub1.png",
              "width": 236
            }
          ]
        }
      ],
      "duration": 49.8,
      "video": "work/videos/page49/01.mp4",
      "instruction": "解一元二次方程式，並將所得的解代回原方程式檢驗。",
      "problem": "9x²＝7"
    },
    {
      "name": "熟練 1（1）",
      "q": "work/questions/page49/02.png",
      "w": 85,
      "orig": "work/questions/page49/02-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "x^2=13",
          "title": "看清楚平方項",
          "desc": "找出平方後等於 13 的數。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "看到 x 的平方等於十三，先別急著寫答案。",
          "img": "work/solutions/page49/02-01.png",
          "width": 87
        },
        {
          "eq": "(\\sqrt{13})^2=13",
          "title": "先試正的數",
          "desc": "根號 13 的平方就是 13。",
          "start": 3.8,
          "reveal": 6.4,
          "prompt": "哪個正數的平方等於十三？",
          "alt": "對，就是根號十三。",
          "img": "work/solutions/page49/02-02.png",
          "width": 157
        },
        {
          "eq": "(-\\sqrt{13})^2=13",
          "title": "再試相反數",
          "desc": "負數乘以負數會得到正數。",
          "start": 8.6,
          "reveal": 12.5,
          "prompt": "想一想，負根號十三，平方後是多少？",
          "alt": "也是十三！因為負數乘以負數，會得到正數。",
          "img": "work/solutions/page49/02-03.png",
          "width": 178
        },
        {
          "eq": "x=\\pm\\sqrt{13}",
          "title": "用正負號合寫",
          "desc": "兩個解都要保留。",
          "start": 17.3,
          "reveal": 19.6,
          "prompt": "怎麼把兩個解寫在一起？",
          "alt": "兩個解合在一起，就是 x 等於正負根號十三。",
          "img": "work/solutions/page49/02-04.png",
          "width": 141
        }
      ],
      "duration": 25.0,
      "video": "work/videos/page49/02.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²＝13"
    },
    {
      "name": "熟練 1（2）",
      "q": "work/questions/page49/03.png",
      "w": 104,
      "orig": "work/questions/page49/03-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "16x^2=81",
          "title": "找出平方項",
          "desc": "平方項前面乘了 16。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "被平方的是 x。前面還乘了十六，先把它移項。",
          "img": "work/solutions/page49/03-01.png",
          "width": 113
        },
        {
          "eq": "x^2=\\frac{81}{16}",
          "title": "乘 16 移到右邊",
          "desc": "乘法移過等號變除法。",
          "cue": "× 16 → ÷ 16",
          "start": 5.0,
          "reveal": 7.5,
          "prompt": "移過去要改成什麼運算？",
          "alt": "乘十六移到右邊變成除以十六，得到十六分之八十一。",
          "img": "work/solutions/page49/03-02.png",
          "width": 81
        },
        {
          "eq": "x=\\pm\\sqrt{\\frac{81}{16}}",
          "title": "取正、負平方根",
          "desc": "正數和它的相反數都符合。",
          "start": 12.3,
          "reveal": 14.1,
          "prompt": "平方根有幾個？",
          "alt": "負數平方也會得到正數，所以根號前面要寫正負號。",
          "img": "work/solutions/page49/03-03.png",
          "width": 135
        },
        {
          "eq": "x=\\pm\\frac{\\sqrt{81}}{\\sqrt{16}}",
          "title": "分子、分母分別開根號",
          "desc": "先找出它們是誰的平方。",
          "start": 18.7,
          "reveal": 20.9,
          "prompt": "分數的根號怎麼算呢？",
          "alt": "把分子、分母分開看，分別開根號。",
          "img": "work/solutions/page49/03-04.png",
          "width": 122
        },
        {
          "eq": "x=\\pm\\frac{9}{4}",
          "title": "算出兩個解",
          "desc": "9 的平方是 81，4 的平方是 16。",
          "start": 24.6,
          "reveal": 24.6,
          "prompt": "",
          "alt": "九的平方是八十一，四的平方是十六。所以 x 等於正負四分之九。",
          "img": "work/solutions/page49/03-05.png",
          "width": 86
        }
      ],
      "duration": 32.4,
      "video": "work/videos/page49/03.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "16x²＝81"
    },
    {
      "name": "類題 2（1）",
      "q": "work/questions/page49/04.png",
      "w": 135,
      "orig": "work/questions/page49/04-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "(x-3)^2=6",
          "title": "把括號當成一個數",
          "desc": "整個括號一起平方。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "平方記號在括號外面。先把 x 減三，整個看成一個數。",
          "img": "work/solutions/page49/04-01.png",
          "width": 135
        },
        {
          "eq": "x-3=\\pm\\sqrt{6}",
          "title": "取正、負平方根",
          "desc": "先求出括號裡的值。",
          "start": 5.5,
          "reveal": 9.1,
          "prompt": "這個數平方後等於六，它可能是多少呢？",
          "alt": "可能是根號六，也可能是負根號六。",
          "img": "work/solutions/page49/04-02.png",
          "width": 171
        },
        {
          "eq": "x=3\\pm\\sqrt{6}",
          "title": "減 3 移到右邊",
          "desc": "減變加，正負號保留。",
          "cue": "－3 → ＋3",
          "start": 12.5,
          "reveal": 14.8,
          "prompt": "怎麼讓左邊只剩下 x？",
          "alt": "減三移到右邊變加三。把三寫在前面，就是三加根號六，或三減根號六。",
          "img": "work/solutions/page49/04-03.png",
          "width": 141
        }
      ],
      "duration": 23.2,
      "video": "work/videos/page49/04.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "(x－3)²＝6"
    },
    {
      "name": "類題 2（2）",
      "q": "work/questions/page49/05.png",
      "w": 165,
      "orig": "work/questions/page49/05-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "(-2x+5)^2=8",
          "title": "把括號當成一個數",
          "desc": "整個括號一起平方。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "先看清楚，被平方的是整個括號，負二 x 加五。",
          "img": "work/solutions/page49/05-01.png",
          "width": 171
        },
        {
          "eq": "-2x+5=\\pm\\sqrt{8}",
          "title": "取正、負平方根",
          "desc": "結果為正數，有兩種可能。",
          "start": 4.5,
          "reveal": 4.5,
          "prompt": "",
          "alt": "這個數的平方等於八，所以負二 x 加五，等於正負根號八。",
          "img": "work/solutions/page49/05-02.png",
          "width": 205
        },
        {
          "eq": "\\sqrt{8}=\\sqrt{4\\times2}=2\\sqrt{2}",
          "title": "化簡根號 8",
          "desc": "拆出完全平方因數 4。",
          "start": 9.5,
          "reveal": 14.7,
          "prompt": "根號八還能化簡嗎？",
          "alt": "把八拆成四乘以二。根號四等於二，所以得到二倍根號二。",
          "img": "work/solutions/page49/05-03.png",
          "width": 271,
          "extra": [
            {
              "eq": "\\sqrt{8}=\\sqrt{4\\times2}",
              "title": "先拆出完全平方因數",
              "desc": "依照算式順序化簡。",
              "start": 11.7,
              "alt": "先拆出完全平方因數",
              "img": "work/solutions/page49/05-03-sub0.png",
              "width": 174
            }
          ]
        },
        {
          "eq": "-2x=-5\\pm2\\sqrt{2}",
          "title": "加 5 移到右邊",
          "desc": "加變減，右邊出現負 5。",
          "cue": "＋5 → －5",
          "start": 17.5,
          "reveal": 20.3,
          "prompt": "回到方程式，先移哪一項？",
          "alt": "左邊的加五，移到右邊變減五。整理成負五，正負二倍根號二。",
          "img": "work/solutions/page49/05-04.png",
          "width": 221
        },
        {
          "eq": "x=\\frac{-5\\pm2\\sqrt{2}}{-2}",
          "title": "乘負 2 移到右邊",
          "desc": "整個右式都要除以負 2。",
          "cue": "× (－2) → ÷ (－2)",
          "start": 26.4,
          "reveal": 28.7,
          "prompt": "怎麼讓左邊只剩下 x？",
          "alt": "把乘負二移過去，變成除以負二。注意，整個右式都要寫在分子上。",
          "img": "work/solutions/page49/05-05.png",
          "width": 138
        },
        {
          "eq": "\\frac{2\\sqrt{2}}{-2}=-\\sqrt{2},\\quad\\frac{-2\\sqrt{2}}{-2}=\\sqrt{2}",
          "title": "分開看根號項",
          "desc": "除以負數，正負號對調。",
          "start": 35.3,
          "reveal": 41.5,
          "prompt": "除以負數，符號會怎麼變呢？",
          "alt": "正的二倍根號二變成負根號二。負的二倍根號二，則變成正根號二。",
          "parts": [
            "work/solutions/page49/05-06-0.png",
            "work/solutions/page49/05-06-1.png"
          ],
          "extra": [
            {
              "eq": "\\frac{2\\sqrt{2}}{-2}=-\\sqrt{2}",
              "title": "先看正的根號項",
              "desc": "依照算式順序化簡。",
              "start": 38.2,
              "alt": "先看正的根號項",
              "img": "work/solutions/page49/05-06-sub0.png",
              "width": 162
            }
          ]
        },
        {
          "eq": "x=\\frac{5}{2}\\pm\\sqrt{2}",
          "title": "合寫兩個解",
          "desc": "負 5 除以負 2 得二分之五。",
          "start": 44.6,
          "reveal": 44.6,
          "prompt": "",
          "alt": "負五除以負二，是二分之五。兩個解只是交換順序，所以合寫成二分之五，正負根號二。",
          "img": "work/solutions/page49/05-07.png",
          "width": 140
        }
      ],
      "duration": 54.1,
      "video": "work/videos/page49/05.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "(－2x＋5)²＝8"
    },
    {
      "name": "熟練 2（1）",
      "q": "work/questions/page49/06.png",
      "w": 134,
      "orig": "work/questions/page49/06-full.png",
      "ow": 217,
      "steps": [
        {
          "eq": "(x+2)^2=5",
          "title": "把括號當成一個數",
          "desc": "整個括號一起平方。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "先別急著展開。把 x 加二，整個當成一個數。",
          "img": "work/solutions/page49/06-01.png",
          "width": 134
        },
        {
          "eq": "x+2=\\pm\\sqrt{5}",
          "title": "取正、負平方根",
          "desc": "先求出括號裡的值。",
          "start": 4.7,
          "reveal": 7.2,
          "prompt": "哪兩個數的平方會等於五？",
          "alt": "根號五，還有負根號五。所以 x 加二等於正負根號五。",
          "img": "work/solutions/page49/06-02.png",
          "width": 171
        },
        {
          "eq": "x=-2\\pm\\sqrt{5}",
          "title": "加 2 移到右邊",
          "desc": "加變減，把負 2 寫在前面。",
          "cue": "＋2 → －2",
          "start": 12.5,
          "reveal": 14.9,
          "prompt": "加二移過去會變成什麼？",
          "alt": "加二移到右邊，變成減二。一個解是負二加根號五，另一個是負二減根號五。",
          "img": "work/solutions/page49/06-03.png",
          "width": 171
        }
      ],
      "duration": 23.4,
      "video": "work/videos/page49/06.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "(x＋2)²＝5"
    },
    {
      "name": "熟練 2（2）",
      "q": "work/questions/page49/07.png",
      "w": 156,
      "orig": "work/questions/page49/07-full.png",
      "ow": 217,
      "steps": [
        {
          "eq": "(6x-4)^2=20",
          "title": "把括號當成一個數",
          "desc": "先求括號裡的值。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "先看平方記號的位置。被平方的是整個括號，也就是六 x 減四。",
          "img": "work/solutions/page49/07-01.png",
          "width": 166
        },
        {
          "eq": "6x-4=\\pm\\sqrt{20}",
          "title": "取正、負平方根",
          "desc": "相反數的平方相同。",
          "start": 6.1,
          "reveal": 6.1,
          "prompt": "",
          "alt": "這個數平方後是二十，所以六 x 減四，等於正負根號二十。",
          "img": "work/solutions/page49/07-02.png",
          "width": 200
        },
        {
          "eq": "\\sqrt{20}=\\sqrt{4\\times5}=2\\sqrt{5}",
          "title": "化簡根號 20",
          "desc": "拆出完全平方因數 4。",
          "start": 11.5,
          "reveal": 17.0,
          "prompt": "二十有哪個完全平方因數？",
          "alt": "把二十拆成四乘以五。根號四等於二，所以得到二倍根號五。",
          "img": "work/solutions/page49/07-03.png",
          "width": 286,
          "extra": [
            {
              "eq": "\\sqrt{20}=\\sqrt{4\\times5}",
              "title": "先拆出完全平方因數",
              "desc": "依照算式順序化簡。",
              "start": 14.0,
              "alt": "先拆出完全平方因數",
              "img": "work/solutions/page49/07-03-sub0.png",
              "width": 189
            }
          ]
        },
        {
          "eq": "6x=4\\pm2\\sqrt{5}",
          "title": "減 4 移到右邊",
          "desc": "減變加，把 4 寫在前面。",
          "cue": "－4 → ＋4",
          "start": 19.8,
          "reveal": 22.6,
          "prompt": "回到方程式，減四怎麼移？",
          "alt": "減四移到右邊變成加四。現在，六 x 等於四，正負二倍根號五。",
          "img": "work/solutions/page49/07-04.png",
          "width": 170
        },
        {
          "eq": "x=\\frac{4\\pm2\\sqrt{5}}{6}",
          "title": "乘 6 移到右邊",
          "desc": "右邊兩項都要除以 6。",
          "cue": "× 6 → ÷ 6",
          "start": 29.0,
          "reveal": 31.3,
          "prompt": "怎麼讓左邊只剩下 x？",
          "alt": "乘六移到右邊，變成除以六。四和二倍根號五，都要寫在分子上。",
          "img": "work/solutions/page49/07-05.png",
          "width": 124
        },
        {
          "eq": "x=\\frac{2(2\\pm\\sqrt{5})}{2\\times3}",
          "title": "找出公因數 2",
          "desc": "分子兩項都提出 2。",
          "start": 37.8,
          "reveal": 40.0,
          "prompt": "這個分數還能約分嗎？",
          "alt": "分子的兩項都有公因數二。把二提出來，分母的六也寫成二乘以三。",
          "img": "work/solutions/page49/07-06.png",
          "width": 138
        },
        {
          "eq": "x=\\frac{2\\pm\\sqrt{5}}{3}",
          "title": "約去公因數 2",
          "desc": "分母剩 3，括號內的兩項保留。",
          "start": 46.3,
          "reveal": 46.3,
          "prompt": "",
          "alt": "分子和分母的二約掉，分母剩三。分子是二加根號五，或是二減根號五。",
          "img": "work/solutions/page49/07-07.png",
          "width": 113
        }
      ],
      "duration": 54.8,
      "video": "work/videos/page49/07.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "(6x－4)²＝20"
    }
  ]
};
