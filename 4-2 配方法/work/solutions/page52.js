lessons[52] = {
  "title": "配方法的應用",
  "tip": "二次項係數不是 1 時，先提出係數，再移到右邊作除數。",
  "sections": [
    {
      "no": "5",
      "title": "配方法的應用",
      "pp": "169",
      "groups": [
        {
          "label": "類題 5",
          "sub": "例題 6",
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
      "no": "6",
      "title": "二次項係數不為 1",
      "pp": "170",
      "groups": [
        {
          "label": "類題 6",
          "sub": "例題 7",
          "items": [
            2,
            3
          ],
          "head": "work/questions/page52/prompt-6-0.png",
          "hw": 238
        },
        {
          "label": "熟練 6",
          "sub": "隨堂練習",
          "items": [
            4,
            5
          ],
          "head": "work/questions/page52/prompt-6-1.png",
          "hw": 238
        }
      ]
    }
  ],
  "units": [
    {
      "name": "類題 5",
      "q": "work/questions/page52/01.png",
      "w": 323,
      "orig": "work/questions/page52/01.png",
      "ow": 323,
      "steps": [
        {
          "eq": "x^2-16x+p=0",
          "title": "找出要比較的式子",
          "desc": "題目給了配方後的結果。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "題目要找的是 p。先把原式改寫成題目給的完全平方形式。",
          "img": "work/solutions/page52/01-01.png",
          "width": 193
        },
        {
          "eq": "x^2-16x=-p",
          "title": "把加 p 移到右邊",
          "desc": "加變減，右邊是負 p。",
          "cue": "＋p → －p",
          "start": 5.7,
          "reveal": 7.3,
          "prompt": "先移哪一項？",
          "alt": "加 p 移到右邊，變成負 p。",
          "img": "work/solutions/page52/01-02.png",
          "width": 177
        },
        {
          "eq": "-16\\div 2=-8",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "負十六除以二，得到負八。這就是平方括號裡的常數。",
          "start": 10.0,
          "reveal": 12.9,
          "width": 165,
          "img": "work/solutions/page52/01-03.png"
        },
        {
          "eq": "\\left(-8\\right)^2=64",
          "title": "將剛才的數平方",
          "desc": "負號也要放進括號裡平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的負八平方。負數乘以負數是正數，所以得到六十四。",
          "start": 18.2,
          "reveal": 20.3,
          "width": 128,
          "img": "work/solutions/page52/01-04.png"
        },
        {
          "eq": "x^2-16x+64=-p+64",
          "title": "等號兩邊都補上 64",
          "desc": "左邊加 64，右邊也要加 64，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了六十四。為了讓等式成立，右邊也要加上六十四。注意看，兩個紅色的數是一樣的。",
          "start": 26.7,
          "reveal": 33.0,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 29.5,
              "eq": "x^2-16x+64=-p+?",
              "alt": "右邊該加多少？",
              "width": 270,
              "img": "work/solutions/page52/01-05-sub1.png"
            }
          ],
          "width": 288,
          "img": "work/solutions/page52/01-05.png"
        },
        {
          "eq": "(x-8)^2=64-p",
          "title": "配成完全平方式",
          "desc": "右邊的負 p 加 64，寫成 64 減 p。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "把左邊寫成，x 減八，整個括號的平方。再看右邊，負 p 加六十四，整理成六十四減 p。",
          "start": 38.6,
          "reveal": 44.9,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 41.0,
              "eq": "(x-8)^2=-p+64",
              "alt": "把左邊寫成，x 減八，整個括號的平方",
              "width": 226,
              "img": "work/solutions/page52/01-06-sub1.png"
            }
          ],
          "width": 196,
          "img": "work/solutions/page52/01-06.png"
        },
        {
          "eq": "64-p=30",
          "title": "比較等式右邊",
          "desc": "左邊相同，右邊的值也相同。",
          "start": 49.3,
          "reveal": 52.0,
          "prompt": "與題目對照，哪裡相同？",
          "alt": "題目說，這個平方等於三十。所以六十四減 p，等於三十。",
          "img": "work/solutions/page52/01-07.png",
          "width": 135
        },
        {
          "eq": "64=30+p",
          "title": "負 p 移到右邊",
          "desc": "負 p 移項變正 p。",
          "cue": "－p → ＋p",
          "start": 58.0,
          "reveal": 60.6,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "把負 p 移過去，變成加 p。",
          "img": "work/solutions/page52/01-08.png",
          "width": 135
        },
        {
          "eq": "p=64-30=34",
          "title": "把 30 移到左邊",
          "desc": "64 減 30 就是 p。",
          "cue": "－30 ← ＋30",
          "start": 63.4,
          "reveal": 66.0,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "再把三十移到左邊變成減三十。六十四減三十，得到 p 等於三十四。",
          "img": "work/solutions/page52/01-09.png",
          "width": 199
        }
      ],
      "duration": 74.1,
      "video": "work/videos/page52/01.mp4",
      "instruction": "配方後為 (x－8)²＝30，求 p。",
      "problem": "x²－16x＋p＝0"
    },
    {
      "name": "熟練 5",
      "q": "work/questions/page52/02.png",
      "w": 325,
      "orig": "work/questions/page52/02.png",
      "ow": 325,
      "steps": [
        {
          "eq": "x^2+10x-2=0",
          "title": "對照配方形式",
          "desc": "求括號裡的 p 和右邊的 k。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題要找 p 和 k，先配成完全平方，再對照兩個位置。",
          "img": "work/solutions/page52/02-01.png",
          "width": 193
        },
        {
          "eq": "x^2+10x=2",
          "title": "減 2 移到右邊",
          "desc": "減變加，右邊得到 2。",
          "cue": "－2 → ＋2",
          "start": 4.8,
          "reveal": 7.4,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "減二移到右邊變加二。",
          "img": "work/solutions/page52/02-02.png",
          "width": 147
        },
        {
          "eq": "10\\div 2=5",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "十除以二，得到五。這就是平方括號裡的常數。",
          "start": 9.7,
          "reveal": 12.5,
          "width": 112,
          "img": "work/solutions/page52/02-03.png"
        },
        {
          "eq": "5^2=25",
          "title": "將剛才的數平方",
          "desc": "5 乘以 5，得到 25。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的五平方。五乘以五，就是二十五。",
          "start": 17.4,
          "reveal": 19.4,
          "width": 86,
          "img": "work/solutions/page52/02-04.png"
        },
        {
          "eq": "x^2+10x+25=2+25",
          "title": "等號兩邊都補上 25",
          "desc": "左邊加 25，右邊也要加 25，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了二十五。為了讓等式成立，右邊也要加上二十五。注意看，兩個紅色的數是一樣的。",
          "start": 24.3,
          "reveal": 30.5,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 27.0,
              "eq": "x^2+10x+25=2+?",
              "alt": "右邊該加多少？",
              "width": 249,
              "img": "work/solutions/page52/02-05-sub1.png"
            }
          ],
          "width": 266,
          "img": "work/solutions/page52/02-05.png"
        },
        {
          "eq": "(x+5)^2=27",
          "title": "配成完全平方式",
          "desc": "右邊算出 2 ＋ 25 ＝ 27。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "把左邊寫成，x 加五，整個括號的平方。再看右邊，二加二十五，得到二十七。",
          "start": 35.9,
          "reveal": 42.2,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 38.4,
              "eq": "(x+5)^2=2+25",
              "alt": "把左邊寫成，x 加五，整個括號的平方",
              "width": 195,
              "img": "work/solutions/page52/02-06-sub1.png"
            }
          ],
          "width": 150,
          "img": "work/solutions/page52/02-06.png"
        },
        {
          "eq": "p=5,\\quad k=27",
          "title": "對照 p 和 k",
          "desc": "括號裡是加 5，右邊是 27。",
          "start": 45.9,
          "reveal": 45.9,
          "prompt": "",
          "alt": "對照 x 加 p 的平方等於 k。括號裡的 p 是五，右邊的 k 是二十七。",
          "img": "work/solutions/page52/02-07.png",
          "width": 171
        }
      ],
      "duration": 53.6,
      "video": "work/videos/page52/02.mp4",
      "instruction": "配方後為 (x＋p)²＝k，求 p 和 k。",
      "problem": "x²＋10x－2＝0"
    },
    {
      "name": "類題 6（1）",
      "q": "work/questions/page52/03.png",
      "w": 156,
      "orig": "work/questions/page52/03-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "2x^2+7x+4=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是二。我們要先把它整理成一。",
          "img": "work/solutions/page52/03-01.png",
          "width": 191
        },
        {
          "eq": "2x^2+7x=-4",
          "title": "加 4 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋4 → －4",
          "start": 7.1,
          "reveal": 9.4,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加四移到右邊，變成減四。右邊就等於負四。",
          "img": "work/solutions/page52/03-02.png",
          "width": 175
        },
        {
          "eq": "2\\left(x^2+\\frac{7}{2}x\\right)=-4",
          "title": "提出 2",
          "desc": "括號展開要能還原左式。",
          "start": 14.2,
          "reveal": 17.4,
          "prompt": "怎麼讓括號內的二次項係數變成一？",
          "alt": "左邊提出二，原本一次項的係數是七，在括號裡變成二分之七。",
          "img": "work/solutions/page52/03-03.png",
          "width": 204
        },
        {
          "eq": "x^2+\\frac{7}{2}x=-2",
          "title": "把乘數移到右邊",
          "desc": "整個括號的乘數移項變除數。",
          "cue": "× 2 → ÷ 2",
          "start": 22.9,
          "reveal": 25.5,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "乘二移到右邊，改成除以二。負四除以二，得到負二。",
          "img": "work/solutions/page52/03-04.png",
          "width": 161
        },
        {
          "eq": "\\frac{7}{2}\\div 2=\\frac{7}{4}",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "二分之七除以二，得到四分之七。這就是平方括號裡的常數。",
          "start": 31.1,
          "reveal": 34.0,
          "width": 97,
          "img": "work/solutions/page52/03-05.png"
        },
        {
          "eq": "\\left(\\frac{7}{4}\\right)^2=\\frac{49}{16}",
          "title": "將剛才的數平方",
          "desc": "分子、分母分別平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的四分之七平方。分子和分母分別平方，得到十六分之四十九。",
          "start": 39.9,
          "reveal": 41.9,
          "width": 104,
          "img": "work/solutions/page52/03-06.png"
        },
        {
          "eq": "x^2+\\frac{7}{2}x+\\frac{49}{16}=-2+\\frac{49}{16}",
          "title": "等號兩邊都補上 49/16",
          "desc": "左邊加 49/16，右邊也要加 49/16，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了十六分之四十九。為了讓等式成立，右邊也要加上十六分之四十九。注意看，兩個紅色的數是一樣的。",
          "start": 49.0,
          "reveal": 55.8,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 51.7,
              "eq": "x^2+\\frac{7}{2}x+\\frac{49}{16}=-2+?",
              "alt": "右邊該加多少？",
              "width": 246,
              "img": "work/solutions/page52/03-07-sub1.png"
            }
          ],
          "width": 257,
          "img": "work/solutions/page52/03-07.png"
        },
        {
          "eq": "(x+\\frac{7}{4})^2=\\frac{17}{16}",
          "title": "配成完全平方式",
          "desc": "右邊先通分成分母 16，再相加。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "把左邊寫成，x 加四分之七，整個括號的平方。再看右邊，右邊先通分，分母用十六。負二加十六分之四十九，得到十六分之十七。",
          "start": 62.0,
          "reveal": 68.8,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 64.5,
              "eq": "(x+\\frac{7}{4})^2=-2+\\frac{49}{16}",
              "alt": "把左邊寫成，x 加四分之七，整個括號的平方",
              "width": 223,
              "img": "work/solutions/page52/03-08-sub1.png"
            }
          ],
          "width": 148,
          "img": "work/solutions/page52/03-08.png"
        },
        {
          "eq": "x+\\frac{7}{4}=\\pm\\sqrt{\\frac{17}{16}}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 76.7,
          "reveal": 79.3,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是十六分之十七，取平方根時，記得寫正負號。",
          "img": "work/solutions/page52/03-09.png",
          "width": 181
        },
        {
          "eq": "x+\\frac{7}{4}=\\pm\\frac{\\sqrt{17}}{4}",
          "title": "化簡平方根",
          "desc": "分子、分母分別開根號。",
          "start": 87.0,
          "reveal": 87.0,
          "prompt": "",
          "alt": "分母是十六，開根號得到四。分子保留在根號裡。化簡後就是正負四分之根號十七。",
          "img": "work/solutions/page52/03-10.png",
          "width": 166
        },
        {
          "eq": "x=-\\frac{7}{4}\\pm\\frac{\\sqrt{17}}{4}",
          "title": "加 7/4 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋7/4 → －7/4",
          "start": 95.5,
          "reveal": 97.8,
          "prompt": "最後，如何留下 x？",
          "alt": "加四分之七移到右邊，變成減四分之七。得到 x 等於負四分之七，正負四分之根號十七。",
          "img": "work/solutions/page52/03-11.png",
          "width": 166
        },
        {
          "eq": "x=\\frac{-7\\pm\\sqrt{17}}{4}",
          "title": "整理成同分母",
          "desc": "分母相同，分子合在一起寫。",
          "start": 105.8,
          "reveal": 105.8,
          "prompt": "",
          "alt": "現在分母都是四，把分子合在一起，記得保留正負號。",
          "img": "work/solutions/page52/03-12.png",
          "width": 138
        }
      ],
      "duration": 112.2,
      "video": "work/videos/page52/03.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "2x²＋7x＋4＝0"
    },
    {
      "name": "類題 6（2）",
      "q": "work/questions/page52/04.png",
      "w": 166,
      "orig": "work/questions/page52/04-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "5x^2+10x-2=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是五。我們要先把它整理成一。",
          "img": "work/solutions/page52/04-01.png",
          "width": 206
        },
        {
          "eq": "5x^2+10x=2",
          "title": "減 2 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－2 → ＋2",
          "start": 7.0,
          "reveal": 9.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減二移到右邊，變成加二。右邊就等於二。",
          "img": "work/solutions/page52/04-02.png",
          "width": 161
        },
        {
          "eq": "5\\left(x^2+2x\\right)=2",
          "title": "提出 5",
          "desc": "括號展開要能還原左式。",
          "start": 13.9,
          "reveal": 17.1,
          "prompt": "怎麼讓括號內的二次項係數變成一？",
          "alt": "左邊提出五，原本一次項的係數是十，在括號裡變成二。",
          "img": "work/solutions/page52/04-03.png",
          "width": 166
        },
        {
          "eq": "x^2+2x=\\frac{2}{5}",
          "title": "把乘數移到右邊",
          "desc": "整個括號的乘數移項變除數。",
          "cue": "× 5 → ÷ 5",
          "start": 22.1,
          "reveal": 24.7,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "乘五移到右邊，改成除以五。二除以五，得到五分之二。",
          "img": "work/solutions/page52/04-04.png",
          "width": 129
        },
        {
          "eq": "2\\div 2=1",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "二除以二，得到一。這就是平方括號裡的常數。",
          "start": 30.3,
          "reveal": 33.2,
          "width": 98,
          "img": "work/solutions/page52/04-05.png"
        },
        {
          "eq": "1^2=1",
          "title": "將剛才的數平方",
          "desc": "1 乘以 1，得到 1。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的一平方。一乘以一，就是一。",
          "start": 38.0,
          "reveal": 40.1,
          "width": 67,
          "img": "work/solutions/page52/04-06.png"
        },
        {
          "eq": "x^2+2x+1=\\frac{2}{5}+1",
          "title": "等號兩邊都補上 1",
          "desc": "左邊加 1，右邊也要加 1，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了一。為了讓等式成立，右邊也要加上一。注意看，兩個紅色的數是一樣的。",
          "start": 44.6,
          "reveal": 50.5,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 47.3,
              "eq": "x^2+2x+1=\\frac{2}{5}+?",
              "alt": "右邊該加多少？",
              "width": 212,
              "img": "work/solutions/page52/04-07-sub1.png"
            }
          ],
          "width": 210,
          "img": "work/solutions/page52/04-07.png"
        },
        {
          "eq": "(x+1)^2=\\frac{7}{5}",
          "title": "配成完全平方式",
          "desc": "右邊先通分成分母 5，再相加。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "把左邊寫成，x 加一，整個括號的平方。再看右邊，右邊先通分，分母用五。五分之二加一，得到五分之七。",
          "start": 55.7,
          "reveal": 61.9,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 58.1,
              "eq": "(x+1)^2=\\frac{2}{5}+1",
              "alt": "把左邊寫成，x 加一，整個括號的平方",
              "width": 177,
              "img": "work/solutions/page52/04-08-sub1.png"
            }
          ],
          "width": 132,
          "img": "work/solutions/page52/04-08.png"
        },
        {
          "eq": "x+1=\\pm\\sqrt{\\frac{7}{5}}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 68.6,
          "reveal": 71.2,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是五分之七，取平方根時，記得寫正負號。",
          "img": "work/solutions/page52/04-09.png",
          "width": 170
        },
        {
          "eq": "x+1=\\pm\\sqrt{\\frac{35}{25}}=\\pm\\frac{\\sqrt{35}}{5}",
          "title": "化簡平方根",
          "desc": "分子、分母分別開根號。",
          "start": 78.6,
          "reveal": 78.6,
          "prompt": "",
          "alt": "把分數改寫成二十五分之三十五，分母就能開根號。化簡後就是正負五分之根號三十五。",
          "img": "work/solutions/page52/04-10.png",
          "width": 288
        },
        {
          "eq": "x=-1\\pm\\frac{\\sqrt{35}}{5}",
          "title": "加 1 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋1 → －1",
          "start": 86.6,
          "reveal": 88.9,
          "prompt": "最後，如何留下 x？",
          "alt": "加一移到右邊，變成減一。得到 x 等於負一，正負五分之根號三十五。",
          "img": "work/solutions/page52/04-11.png",
          "width": 167
        }
      ],
      "duration": 96.9,
      "video": "work/videos/page52/04.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "5x²＋10x－2＝0"
    },
    {
      "name": "熟練 6（1）",
      "q": "work/questions/page52/05.png",
      "w": 166,
      "orig": "work/questions/page52/05-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "3x^2-12x+7=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是三。我們要先把它整理成一。",
          "img": "work/solutions/page52/05-01.png",
          "width": 206
        },
        {
          "eq": "3x^2-12x=-7",
          "title": "加 7 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋7 → －7",
          "start": 7.0,
          "reveal": 9.4,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加七移到右邊，變成減七。右邊就等於負七。",
          "img": "work/solutions/page52/05-02.png",
          "width": 190
        },
        {
          "eq": "3\\left(x^2-4x\\right)=-7",
          "title": "提出 3",
          "desc": "括號展開要能還原左式。",
          "start": 14.2,
          "reveal": 17.4,
          "prompt": "怎麼讓括號內的二次項係數變成一？",
          "alt": "左邊提出三，原本一次項的係數是負十二，在括號裡變成負四。",
          "img": "work/solutions/page52/05-03.png",
          "width": 195
        },
        {
          "eq": "x^2-4x=-\\frac{7}{3}",
          "title": "把乘數移到右邊",
          "desc": "整個括號的乘數移項變除數。",
          "cue": "× 3 → ÷ 3",
          "start": 23.0,
          "reveal": 25.6,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "乘三移到右邊，改成除以三。負七除以三，得到負三分之七。",
          "img": "work/solutions/page52/05-04.png",
          "width": 159
        },
        {
          "eq": "-4\\div 2=-2",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "負四除以二，得到負二。這就是平方括號裡的常數。",
          "start": 31.7,
          "reveal": 34.6,
          "width": 150,
          "img": "work/solutions/page52/05-05.png"
        },
        {
          "eq": "\\left(-2\\right)^2=4",
          "title": "將剛才的數平方",
          "desc": "負號也要放進括號裡平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的負二平方。負數乘以負數是正數，所以得到四。",
          "start": 39.8,
          "reveal": 41.9,
          "width": 113,
          "img": "work/solutions/page52/05-06.png"
        },
        {
          "eq": "x^2-4x+4=-\\frac{7}{3}+4",
          "title": "等號兩邊都補上 4",
          "desc": "左邊加 4，右邊也要加 4，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了四。為了讓等式成立，右邊也要加上四。注意看，兩個紅色的數是一樣的。",
          "start": 48.0,
          "reveal": 54.0,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 50.8,
              "eq": "x^2-4x+4=-\\frac{7}{3}+?",
              "alt": "右邊該加多少？",
              "width": 236,
              "img": "work/solutions/page52/05-07-sub1.png"
            }
          ],
          "width": 240,
          "img": "work/solutions/page52/05-07.png"
        },
        {
          "eq": "(x-2)^2=\\frac{5}{3}",
          "title": "配成完全平方式",
          "desc": "右邊先通分成分母 3，再相加。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "把左邊寫成，x 減二，整個括號的平方。再看右邊，右邊先通分，分母用三。負三分之七加四，得到三分之五。",
          "start": 59.3,
          "reveal": 65.5,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 61.7,
              "eq": "(x-2)^2=-\\frac{7}{3}+4",
              "alt": "把左邊寫成，x 減二，整個括號的平方",
              "width": 210,
              "img": "work/solutions/page52/05-08-sub1.png"
            }
          ],
          "width": 132,
          "img": "work/solutions/page52/05-08.png"
        },
        {
          "eq": "x-2=\\pm\\sqrt{\\frac{5}{3}}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 72.5,
          "reveal": 75.1,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是三分之五，取平方根時，記得寫正負號。",
          "img": "work/solutions/page52/05-09.png",
          "width": 171
        },
        {
          "eq": "x-2=\\pm\\sqrt{\\frac{15}{9}}=\\pm\\frac{\\sqrt{15}}{3}",
          "title": "化簡平方根",
          "desc": "分子、分母分別開根號。",
          "start": 82.5,
          "reveal": 82.5,
          "prompt": "",
          "alt": "把分數改寫成九分之十五，分母就能開根號。化簡後就是正負三分之根號十五。",
          "img": "work/solutions/page52/05-10.png",
          "width": 288
        },
        {
          "eq": "x=2\\pm\\frac{\\sqrt{15}}{3}",
          "title": "減 2 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－2 → ＋2",
          "start": 89.9,
          "reveal": 92.3,
          "prompt": "最後，如何留下 x？",
          "alt": "減二移到右邊，變成加二。得到 x 等於二，正負三分之根號十五。",
          "img": "work/solutions/page52/05-11.png",
          "width": 137
        }
      ],
      "duration": 100.0,
      "video": "work/videos/page52/05.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "3x²－12x＋7＝0"
    },
    {
      "name": "熟練 6（2）",
      "q": "work/questions/page52/06.png",
      "w": 123,
      "orig": "work/questions/page52/06-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "4x^2+3x=1",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是四。我們要先把它整理成一。",
          "img": "work/solutions/page52/06-01.png",
          "width": 144
        },
        {
          "eq": "4\\left(x^2+\\frac{3}{4}x\\right)=1",
          "title": "提出 4",
          "desc": "括號展開要能還原左式。",
          "start": 7.0,
          "reveal": 10.3,
          "prompt": "怎麼讓括號內的二次項係數變成一？",
          "alt": "左邊提出四，原本一次項的係數是三，在括號裡變成四分之三。",
          "img": "work/solutions/page52/06-02.png",
          "width": 173
        },
        {
          "eq": "x^2+\\frac{3}{4}x=\\frac{1}{4}",
          "title": "把乘數移到右邊",
          "desc": "整個括號的乘數移項變除數。",
          "cue": "× 4 → ÷ 4",
          "start": 15.8,
          "reveal": 18.4,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "乘四移到右邊，改成除以四。一除以四，得到四分之一。",
          "img": "work/solutions/page52/06-03.png",
          "width": 128
        },
        {
          "eq": "\\frac{3}{4}\\div 2=\\frac{3}{8}",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "四分之三除以二，得到八分之三。這就是平方括號裡的常數。",
          "start": 24.1,
          "reveal": 27.0,
          "width": 97,
          "img": "work/solutions/page52/06-04.png"
        },
        {
          "eq": "\\left(\\frac{3}{8}\\right)^2=\\frac{9}{64}",
          "title": "將剛才的數平方",
          "desc": "分子、分母分別平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的八分之三平方。分子和分母分別平方，得到六十四分之九。",
          "start": 32.8,
          "reveal": 34.9,
          "width": 105,
          "img": "work/solutions/page52/06-05.png"
        },
        {
          "eq": "x^2+\\frac{3}{4}x+\\frac{9}{64}=\\frac{1}{4}+\\frac{9}{64}",
          "title": "等號兩邊都補上 9/64",
          "desc": "左邊加 9/64，右邊也要加 9/64，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了六十四分之九。為了讓等式成立，右邊也要加上六十四分之九。注意看，兩個紅色的數是一樣的。",
          "start": 41.7,
          "reveal": 48.4,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 44.4,
              "eq": "x^2+\\frac{3}{4}x+\\frac{9}{64}=\\frac{1}{4}+?",
              "alt": "右邊該加多少？",
              "width": 224,
              "img": "work/solutions/page52/06-06-sub1.png"
            }
          ],
          "width": 235,
          "img": "work/solutions/page52/06-06.png"
        },
        {
          "eq": "(x+\\frac{3}{8})^2=\\frac{25}{64}",
          "title": "配成完全平方式",
          "desc": "右邊先通分成分母 64，再相加。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "把左邊寫成，x 加八分之三，整個括號的平方。再看右邊，右邊先通分，分母用六十四。四分之一加六十四分之九，得到六十四分之二十五。",
          "start": 54.4,
          "reveal": 61.1,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 56.9,
              "eq": "(x+\\frac{3}{8})^2=\\frac{1}{4}+\\frac{9}{64}",
              "alt": "把左邊寫成，x 加八分之三，整個括號的平方",
              "width": 193,
              "img": "work/solutions/page52/06-07-sub1.png"
            }
          ],
          "width": 148,
          "img": "work/solutions/page52/06-07.png"
        },
        {
          "eq": "x+\\frac{3}{8}=\\pm\\sqrt{\\frac{25}{64}}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 69.6,
          "reveal": 72.2,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是六十四分之二十五，取平方根時，記得寫正負號。",
          "img": "work/solutions/page52/06-08.png",
          "width": 181
        },
        {
          "eq": "x+\\frac{3}{8}=\\pm\\frac{5}{8}",
          "title": "化簡平方根",
          "desc": "分子、分母分別開根號。",
          "start": 80.3,
          "reveal": 80.3,
          "prompt": "",
          "alt": "八分之五的平方是六十四分之二十五。化簡後就是正負八分之五。",
          "img": "work/solutions/page52/06-09.png",
          "width": 130
        },
        {
          "eq": "x=-\\frac{3}{8}\\pm\\frac{5}{8}",
          "title": "加 3/8 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋3/8 → －3/8",
          "start": 86.5,
          "reveal": 88.9,
          "prompt": "最後，如何留下 x？",
          "alt": "加八分之三移到右邊，變成減八分之三。得到 x 等於負八分之三，正負八分之五。",
          "img": "work/solutions/page52/06-10.png",
          "width": 130
        },
        {
          "eq": "x=\\frac{1}{4}\\quad,\\quad x=-1",
          "title": "分別算加和減",
          "desc": "兩種情況各得到一個解。",
          "start": 96.3,
          "reveal": 96.3,
          "prompt": "",
          "alt": "負八分之三加八分之五，是四分之一。負八分之三減八分之五，是負一。",
          "img": "work/solutions/page52/06-11.png",
          "width": 202
        }
      ],
      "duration": 104.7,
      "video": "work/videos/page52/06.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "4x²＋3x＝1"
    }
  ]
};
