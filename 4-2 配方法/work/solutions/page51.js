lessons[51] = {
  "title": "配方法解方程式",
  "tip": "先把常數移項，再對照完全平方公式找出 b²。等號兩邊都要補上這個數。",
  "sections": [
    {
      "no": "3",
      "title": "二次項係數為 1",
      "pp": "167",
      "groups": [
        {
          "label": "類題 3",
          "sub": "例題 4",
          "items": [
            0,
            1
          ],
          "head": "work/questions/page51/prompt-3-0.png",
          "hw": 238
        },
        {
          "label": "熟練 3",
          "sub": "隨堂練習",
          "items": [
            2,
            3
          ],
          "head": "work/questions/page51/prompt-3-1.png",
          "hw": 238
        }
      ]
    },
    {
      "no": "4",
      "title": "不易因式分解的方程式",
      "pp": "168",
      "groups": [
        {
          "label": "類題 4",
          "sub": "例題 5",
          "items": [
            4
          ]
        },
        {
          "label": "熟練 4",
          "sub": "隨堂練習",
          "items": [
            5
          ]
        }
      ]
    }
  ],
  "units": [
    {
      "name": "類題 3（1）",
      "q": "work/questions/page51/01.png",
      "w": 146,
      "orig": "work/questions/page51/01-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "x^2-4x-7=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page51/01-01.png",
          "width": 178
        },
        {
          "eq": "x^2-4x=7",
          "title": "減 7 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－7 → ＋7",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減七移到右邊，變成加七。右邊就等於七。",
          "img": "work/solutions/page51/01-02.png",
          "width": 131
        },
        {
          "eq": "(a-b)^2=a^2-2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留減號，選用差的平方公式。",
          "alt": "先看中間項。這裡是減號，所以用差的平方公式。展開時，兩個交叉項合起來，就是減兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page51/01-03.png",
          "width": 300,
          "start": 14.97,
          "reveal": 14.97
        },
        {
          "eq": "4\\div 2=2",
          "title": "拆出公式裡的 2",
          "desc": "把 4 寫成 2 乘以另一個數。",
          "alt": "先保留減號。把四除以二，得到二。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page51/01-04.png",
          "width": 300,
          "start": 25.02,
          "reveal": 26.94
        },
        {
          "eq": "x^2-2\\times x\\times 2+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，減二乘以 x，再乘以二。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page51/01-match2.png",
          "width": 300,
          "start": 33.74,
          "reveal": 33.74
        },
        {
          "eq": "a^2-2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留減號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page51/01-match3.png",
          "width": 300,
          "start": 41.04,
          "reveal": 41.04
        },
        {
          "eq": "a=x\\quad b=2",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 2。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是二。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page51/01-match4.png",
          "width": 300,
          "start": 51.36,
          "reveal": 53.12
        },
        {
          "eq": "\\Box=b^2=2^2=4",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把二平方，得到四。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page51/01-match5.png",
          "width": 300,
          "start": 58.61,
          "reveal": 60.41
        },
        {
          "eq": "x^2-4x+4=7+4",
          "title": "等號兩邊都補上 4",
          "desc": "左邊加 4，右邊也要加 4，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上四。看看兩邊紅色的數字，它們是一樣的。",
          "start": 67.01,
          "reveal": 73.47,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 69.74,
              "eq": "x^2-4x+4=7+?",
              "alt": "左邊多加了四。右邊要補多少呢？",
              "width": 219,
              "img": "work/solutions/page51/01-05-sub1.png"
            }
          ],
          "width": 223,
          "img": "work/solutions/page51/01-05.png"
        },
        {
          "eq": "(x-2)^2=11",
          "title": "配成完全平方式",
          "desc": "右邊算出 7 ＋ 4 ＝ 11。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，七加四，得到十一。",
          "start": 80.4,
          "reveal": 87.67,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 82.83,
              "eq": "(x-2)^2=7+4",
              "alt": "對照剛才的公式，左邊就是 x 減二，整個括號的平方。",
              "width": 180,
              "img": "work/solutions/page51/01-06-sub1.png"
            }
          ],
          "width": 148,
          "img": "work/solutions/page51/01-06.png"
        },
        {
          "eq": "x-2=\\pm\\sqrt{11}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 90.98,
          "reveal": 93.56,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是十一，取平方根時，記得寫正負號。",
          "img": "work/solutions/page51/01-07.png",
          "width": 187
        },
        {
          "eq": "x=2\\pm\\sqrt{11}",
          "title": "減 2 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－2 → ＋2",
          "start": 100.55,
          "reveal": 102.88,
          "prompt": "最後，如何留下 x？",
          "alt": "減二移到右邊，變成加二。得到 x 等於二，正負根號十一。",
          "img": "work/solutions/page51/01-08.png",
          "width": 157
        }
      ],
      "duration": 109.29,
      "video": "work/videos/page51/01.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－4x－7＝0",
      "compare": [
        2,
        -4,
        1
      ]
    },
    {
      "name": "類題 3（2）",
      "q": "work/questions/page51/02.png",
      "w": 156,
      "orig": "work/questions/page51/02-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "x^2+10x-1=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page51/02-01.png",
          "width": 193
        },
        {
          "eq": "x^2+10x=1",
          "title": "減 1 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－1 → ＋1",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減一移到右邊，變成加一。右邊就等於一。",
          "img": "work/solutions/page51/02-02.png",
          "width": 145
        },
        {
          "eq": "(a+b)^2=a^2+2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留加號，選用和的平方公式。",
          "alt": "先看中間項。這裡是加號，所以用和的平方公式。展開時，兩個交叉項合起來，就是加兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page51/02-03.png",
          "width": 300,
          "start": 14.8,
          "reveal": 14.8
        },
        {
          "eq": "10\\div 2=5",
          "title": "拆出公式裡的 2",
          "desc": "把 10 寫成 2 乘以另一個數。",
          "alt": "先保留加號。把十除以二，得到五。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page51/02-04.png",
          "width": 300,
          "start": 24.79,
          "reveal": 26.7
        },
        {
          "eq": "x^2+2\\times x\\times 5+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，加二乘以 x，再乘以五。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page51/02-match2.png",
          "width": 300,
          "start": 33.44,
          "reveal": 33.44
        },
        {
          "eq": "a^2+2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留加號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page51/02-match3.png",
          "width": 300,
          "start": 40.6,
          "reveal": 40.6
        },
        {
          "eq": "a=x\\quad b=5",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 5。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是五。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page51/02-match4.png",
          "width": 300,
          "start": 50.87,
          "reveal": 52.63
        },
        {
          "eq": "\\Box=b^2=5^2=25",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把五平方，得到二十五。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page51/02-match5.png",
          "width": 300,
          "start": 58.0,
          "reveal": 59.8
        },
        {
          "eq": "x^2+10x+25=1+25",
          "title": "等號兩邊都補上 25",
          "desc": "左邊加 25，右邊也要加 25，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上二十五。看看兩邊紅色的數字，它們是一樣的。",
          "start": 66.67,
          "reveal": 73.34,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 69.41,
              "eq": "x^2+10x+25=1+?",
              "alt": "左邊多加了二十五。右邊要補多少呢？",
              "width": 244,
              "img": "work/solutions/page51/02-05-sub1.png"
            }
          ],
          "width": 261,
          "img": "work/solutions/page51/02-05.png"
        },
        {
          "eq": "(x+5)^2=26",
          "title": "配成完全平方式",
          "desc": "右邊算出 1 ＋ 25 ＝ 26。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，一加二十五，得到二十六。",
          "start": 80.5,
          "reveal": 87.75,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 82.93,
              "eq": "(x+5)^2=1+25",
              "alt": "對照剛才的公式，左邊就是 x 加五，整個括號的平方。",
              "width": 195,
              "img": "work/solutions/page51/02-06-sub1.png"
            }
          ],
          "width": 150,
          "img": "work/solutions/page51/02-06.png"
        },
        {
          "eq": "x+5=\\pm\\sqrt{26}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 91.44,
          "reveal": 94.02,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是二十六，取平方根時，記得寫正負號。",
          "img": "work/solutions/page51/02-07.png",
          "width": 187
        },
        {
          "eq": "x=-5\\pm\\sqrt{26}",
          "title": "加 5 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋5 → －5",
          "start": 101.25,
          "reveal": 103.58,
          "prompt": "最後，如何留下 x？",
          "alt": "加五移到右邊，變成減五。得到 x 等於負五，正負根號二十六。",
          "img": "work/solutions/page51/02-08.png",
          "width": 187
        }
      ],
      "duration": 110.27,
      "video": "work/videos/page51/02.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²＋10x－1＝0",
      "compare": [
        2,
        10,
        1
      ]
    },
    {
      "name": "熟練 3（1）",
      "q": "work/questions/page51/03.png",
      "w": 146,
      "orig": "work/questions/page51/03-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "x^2+8x+9=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page51/03-01.png",
          "width": 178
        },
        {
          "eq": "x^2+8x=-9",
          "title": "加 9 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋9 → －9",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加九移到右邊，變成減九。右邊就等於負九。",
          "img": "work/solutions/page51/03-02.png",
          "width": 162
        },
        {
          "eq": "(a+b)^2=a^2+2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留加號，選用和的平方公式。",
          "alt": "先看中間項。這裡是加號，所以用和的平方公式。展開時，兩個交叉項合起來，就是加兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page51/03-03.png",
          "width": 300,
          "start": 15.01,
          "reveal": 15.01
        },
        {
          "eq": "8\\div 2=4",
          "title": "拆出公式裡的 2",
          "desc": "把 8 寫成 2 乘以另一個數。",
          "alt": "先保留加號。把八除以二，得到四。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page51/03-04.png",
          "width": 300,
          "start": 25.0,
          "reveal": 26.92
        },
        {
          "eq": "x^2+2\\times x\\times 4+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，加二乘以 x，再乘以四。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page51/03-match2.png",
          "width": 300,
          "start": 33.73,
          "reveal": 33.73
        },
        {
          "eq": "a^2+2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留加號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page51/03-match3.png",
          "width": 300,
          "start": 40.96,
          "reveal": 40.96
        },
        {
          "eq": "a=x\\quad b=4",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 4。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是四。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page51/03-match4.png",
          "width": 300,
          "start": 51.23,
          "reveal": 52.99
        },
        {
          "eq": "\\Box=b^2=4^2=16",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把四平方，得到十六。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page51/03-match5.png",
          "width": 300,
          "start": 58.5,
          "reveal": 60.3
        },
        {
          "eq": "x^2+8x+16=-9+16",
          "title": "等號兩邊都補上 16",
          "desc": "左邊加 16，右邊也要加 16，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上十六。看看兩邊紅色的數字，它們是一樣的。",
          "start": 67.12,
          "reveal": 73.72,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 69.86,
              "eq": "x^2+8x+16=-9+?",
              "alt": "左邊多加了十六。右邊要補多少呢？",
              "width": 252,
              "img": "work/solutions/page51/03-05-sub1.png"
            }
          ],
          "width": 267,
          "img": "work/solutions/page51/03-05.png"
        },
        {
          "eq": "(x+4)^2=7",
          "title": "配成完全平方式",
          "desc": "右邊算出 -9 ＋ 16 ＝ 7。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，負九加十六，得到七。",
          "start": 80.83,
          "reveal": 88.07,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 83.27,
              "eq": "(x+4)^2=-9+16",
              "alt": "對照剛才的公式，左邊就是 x 加四，整個括號的平方。",
              "width": 226,
              "img": "work/solutions/page51/03-06-sub1.png"
            }
          ],
          "width": 134,
          "img": "work/solutions/page51/03-06.png"
        },
        {
          "eq": "x+4=\\pm\\sqrt{7}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 91.5,
          "reveal": 94.07,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是七，取平方根時，記得寫正負號。",
          "img": "work/solutions/page51/03-07.png",
          "width": 172
        },
        {
          "eq": "x=-4\\pm\\sqrt{7}",
          "title": "加 4 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋4 → －4",
          "start": 100.95,
          "reveal": 103.28,
          "prompt": "最後，如何留下 x？",
          "alt": "加四移到右邊，變成減四。得到 x 等於負四，正負根號七。",
          "img": "work/solutions/page51/03-08.png",
          "width": 172
        }
      ],
      "duration": 109.84,
      "video": "work/videos/page51/03.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²＋8x＋9＝0",
      "compare": [
        2,
        8,
        1
      ]
    },
    {
      "name": "熟練 3（2）",
      "q": "work/questions/page51/04.png",
      "w": 146,
      "orig": "work/questions/page51/04-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "x^2-6x-6=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page51/04-01.png",
          "width": 178
        },
        {
          "eq": "x^2-6x=6",
          "title": "減 6 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－6 → ＋6",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減六移到右邊，變成加六。右邊就等於六。",
          "img": "work/solutions/page51/04-02.png",
          "width": 132
        },
        {
          "eq": "(a-b)^2=a^2-2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留減號，選用差的平方公式。",
          "alt": "先看中間項。這裡是減號，所以用差的平方公式。展開時，兩個交叉項合起來，就是減兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page51/04-03.png",
          "width": 300,
          "start": 14.93,
          "reveal": 14.93
        },
        {
          "eq": "6\\div 2=3",
          "title": "拆出公式裡的 2",
          "desc": "把 6 寫成 2 乘以另一個數。",
          "alt": "先保留減號。把六除以二，得到三。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page51/04-04.png",
          "width": 300,
          "start": 24.98,
          "reveal": 26.9
        },
        {
          "eq": "x^2-2\\times x\\times 3+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，減二乘以 x，再乘以三。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page51/04-match2.png",
          "width": 300,
          "start": 33.72,
          "reveal": 33.72
        },
        {
          "eq": "a^2-2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留減號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page51/04-match3.png",
          "width": 300,
          "start": 40.99,
          "reveal": 40.99
        },
        {
          "eq": "a=x\\quad b=3",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 3。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是三。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page51/04-match4.png",
          "width": 300,
          "start": 51.32,
          "reveal": 53.07
        },
        {
          "eq": "\\Box=b^2=3^2=9",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把三平方，得到九。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page51/04-match5.png",
          "width": 300,
          "start": 58.59,
          "reveal": 60.39
        },
        {
          "eq": "x^2-6x+9=6+9",
          "title": "等號兩邊都補上 9",
          "desc": "左邊加 9，右邊也要加 9，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上九。看看兩邊紅色的數字，它們是一樣的。",
          "start": 67.02,
          "reveal": 73.43,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 69.75,
              "eq": "x^2-6x+9=6+?",
              "alt": "左邊多加了九。右邊要補多少呢？",
              "width": 219,
              "img": "work/solutions/page51/04-05-sub1.png"
            }
          ],
          "width": 221,
          "img": "work/solutions/page51/04-05.png"
        },
        {
          "eq": "(x-3)^2=15",
          "title": "配成完全平方式",
          "desc": "右邊算出 6 ＋ 9 ＝ 15。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，六加九，得到十五。",
          "start": 80.3,
          "reveal": 87.58,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 82.74,
              "eq": "(x-3)^2=6+9",
              "alt": "對照剛才的公式，左邊就是 x 減三，整個括號的平方。",
              "width": 180,
              "img": "work/solutions/page51/04-06-sub1.png"
            }
          ],
          "width": 149,
          "img": "work/solutions/page51/04-06.png"
        },
        {
          "eq": "x-3=\\pm\\sqrt{15}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 90.91,
          "reveal": 93.48,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是十五，取平方根時，記得寫正負號。",
          "img": "work/solutions/page51/04-07.png",
          "width": 187
        },
        {
          "eq": "x=3\\pm\\sqrt{15}",
          "title": "減 3 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－3 → ＋3",
          "start": 100.47,
          "reveal": 102.8,
          "prompt": "最後，如何留下 x？",
          "alt": "減三移到右邊，變成加三。得到 x 等於三，正負根號十五。",
          "img": "work/solutions/page51/04-08.png",
          "width": 157
        }
      ],
      "duration": 109.29,
      "video": "work/videos/page51/04.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－6x－6＝0",
      "compare": [
        2,
        -6,
        1
      ]
    },
    {
      "name": "類題 4",
      "q": "work/questions/page51/05.png",
      "w": 331,
      "orig": "work/questions/page51/05.png",
      "ow": 331,
      "steps": [
        {
          "eq": "x^2-12x-589=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page51/05-01.png",
          "width": 224
        },
        {
          "eq": "x^2-12x=589",
          "title": "減 589 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－589 → ＋589",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減五百八十九移到右邊，變成加五百八十九。右邊就等於五百八十九。",
          "img": "work/solutions/page51/05-02.png",
          "width": 178
        },
        {
          "eq": "(a-b)^2=a^2-2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留減號，選用差的平方公式。",
          "alt": "先看中間項。這裡是減號，所以用差的平方公式。展開時，兩個交叉項合起來，就是減兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page51/05-03.png",
          "width": 300,
          "start": 16.76,
          "reveal": 16.76
        },
        {
          "eq": "12\\div 2=6",
          "title": "拆出公式裡的 2",
          "desc": "把 12 寫成 2 乘以另一個數。",
          "alt": "先保留減號。把十二除以二，得到六。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page51/05-04.png",
          "width": 300,
          "start": 26.81,
          "reveal": 28.73
        },
        {
          "eq": "x^2-2\\times x\\times 6+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，減二乘以 x，再乘以六。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page51/05-match2.png",
          "width": 300,
          "start": 35.72,
          "reveal": 35.72
        },
        {
          "eq": "a^2-2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留減號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page51/05-match3.png",
          "width": 300,
          "start": 43.02,
          "reveal": 43.02
        },
        {
          "eq": "a=x\\quad b=6",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 6。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是六。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page51/05-match4.png",
          "width": 300,
          "start": 53.34,
          "reveal": 55.1
        },
        {
          "eq": "\\Box=b^2=6^2=36",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把六平方，得到三十六。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page51/05-match5.png",
          "width": 300,
          "start": 60.58,
          "reveal": 62.38
        },
        {
          "eq": "x^2-12x+36=589+36",
          "title": "等號兩邊都補上 36",
          "desc": "左邊加 36，右邊也要加 36，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上三十六。看看兩邊紅色的數字，它們是一樣的。",
          "start": 69.38,
          "reveal": 76.16,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 72.11,
              "eq": "x^2-12x+36=589+?",
              "alt": "左邊多加了三十六。右邊要補多少呢？",
              "width": 280,
              "img": "work/solutions/page51/05-05-sub1.png"
            }
          ],
          "width": 298,
          "img": "work/solutions/page51/05-05.png"
        },
        {
          "eq": "(x-6)^2=625",
          "title": "配成完全平方式",
          "desc": "右邊算出 589 ＋ 36 ＝ 625。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，五百八十九加三十六，得到六百二十五。",
          "start": 83.46,
          "reveal": 90.72,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 85.9,
              "eq": "(x-6)^2=589+36",
              "alt": "對照剛才的公式，左邊就是 x 減六，整個括號的平方。",
              "width": 227,
              "img": "work/solutions/page51/05-06-sub1.png"
            }
          ],
          "width": 165,
          "img": "work/solutions/page51/05-06.png"
        },
        {
          "eq": "x-6=\\pm\\sqrt{625}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 95.28,
          "reveal": 97.86,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是六百二十五，取平方根時，記得寫正負號。",
          "img": "work/solutions/page51/05-07.png",
          "width": 203
        },
        {
          "eq": "x-6=\\pm25",
          "title": "化簡平方根",
          "desc": "找出平方後等於右式的數。",
          "start": 105.39,
          "reveal": 105.39,
          "prompt": "",
          "alt": "二十五的平方是六百二十五。化簡後就是正負二十五。",
          "img": "work/solutions/page51/05-08.png",
          "width": 149
        },
        {
          "eq": "x=6\\pm25",
          "title": "減 6 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－6 → ＋6",
          "start": 110.72,
          "reveal": 113.05,
          "prompt": "最後，如何留下 x？",
          "alt": "減六移到右邊，變成加六。得到 x 等於六，正負二十五。",
          "img": "work/solutions/page51/05-09.png",
          "width": 119
        },
        {
          "eq": "x=31\\quad,\\quad x=-19",
          "title": "分別算加和減",
          "desc": "兩種情況各得到一個解。",
          "start": 118.75,
          "reveal": 118.75,
          "prompt": "",
          "alt": "六加二十五，是三十一。六減二十五，是負十九。",
          "img": "work/solutions/page51/05-10.png",
          "width": 235
        }
      ],
      "duration": 124.5,
      "video": "work/videos/page51/05.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－12x－589＝0",
      "compare": [
        2,
        -12,
        1
      ]
    },
    {
      "name": "熟練 4",
      "q": "work/questions/page51/06.png",
      "w": 320,
      "orig": "work/questions/page51/06.png",
      "ow": 320,
      "steps": [
        {
          "eq": "x^2+2x-323=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page51/06-01.png",
          "width": 208
        },
        {
          "eq": "x^2+2x=323",
          "title": "減 323 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－323 → ＋323",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減三百二十三移到右邊，變成加三百二十三。右邊就等於三百二十三。",
          "img": "work/solutions/page51/06-02.png",
          "width": 162
        },
        {
          "eq": "(a+b)^2=a^2+2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留加號，選用和的平方公式。",
          "alt": "先看中間項。這裡是加號，所以用和的平方公式。展開時，兩個交叉項合起來，就是加兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page51/06-03.png",
          "width": 300,
          "start": 16.95,
          "reveal": 16.95
        },
        {
          "eq": "2\\div 2=1",
          "title": "拆出公式裡的 2",
          "desc": "把 2 寫成 2 乘以另一個數。",
          "alt": "先保留加號。把二除以二，得到一。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page51/06-04.png",
          "width": 300,
          "start": 26.94,
          "reveal": 28.86
        },
        {
          "eq": "x^2+2\\times x\\times 1+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，加二乘以 x，再乘以一。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page51/06-match2.png",
          "width": 300,
          "start": 35.6,
          "reveal": 35.6
        },
        {
          "eq": "a^2+2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留加號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page51/06-match3.png",
          "width": 300,
          "start": 42.82,
          "reveal": 42.82
        },
        {
          "eq": "a=x\\quad b=1",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 1。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是一。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page51/06-match4.png",
          "width": 300,
          "start": 53.09,
          "reveal": 54.85
        },
        {
          "eq": "\\Box=b^2=1^2=1",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把一平方，得到一。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page51/06-match5.png",
          "width": 300,
          "start": 60.3,
          "reveal": 62.1
        },
        {
          "eq": "x^2+2x+1=323+1",
          "title": "等號兩邊都補上 1",
          "desc": "左邊加 1，右邊也要加 1，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上一。看看兩邊紅色的數字，它們是一樣的。",
          "start": 68.64,
          "reveal": 75.02,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 71.38,
              "eq": "x^2+2x+1=323+?",
              "alt": "左邊多加了一。右邊要補多少呢？",
              "width": 244,
              "img": "work/solutions/page51/06-05-sub1.png"
            }
          ],
          "width": 242,
          "img": "work/solutions/page51/06-05.png"
        },
        {
          "eq": "(x+1)^2=324",
          "title": "配成完全平方式",
          "desc": "右邊算出 323 ＋ 1 ＝ 324。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，三百二十三加一，得到三百二十四。",
          "start": 81.89,
          "reveal": 89.13,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 84.32,
              "eq": "(x+1)^2=323+1",
              "alt": "對照剛才的公式，左邊就是 x 加一，整個括號的平方。",
              "width": 209,
              "img": "work/solutions/page51/06-06-sub1.png"
            }
          ],
          "width": 166,
          "img": "work/solutions/page51/06-06.png"
        },
        {
          "eq": "x+1=\\pm\\sqrt{324}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 93.55,
          "reveal": 96.12,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是三百二十四，取平方根時，記得寫正負號。",
          "img": "work/solutions/page51/06-07.png",
          "width": 203
        },
        {
          "eq": "x+1=\\pm18",
          "title": "化簡平方根",
          "desc": "找出平方後等於右式的數。",
          "start": 103.66,
          "reveal": 103.66,
          "prompt": "",
          "alt": "十八的平方是三百二十四。化簡後就是正負十八。",
          "img": "work/solutions/page51/06-08.png",
          "width": 149
        },
        {
          "eq": "x=-1\\pm18",
          "title": "加 1 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋1 → －1",
          "start": 108.85,
          "reveal": 111.18,
          "prompt": "最後，如何留下 x？",
          "alt": "加一移到右邊，變成減一。得到 x 等於負一，正負十八。",
          "img": "work/solutions/page51/06-09.png",
          "width": 149
        },
        {
          "eq": "x=17\\quad,\\quad x=-19",
          "title": "分別算加和減",
          "desc": "兩種情況各得到一個解。",
          "start": 116.8,
          "reveal": 116.8,
          "prompt": "",
          "alt": "負一加十八，是十七。負一減十八，是負十九。",
          "img": "work/solutions/page51/06-10.png",
          "width": 235
        }
      ],
      "duration": 122.42,
      "video": "work/videos/page51/06.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²＋2x－323＝0",
      "compare": [
        2,
        2,
        1
      ]
    }
  ]
};
