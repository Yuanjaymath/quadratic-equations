lessons[53] = {
  "title": "重根與無解",
  "tip": "實數的平方不會小於 0。平方等於 0 時，兩個根相同。",
  "sections": [
    {
      "no": "7",
      "title": "重根與無解",
      "pp": "171",
      "groups": [
        {
          "label": "類題 7",
          "sub": "例題 8",
          "items": [
            0,
            1
          ],
          "head": "work/questions/page53/prompt-7-0.png",
          "hw": 238
        },
        {
          "label": "熟練 7",
          "sub": "隨堂練習",
          "items": [
            2,
            3
          ],
          "head": "work/questions/page53/prompt-7-1.png",
          "hw": 238
        }
      ]
    },
    {
      "no": "練",
      "title": "即時演練",
      "pp": "",
      "groups": [
        {
          "label": "第 1、2 小題",
          "sub": "",
          "items": [
            4,
            5
          ],
          "head": "work/questions/page53/prompt-practice-0.png",
          "hw": 238
        },
        {
          "label": "第 3、4 小題",
          "sub": "",
          "items": [
            6,
            7
          ],
          "head": "work/questions/page53/prompt-practice-1.png",
          "hw": 238
        }
      ]
    }
  ],
  "units": [
    {
      "name": "類題 7（1）",
      "q": "work/questions/page53/01.png",
      "w": 177,
      "orig": "work/questions/page53/01-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "x^2-24x+144=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page53/01-01.png",
          "width": 224
        },
        {
          "eq": "x^2-24x=-144",
          "title": "加 144 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋144 → －144",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加一百四十四移到右邊，變成減一百四十四。右邊就等於負一百四十四。",
          "img": "work/solutions/page53/01-02.png",
          "width": 208
        },
        {
          "eq": "(a-b)^2=a^2-2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留減號，選用差的平方公式。",
          "alt": "先看中間項。這裡是減號，所以用差的平方公式。展開時，兩個交叉項合起來，就是減兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page53/01-03.png",
          "width": 300,
          "start": 16.95,
          "reveal": 16.95
        },
        {
          "eq": "24\\div 2=12",
          "title": "拆出公式裡的 2",
          "desc": "把 24 寫成 2 乘以另一個數。",
          "alt": "先保留減號。把二十四除以二，得到十二。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page53/01-04.png",
          "width": 300,
          "start": 27.01,
          "reveal": 28.92
        },
        {
          "eq": "x^2-2\\times x\\times 12+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，減二乘以 x，再乘以十二。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page53/01-match2.png",
          "width": 300,
          "start": 36.28,
          "reveal": 36.28
        },
        {
          "eq": "a^2-2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留減號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page53/01-match3.png",
          "width": 300,
          "start": 43.72,
          "reveal": 43.72
        },
        {
          "eq": "a=x\\quad b=12",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 12。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是十二。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page53/01-match4.png",
          "width": 300,
          "start": 54.04,
          "reveal": 55.8
        },
        {
          "eq": "\\Box=b^2=12^2=144",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把十二平方，得到一百四十四。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page53/01-match5.png",
          "width": 300,
          "start": 61.5,
          "reveal": 63.3
        },
        {
          "eq": "x^2-24x+144=-144+144",
          "title": "等號兩邊都補上 144",
          "desc": "左邊加 144，右邊也要加 144，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上一百四十四。看看兩邊紅色的數字，它們是一樣的。",
          "start": 70.73,
          "reveal": 77.79,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 73.47,
              "eq": "x^2-24x+144=-144+?",
              "alt": "左邊多加了一百四十四。右邊要補多少呢？",
              "width": 313,
              "img": "work/solutions/page53/01-05-sub1.png"
            }
          ],
          "width": 345,
          "img": "work/solutions/page53/01-05.png"
        },
        {
          "eq": "(x-12)^2=0",
          "title": "配成完全平方式",
          "desc": "右邊算出 -144 ＋ 144 ＝ 0。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，負一百四十四加一百四十四，得到零。",
          "start": 85.26,
          "reveal": 92.71,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 87.69,
              "eq": "(x-12)^2=-144+144",
              "alt": "對照剛才的公式，左邊就是 x 減十二，整個括號的平方。",
              "width": 287,
              "img": "work/solutions/page53/01-06-sub1.png"
            }
          ],
          "width": 151,
          "img": "work/solutions/page53/01-06.png"
        },
        {
          "eq": "x-12=0",
          "title": "平方為零",
          "desc": "只有 0 的平方等於 0。",
          "start": 97.25,
          "reveal": 97.25,
          "prompt": "",
          "alt": "只有零的平方是零，所以括號裡的式子等於零。",
          "img": "work/solutions/page53/01-07.png",
          "width": 120
        },
        {
          "eq": "x=12",
          "title": "移項得到重根",
          "desc": "只有一個相異的解。",
          "cue": "－12 → ＋12",
          "start": 101.37,
          "reveal": 103.94,
          "prompt": "移過等號，符號怎麼變？",
          "alt": "減十二移到右邊，變成加十二。得到 x 等於十二，這是重根。",
          "img": "work/solutions/page53/01-08.png",
          "width": 74
        }
      ],
      "duration": 110.58,
      "video": "work/videos/page53/01.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－24x＋144＝0",
      "compare": [
        2,
        -24,
        1
      ]
    },
    {
      "name": "類題 7（2）",
      "q": "work/questions/page53/02.png",
      "w": 177,
      "orig": "work/questions/page53/02-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "9x^2+12x+19=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是九。我們要先把它整理成一。",
          "img": "work/solutions/page53/02-01.png",
          "width": 222
        },
        {
          "eq": "9x^2+12x=-19",
          "title": "加 19 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋19 → －19",
          "start": 6.95,
          "reveal": 9.28,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加十九移到右邊，變成減十九。右邊就等於負十九。",
          "img": "work/solutions/page53/02-02.png",
          "width": 206
        },
        {
          "eq": "9\\left(x^2+\\frac{4}{3}x\\right)=-19",
          "title": "提出 9",
          "desc": "括號展開要能還原左式。",
          "start": 14.57,
          "reveal": 17.8,
          "prompt": "怎麼讓括號內的二次項係數變成一？",
          "alt": "左邊提出九，原本一次項的係數是十二，在括號裡變成三分之四。",
          "img": "work/solutions/page53/02-03.png",
          "width": 220
        },
        {
          "eq": "x^2+\\frac{4}{3}x=-\\frac{19}{9}",
          "title": "把乘數移到右邊",
          "desc": "整個括號的乘數移項變除數。",
          "cue": "× 9 → ÷ 9",
          "start": 23.48,
          "reveal": 26.07,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "乘九移到右邊，改成除以九。負十九除以九，得到負九分之十九。",
          "img": "work/solutions/page53/02-04.png",
          "width": 169
        },
        {
          "eq": "(a+b)^2=a^2+2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留加號，選用和的平方公式。",
          "alt": "先看中間項。這裡是加號，所以用和的平方公式。展開時，兩個交叉項合起來，就是加兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page53/02-05.png",
          "width": 300,
          "start": 32.4,
          "reveal": 32.4
        },
        {
          "eq": "\\frac{4}{3}\\div 2=\\frac{2}{3}",
          "title": "拆出公式裡的 2",
          "desc": "把 4/3 寫成 2 乘以另一個數。",
          "alt": "先保留加號。把三分之四除以二，得到三分之二。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page53/02-06.png",
          "width": 300,
          "start": 42.39,
          "reveal": 44.31
        },
        {
          "eq": "x^2+2\\times x\\times \\frac{2}{3}+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，加二乘以 x，再乘以三分之二。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page53/02-match2.png",
          "width": 300,
          "start": 52.2,
          "reveal": 52.2
        },
        {
          "eq": "a^2+2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留加號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page53/02-match3.png",
          "width": 300,
          "start": 59.89,
          "reveal": 59.89
        },
        {
          "eq": "a=x\\quad b=\\frac{2}{3}",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 2/3。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是三分之二。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page53/02-match4.png",
          "width": 300,
          "start": 70.16,
          "reveal": 71.92
        },
        {
          "eq": "\\Box=b^2=(\\frac{2}{3})^2=\\frac{4}{9}",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把三分之二平方，得到九分之四。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page53/02-match5.png",
          "width": 300,
          "start": 77.91,
          "reveal": 79.71
        },
        {
          "eq": "x^2+\\frac{4}{3}x+\\frac{4}{9}=-\\frac{19}{9}+\\frac{4}{9}",
          "title": "等號兩邊都補上 4/9",
          "desc": "左邊加 4/9，右邊也要加 4/9，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上九分之四。看看兩邊紅色的數字，它們是一樣的。",
          "start": 87.31,
          "reveal": 94.22,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 90.04,
              "eq": "x^2+\\frac{4}{3}x+\\frac{4}{9}=-\\frac{19}{9}+?",
              "alt": "左邊多加了九分之四。右邊要補多少呢？",
              "width": 243,
              "img": "work/solutions/page53/02-07-sub1.png"
            }
          ],
          "width": 243,
          "img": "work/solutions/page53/02-07.png"
        },
        {
          "eq": "(x+\\frac{2}{3})^2=-\\frac{5}{3}",
          "title": "配成完全平方式",
          "desc": "右邊算出 -19/9 ＋ 4/9 ＝ -5/3。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，負九分之十九加九分之四，得到負三分之五。",
          "start": 101.6,
          "reveal": 109.25,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 104.03,
              "eq": "(x+\\frac{2}{3})^2=-\\frac{19}{9}+\\frac{4}{9}",
              "alt": "對照剛才的公式，左邊就是 x 加三分之二，整個括號的平方。",
              "width": 222,
              "img": "work/solutions/page53/02-08-sub1.png"
            }
          ],
          "width": 167,
          "img": "work/solutions/page53/02-08.png"
        },
        {
          "eq": "(x+\\frac{2}{3})^2\\geq 0",
          "title": "沒有實數解",
          "desc": "實數平方不可能小於 0。",
          "start": 114.21,
          "reveal": 116.25,
          "prompt": "平方會是負數嗎？",
          "alt": "任何實數平方都大於或等於零，不可能等於負三分之五。所以沒有實數解。",
          "img": "work/solutions/page53/02-09.png",
          "width": 141
        }
      ],
      "duration": 123.52,
      "video": "work/videos/page53/02.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "9x²＋12x＋19＝0",
      "compare": [
        4,
        4,
        3
      ]
    },
    {
      "name": "熟練 7（1）",
      "q": "work/questions/page53/03.png",
      "w": 177,
      "orig": "work/questions/page53/03-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "2x^2+12x+18=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是二。我們要先把它整理成一。",
          "img": "work/solutions/page53/03-01.png",
          "width": 222
        },
        {
          "eq": "2x^2+12x=-18",
          "title": "加 18 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋18 → －18",
          "start": 7.01,
          "reveal": 9.33,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加十八移到右邊，變成減十八。右邊就等於負十八。",
          "img": "work/solutions/page53/03-02.png",
          "width": 205
        },
        {
          "eq": "2\\left(x^2+6x\\right)=-18",
          "title": "提出 2",
          "desc": "括號展開要能還原左式。",
          "start": 14.56,
          "reveal": 17.79,
          "prompt": "怎麼讓括號內的二次項係數變成一？",
          "alt": "左邊提出二，原本一次項的係數是十二，在括號裡變成六。",
          "img": "work/solutions/page53/03-03.png",
          "width": 211
        },
        {
          "eq": "x^2+6x=-9",
          "title": "把乘數移到右邊",
          "desc": "整個括號的乘數移項變除數。",
          "cue": "× 2 → ÷ 2",
          "start": 22.96,
          "reveal": 25.55,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "乘二移到右邊，改成除以二。負十八除以二，得到負九。",
          "img": "work/solutions/page53/03-04.png",
          "width": 162
        },
        {
          "eq": "(a+b)^2=a^2+2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留加號，選用和的平方公式。",
          "alt": "先看中間項。這裡是加號，所以用和的平方公式。展開時，兩個交叉項合起來，就是加兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page53/03-05.png",
          "width": 300,
          "start": 31.27,
          "reveal": 31.27
        },
        {
          "eq": "6\\div 2=3",
          "title": "拆出公式裡的 2",
          "desc": "把 6 寫成 2 乘以另一個數。",
          "alt": "先保留加號。把六除以二，得到三。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page53/03-06.png",
          "width": 300,
          "start": 41.26,
          "reveal": 43.18
        },
        {
          "eq": "x^2+2\\times x\\times 3+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，加二乘以 x，再乘以三。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page53/03-match2.png",
          "width": 300,
          "start": 50.0,
          "reveal": 50.0
        },
        {
          "eq": "a^2+2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留加號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page53/03-match3.png",
          "width": 300,
          "start": 57.23,
          "reveal": 57.23
        },
        {
          "eq": "a=x\\quad b=3",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 3。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是三。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page53/03-match4.png",
          "width": 300,
          "start": 67.5,
          "reveal": 69.26
        },
        {
          "eq": "\\Box=b^2=3^2=9",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把三平方，得到九。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page53/03-match5.png",
          "width": 300,
          "start": 74.77,
          "reveal": 76.57
        },
        {
          "eq": "x^2+6x+9=-9+9",
          "title": "等號兩邊都補上 9",
          "desc": "左邊加 9，右邊也要加 9，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上九。看看兩邊紅色的數字，它們是一樣的。",
          "start": 83.2,
          "reveal": 89.61,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 85.94,
              "eq": "x^2+6x+9=-9+?",
              "alt": "左邊多加了九。右邊要補多少呢？",
              "width": 238,
              "img": "work/solutions/page53/03-07-sub1.png"
            }
          ],
          "width": 241,
          "img": "work/solutions/page53/03-07.png"
        },
        {
          "eq": "(x+3)^2=0",
          "title": "配成完全平方式",
          "desc": "右邊算出 -9 ＋ 9 ＝ 0。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，負九加九，得到零。",
          "start": 96.49,
          "reveal": 103.74,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 98.92,
              "eq": "(x+3)^2=-9+9",
              "alt": "對照剛才的公式，左邊就是 x 加三，整個括號的平方。",
              "width": 210,
              "img": "work/solutions/page53/03-08-sub1.png"
            }
          ],
          "width": 135,
          "img": "work/solutions/page53/03-08.png"
        },
        {
          "eq": "x+3=0",
          "title": "平方為零",
          "desc": "只有 0 的平方等於 0。",
          "start": 107.03,
          "reveal": 107.03,
          "prompt": "",
          "alt": "只有零的平方是零，所以括號裡的式子等於零。",
          "img": "work/solutions/page53/03-09.png",
          "width": 105
        },
        {
          "eq": "x=-3",
          "title": "移項得到重根",
          "desc": "只有一個相異的解。",
          "cue": "＋3 → －3",
          "start": 111.14,
          "reveal": 113.72,
          "prompt": "移過等號，符號怎麼變？",
          "alt": "加三移到右邊，變成減三。得到 x 等於負三，這是重根。",
          "img": "work/solutions/page53/03-10.png",
          "width": 88
        }
      ],
      "duration": 120.02,
      "video": "work/videos/page53/03.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "2x²＋12x＋18＝0",
      "compare": [
        4,
        6,
        1
      ]
    },
    {
      "name": "熟練 7（2）",
      "q": "work/questions/page53/04.png",
      "w": 156,
      "orig": "work/questions/page53/04-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "x^2-7x+15=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page53/04-01.png",
          "width": 193
        },
        {
          "eq": "x^2-7x=-15",
          "title": "加 15 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋15 → －15",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加十五移到右邊，變成減十五。右邊就等於負十五。",
          "img": "work/solutions/page53/04-02.png",
          "width": 176
        },
        {
          "eq": "(a-b)^2=a^2-2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留減號，選用差的平方公式。",
          "alt": "先看中間項。這裡是減號，所以用差的平方公式。展開時，兩個交叉項合起來，就是減兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page53/04-03.png",
          "width": 300,
          "start": 15.43,
          "reveal": 15.43
        },
        {
          "eq": "7\\div 2=\\frac{7}{2}",
          "title": "拆出公式裡的 2",
          "desc": "把 7 寫成 2 乘以另一個數。",
          "alt": "先保留減號。把七除以二，得到二分之七。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page53/04-04.png",
          "width": 300,
          "start": 25.49,
          "reveal": 27.4
        },
        {
          "eq": "x^2-2\\times x\\times \\frac{7}{2}+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，減二乘以 x，再乘以二分之七。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page53/04-match2.png",
          "width": 300,
          "start": 34.68,
          "reveal": 34.68
        },
        {
          "eq": "a^2-2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留減號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page53/04-match3.png",
          "width": 300,
          "start": 42.44,
          "reveal": 42.44
        },
        {
          "eq": "a=x\\quad b=\\frac{7}{2}",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 7/2。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是二分之七。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page53/04-match4.png",
          "width": 300,
          "start": 52.76,
          "reveal": 54.52
        },
        {
          "eq": "\\Box=b^2=(\\frac{7}{2})^2=\\frac{49}{4}",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把二分之七平方，得到四分之四十九。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page53/04-match5.png",
          "width": 300,
          "start": 60.51,
          "reveal": 62.31
        },
        {
          "eq": "x^2-7x+\\frac{49}{4}=-15+\\frac{49}{4}",
          "title": "等號兩邊都補上 49/4",
          "desc": "左邊加 49/4，右邊也要加 49/4，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上四分之四十九。看看兩邊紅色的數字，它們是一樣的。",
          "start": 70.22,
          "reveal": 77.46,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 72.95,
              "eq": "x^2-7x+\\frac{49}{4}=-15+?",
              "alt": "左邊多加了四分之四十九。右邊要補多少呢？",
              "width": 261,
              "img": "work/solutions/page53/04-05-sub1.png"
            }
          ],
          "width": 272,
          "img": "work/solutions/page53/04-05.png"
        },
        {
          "eq": "(x-\\frac{7}{2})^2=-\\frac{11}{4}",
          "title": "配成完全平方式",
          "desc": "右邊先通分成分母 4，再相加。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，右邊先通分，分母用四。負十五加四分之四十九，得到負四分之十一。",
          "start": 85.16,
          "reveal": 92.85,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 87.6,
              "eq": "(x-\\frac{7}{2})^2=-15+\\frac{49}{4}",
              "alt": "對照剛才的公式，左邊就是 x 減二分之七，整個括號的平方。",
              "width": 238,
              "img": "work/solutions/page53/04-06-sub1.png"
            }
          ],
          "width": 178,
          "img": "work/solutions/page53/04-06.png"
        },
        {
          "eq": "(x-\\frac{7}{2})^2\\geq 0",
          "title": "沒有實數解",
          "desc": "實數平方不可能小於 0。",
          "start": 100.58,
          "reveal": 102.62,
          "prompt": "平方會是負數嗎？",
          "alt": "任何實數平方都大於或等於零，不可能等於負四分之十一。所以沒有實數解。",
          "img": "work/solutions/page53/04-07.png",
          "width": 140
        }
      ],
      "duration": 110.15,
      "video": "work/videos/page53/04.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－7x＋15＝0",
      "compare": [
        2,
        -7,
        1
      ]
    },
    {
      "name": "即時演練（1）",
      "q": "work/questions/page53/05.png",
      "w": 146,
      "orig": "work/questions/page53/05-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "x^2+7x-2=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page53/05-01.png",
          "width": 178
        },
        {
          "eq": "x^2+7x=2",
          "title": "減 2 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－2 → ＋2",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減二移到右邊，變成加二。右邊就等於二。",
          "img": "work/solutions/page53/05-02.png",
          "width": 132
        },
        {
          "eq": "(a+b)^2=a^2+2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留加號，選用和的平方公式。",
          "alt": "先看中間項。這裡是加號，所以用和的平方公式。展開時，兩個交叉項合起來，就是加兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page53/05-03.png",
          "width": 300,
          "start": 14.86,
          "reveal": 14.86
        },
        {
          "eq": "7\\div 2=\\frac{7}{2}",
          "title": "拆出公式裡的 2",
          "desc": "把 7 寫成 2 乘以另一個數。",
          "alt": "先保留加號。把七除以二，得到二分之七。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page53/05-04.png",
          "width": 300,
          "start": 24.85,
          "reveal": 26.77
        },
        {
          "eq": "x^2+2\\times x\\times \\frac{7}{2}+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，加二乘以 x，再乘以二分之七。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page53/05-match2.png",
          "width": 300,
          "start": 34.04,
          "reveal": 34.04
        },
        {
          "eq": "a^2+2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留加號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page53/05-match3.png",
          "width": 300,
          "start": 41.75,
          "reveal": 41.75
        },
        {
          "eq": "a=x\\quad b=\\frac{7}{2}",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 7/2。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是二分之七。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page53/05-match4.png",
          "width": 300,
          "start": 52.02,
          "reveal": 53.77
        },
        {
          "eq": "\\Box=b^2=(\\frac{7}{2})^2=\\frac{49}{4}",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把二分之七平方，得到四分之四十九。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page53/05-match5.png",
          "width": 300,
          "start": 59.76,
          "reveal": 61.56
        },
        {
          "eq": "x^2+7x+\\frac{49}{4}=2+\\frac{49}{4}",
          "title": "等號兩邊都補上 49/4",
          "desc": "左邊加 49/4，右邊也要加 49/4，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上四分之四十九。看看兩邊紅色的數字，它們是一樣的。",
          "start": 69.47,
          "reveal": 76.71,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 72.21,
              "eq": "x^2+7x+\\frac{49}{4}=2+?",
              "alt": "左邊多加了四分之四十九。右邊要補多少呢？",
              "width": 227,
              "img": "work/solutions/page53/05-05-sub1.png"
            }
          ],
          "width": 238,
          "img": "work/solutions/page53/05-05.png"
        },
        {
          "eq": "(x+\\frac{7}{2})^2=\\frac{57}{4}",
          "title": "配成完全平方式",
          "desc": "右邊先通分成分母 4，再相加。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，右邊先通分，分母用四。二加四分之四十九，得到四分之五十七。",
          "start": 84.42,
          "reveal": 92.09,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 86.85,
              "eq": "(x+\\frac{7}{2})^2=2+\\frac{49}{4}",
              "alt": "對照剛才的公式，左邊就是 x 加二分之七，整個括號的平方。",
              "width": 193,
              "img": "work/solutions/page53/05-06-sub1.png"
            }
          ],
          "width": 148,
          "img": "work/solutions/page53/05-06.png"
        },
        {
          "eq": "x+\\frac{7}{2}=\\pm\\sqrt{\\frac{57}{4}}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 99.6,
          "reveal": 102.18,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是四分之五十七，取平方根時，記得寫正負號。",
          "img": "work/solutions/page53/05-07.png",
          "width": 180
        },
        {
          "eq": "x+\\frac{7}{2}=\\pm\\frac{\\sqrt{57}}{2}",
          "title": "化簡平方根",
          "desc": "分子、分母分別開根號。",
          "start": 109.89,
          "reveal": 109.89,
          "prompt": "",
          "alt": "分母是四，開根號得到二。分子保留在根號裡。化簡後就是正負二分之根號五十七。",
          "img": "work/solutions/page53/05-08.png",
          "width": 166
        },
        {
          "eq": "x=-\\frac{7}{2}\\pm\\frac{\\sqrt{57}}{2}",
          "title": "加 7/2 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋7/2 → －7/2",
          "start": 118.37,
          "reveal": 120.7,
          "prompt": "最後，如何留下 x？",
          "alt": "加二分之七移到右邊，變成減二分之七。得到 x 等於負二分之七，正負二分之根號五十七。",
          "img": "work/solutions/page53/05-09.png",
          "width": 166
        },
        {
          "eq": "x=\\frac{-7\\pm\\sqrt{57}}{2}",
          "title": "整理成同分母",
          "desc": "分母相同，分子合在一起寫。",
          "start": 128.76,
          "reveal": 128.76,
          "prompt": "",
          "alt": "現在分母都是二，把分子合在一起，記得保留正負號。",
          "img": "work/solutions/page53/05-10.png",
          "width": 138
        }
      ],
      "duration": 134.18,
      "video": "work/videos/page53/05.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²＋7x－2＝0",
      "compare": [
        2,
        7,
        1
      ]
    },
    {
      "name": "即時演練（2）",
      "q": "work/questions/page53/06.png",
      "w": 166,
      "orig": "work/questions/page53/06-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "x^2-6x-391=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page53/06-01.png",
          "width": 208
        },
        {
          "eq": "x^2-6x=391",
          "title": "減 391 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－391 → ＋391",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減三百九十一移到右邊，變成加三百九十一。右邊就等於三百九十一。",
          "img": "work/solutions/page53/06-02.png",
          "width": 161
        },
        {
          "eq": "(a-b)^2=a^2-2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留減號，選用差的平方公式。",
          "alt": "先看中間項。這裡是減號，所以用差的平方公式。展開時，兩個交叉項合起來，就是減兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page53/06-03.png",
          "width": 300,
          "start": 16.66,
          "reveal": 16.66
        },
        {
          "eq": "6\\div 2=3",
          "title": "拆出公式裡的 2",
          "desc": "把 6 寫成 2 乘以另一個數。",
          "alt": "先保留減號。把六除以二，得到三。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page53/06-04.png",
          "width": 300,
          "start": 26.71,
          "reveal": 28.63
        },
        {
          "eq": "x^2-2\\times x\\times 3+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，減二乘以 x，再乘以三。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page53/06-match2.png",
          "width": 300,
          "start": 35.45,
          "reveal": 35.45
        },
        {
          "eq": "a^2-2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留減號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page53/06-match3.png",
          "width": 300,
          "start": 42.73,
          "reveal": 42.73
        },
        {
          "eq": "a=x\\quad b=3",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 3。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是三。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page53/06-match4.png",
          "width": 300,
          "start": 53.05,
          "reveal": 54.81
        },
        {
          "eq": "\\Box=b^2=3^2=9",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把三平方，得到九。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page53/06-match5.png",
          "width": 300,
          "start": 60.32,
          "reveal": 62.12
        },
        {
          "eq": "x^2-6x+9=391+9",
          "title": "等號兩邊都補上 9",
          "desc": "左邊加 9，右邊也要加 9，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上九。看看兩邊紅色的數字，它們是一樣的。",
          "start": 68.75,
          "reveal": 75.16,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 71.49,
              "eq": "x^2-6x+9=391+?",
              "alt": "左邊多加了九。右邊要補多少呢？",
              "width": 247,
              "img": "work/solutions/page53/06-05-sub1.png"
            }
          ],
          "width": 249,
          "img": "work/solutions/page53/06-05.png"
        },
        {
          "eq": "(x-3)^2=400",
          "title": "配成完全平方式",
          "desc": "右邊算出 391 ＋ 9 ＝ 400。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，三百九十一加九，得到四百。",
          "start": 82.04,
          "reveal": 89.31,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 84.47,
              "eq": "(x-3)^2=391+9",
              "alt": "對照剛才的公式，左邊就是 x 減三，整個括號的平方。",
              "width": 211,
              "img": "work/solutions/page53/06-06-sub1.png"
            }
          ],
          "width": 166,
          "img": "work/solutions/page53/06-06.png"
        },
        {
          "eq": "x-3=\\pm\\sqrt{400}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 93.18,
          "reveal": 95.76,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是四百，取平方根時，記得寫正負號。",
          "img": "work/solutions/page53/06-07.png",
          "width": 203
        },
        {
          "eq": "x-3=\\pm20",
          "title": "化簡平方根",
          "desc": "找出平方後等於右式的數。",
          "start": 102.76,
          "reveal": 102.76,
          "prompt": "",
          "alt": "二十的平方是四百。化簡後就是正負二十。",
          "img": "work/solutions/page53/06-08.png",
          "width": 150
        },
        {
          "eq": "x=3\\pm20",
          "title": "減 3 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－3 → ＋3",
          "start": 107.46,
          "reveal": 109.79,
          "prompt": "最後，如何留下 x？",
          "alt": "減三移到右邊，變成加三。得到 x 等於三，正負二十。",
          "img": "work/solutions/page53/06-09.png",
          "width": 120
        },
        {
          "eq": "x=23\\quad,\\quad x=-17",
          "title": "分別算加和減",
          "desc": "兩種情況各得到一個解。",
          "start": 115.53,
          "reveal": 115.53,
          "prompt": "",
          "alt": "三加二十，是二十三。三減二十，是負十七。",
          "img": "work/solutions/page53/06-10.png",
          "width": 235
        }
      ],
      "duration": 121.26,
      "video": "work/videos/page53/06.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－6x－391＝0",
      "compare": [
        2,
        -6,
        1
      ]
    },
    {
      "name": "即時演練（3）",
      "q": "work/questions/page53/07.png",
      "w": 172,
      "orig": "work/questions/page53/07-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "-4x^2+8x-3=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是負四。我們要先把它整理成一。",
          "img": "work/solutions/page53/07-01.png",
          "width": 211
        },
        {
          "eq": "-4x^2+8x=3",
          "title": "減 3 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－3 → ＋3",
          "start": 7.15,
          "reveal": 9.47,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減三移到右邊，變成加三。右邊就等於三。",
          "img": "work/solutions/page53/07-02.png",
          "width": 164
        },
        {
          "eq": "-4\\left(x^2-2x\\right)=3",
          "title": "提出 －4",
          "desc": "括號展開要能還原左式。",
          "start": 14.13,
          "reveal": 17.36,
          "prompt": "怎麼讓括號內的二次項係數變成一？",
          "alt": "左邊提出負四，原本一次項的係數是八，在括號裡變成負二。",
          "img": "work/solutions/page53/07-03.png",
          "width": 185
        },
        {
          "eq": "x^2-2x=-\\frac{3}{4}",
          "title": "把乘數移到右邊",
          "desc": "整個括號的乘數移項變除數。",
          "cue": "× (-4) → ÷ (-4)",
          "start": 22.64,
          "reveal": 25.23,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "乘負四移到右邊，改成除以負四。三除以負四，得到負四分之三。",
          "img": "work/solutions/page53/07-04.png",
          "width": 159
        },
        {
          "eq": "(a-b)^2=a^2-2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留減號，選用差的平方公式。",
          "alt": "先看中間項。這裡是減號，所以用差的平方公式。展開時，兩個交叉項合起來，就是減兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page53/07-05.png",
          "width": 300,
          "start": 31.73,
          "reveal": 31.73
        },
        {
          "eq": "2\\div 2=1",
          "title": "拆出公式裡的 2",
          "desc": "把 2 寫成 2 乘以另一個數。",
          "alt": "先保留減號。把二除以二，得到一。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page53/07-06.png",
          "width": 300,
          "start": 41.78,
          "reveal": 43.7
        },
        {
          "eq": "x^2-2\\times x\\times 1+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，減二乘以 x，再乘以一。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page53/07-match2.png",
          "width": 300,
          "start": 50.44,
          "reveal": 50.44
        },
        {
          "eq": "a^2-2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留減號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page53/07-match3.png",
          "width": 300,
          "start": 57.72,
          "reveal": 57.72
        },
        {
          "eq": "a=x\\quad b=1",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 1。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是一。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page53/07-match4.png",
          "width": 300,
          "start": 68.04,
          "reveal": 69.8
        },
        {
          "eq": "\\Box=b^2=1^2=1",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把一平方，得到一。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page53/07-match5.png",
          "width": 300,
          "start": 75.25,
          "reveal": 77.05
        },
        {
          "eq": "x^2-2x+1=-\\frac{3}{4}+1",
          "title": "等號兩邊都補上 1",
          "desc": "左邊加 1，右邊也要加 1，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上一。看看兩邊紅色的數字，它們是一樣的。",
          "start": 83.59,
          "reveal": 89.97,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 86.33,
              "eq": "x^2-2x+1=-\\frac{3}{4}+?",
              "alt": "左邊多加了一。右邊要補多少呢？",
              "width": 231,
              "img": "work/solutions/page53/07-07-sub1.png"
            }
          ],
          "width": 229,
          "img": "work/solutions/page53/07-07.png"
        },
        {
          "eq": "(x-1)^2=\\frac{1}{4}",
          "title": "配成完全平方式",
          "desc": "右邊先通分成分母 4，再相加。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，右邊先通分，分母用四。負四分之三加一，得到四分之一。",
          "start": 96.83,
          "reveal": 104.06,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 99.27,
              "eq": "(x-1)^2=-\\frac{3}{4}+1",
              "alt": "對照剛才的公式，左邊就是 x 減一，整個括號的平方。",
              "width": 207,
              "img": "work/solutions/page53/07-08-sub1.png"
            }
          ],
          "width": 132,
          "img": "work/solutions/page53/07-08.png"
        },
        {
          "eq": "x-1=\\pm\\sqrt{\\frac{1}{4}}",
          "title": "取正、負平方根",
          "desc": "正數有兩個互為相反數的平方根。",
          "start": 111.02,
          "reveal": 113.6,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是四分之一，取平方根時，記得寫正負號。",
          "img": "work/solutions/page53/07-09.png",
          "width": 170
        },
        {
          "eq": "x-1=\\pm\\frac{1}{2}",
          "title": "化簡平方根",
          "desc": "分子、分母分別開根號。",
          "start": 120.93,
          "reveal": 120.93,
          "prompt": "",
          "alt": "二分之一的平方是四分之一。化簡後就是正負二分之一。",
          "img": "work/solutions/page53/07-10.png",
          "width": 131
        },
        {
          "eq": "x=1\\pm\\frac{1}{2}",
          "title": "減 1 移到右邊",
          "desc": "減變加，其餘各項保留。",
          "cue": "－1 → ＋1",
          "start": 126.5,
          "reveal": 128.83,
          "prompt": "最後，如何留下 x？",
          "alt": "減一移到右邊，變成加一。得到 x 等於一，正負二分之一。",
          "img": "work/solutions/page53/07-11.png",
          "width": 101
        },
        {
          "eq": "x=\\frac{3}{2}\\quad,\\quad x=\\frac{1}{2}",
          "title": "分別算加和減",
          "desc": "兩種情況各得到一個解。",
          "start": 134.61,
          "reveal": 134.61,
          "prompt": "",
          "alt": "一加二分之一，是二分之三。一減二分之一，是二分之一。",
          "img": "work/solutions/page53/07-12.png",
          "width": 170
        }
      ],
      "duration": 140.99,
      "video": "work/videos/page53/07.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "－4x²＋8x－3＝0",
      "compare": [
        4,
        -2,
        1
      ]
    },
    {
      "name": "即時演練（4）",
      "q": "work/questions/page53/08.png",
      "w": 146,
      "orig": "work/questions/page53/08-full.png",
      "ow": 238,
      "steps": [
        {
          "eq": "x^2-5x+7=0",
          "title": "觀察二次項係數",
          "desc": "先把常數項和含 x 的項分開。",
          "start": 0,
          "reveal": 0,
          "prompt": "",
          "alt": "這題用配方法。先看二次項，係數是一。可以直接從一次項找出配方需要的數。",
          "img": "work/solutions/page53/08-01.png",
          "width": 178
        },
        {
          "eq": "x^2-5x=-7",
          "title": "加 7 移到右邊",
          "desc": "加變減，其餘各項保留。",
          "cue": "＋7 → －7",
          "start": 7.94,
          "reveal": 10.27,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加七移到右邊，變成減七。右邊就等於負七。",
          "img": "work/solutions/page53/08-02.png",
          "width": 161
        },
        {
          "eq": "(a-b)^2=a^2-2ab+b^2",
          "title": "看中間項的符號",
          "desc": "保留減號，選用差的平方公式。",
          "alt": "先看中間項。這裡是減號，所以用差的平方公式。展開時，兩個交叉項合起來，就是減兩倍的 A 乘以 B。",
          "prompt": "",
          "img": "work/solutions/page53/08-03.png",
          "width": 300,
          "start": 15.11,
          "reveal": 15.11
        },
        {
          "eq": "5\\div 2=\\frac{5}{2}",
          "title": "拆出公式裡的 2",
          "desc": "把 5 寫成 2 乘以另一個數。",
          "alt": "先保留減號。把五除以二，得到二分之五。這樣就能拆出公式裡的二。",
          "prompt": "為什麼要除以二？",
          "img": "work/solutions/page53/08-04.png",
          "width": 300,
          "start": 25.16,
          "reveal": 27.08
        },
        {
          "eq": "x^2-2\\times x\\times \\frac{5}{2}+\\Box",
          "title": "改寫一次項",
          "desc": "只看要配方的部分，方框代表缺項。",
          "alt": "把中間項改寫成，減二乘以 x，再乘以二分之五。先用方框，標出還缺的那一項。",
          "prompt": "",
          "img": "work/solutions/page53/08-match2.png",
          "width": 300,
          "start": 34.32,
          "reveal": 34.32
        },
        {
          "eq": "a^2-2\\times a\\times b+b^2",
          "title": "上下對照公式",
          "desc": "藍色對應 a，橘色對應 b。",
          "alt": "對照上面一行。第一項是 A 的平方。中間是二乘以 A 再乘以 B，前面保留減號。最後的方框對應 B 的平方。",
          "prompt": "",
          "img": "work/solutions/page53/08-match3.png",
          "width": 300,
          "start": 42.02,
          "reveal": 42.02
        },
        {
          "eq": "a=x\\quad b=\\frac{5}{2}",
          "title": "找出 a 和 b",
          "desc": "符號已保留，b 取正數 5/2。",
          "alt": "看藍色的位置，A 就是 x。再看橘色的位置，B 就是二分之五。",
          "prompt": "哪個數對應 B？",
          "img": "work/solutions/page53/08-match4.png",
          "width": 300,
          "start": 52.34,
          "reveal": 54.1
        },
        {
          "eq": "\\Box=b^2=(\\frac{5}{2})^2=\\frac{25}{4}",
          "title": "方框裡填 b²",
          "desc": "兩個括號的末項相乘，得到平方。",
          "alt": "兩個括號的最後一項相乘，才是我們要補的數。所以把二分之五平方，得到四分之二十五。",
          "prompt": "方框要填什麼？",
          "img": "work/solutions/page53/08-match5.png",
          "width": 300,
          "start": 60.0,
          "reveal": 61.8
        },
        {
          "eq": "x^2-5x+\\frac{25}{4}=-7+\\frac{25}{4}",
          "title": "等號兩邊都補上 25/4",
          "desc": "左邊加 25/4，右邊也要加 25/4，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "為了讓等式成立，右邊也要加上四分之二十五。看看兩邊紅色的數字，它們是一樣的。",
          "start": 69.63,
          "reveal": 76.88,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 72.37,
              "eq": "x^2-5x+\\frac{25}{4}=-7+?",
              "alt": "左邊多加了四分之二十五。右邊要補多少呢？",
              "width": 246,
              "img": "work/solutions/page53/08-05-sub1.png"
            }
          ],
          "width": 257,
          "img": "work/solutions/page53/08-05.png"
        },
        {
          "eq": "(x-\\frac{5}{2})^2=-\\frac{3}{4}",
          "title": "配成完全平方式",
          "desc": "右邊先通分成分母 4，再相加。",
          "prompt": "左邊三項可以合成什麼？",
          "alt": "再看右邊，右邊先通分，分母用四。負七加四分之二十五，得到負四分之三。",
          "start": 84.54,
          "reveal": 92.23,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 86.97,
              "eq": "(x-\\frac{5}{2})^2=-7+\\frac{25}{4}",
              "alt": "對照剛才的公式，左邊就是 x 減二分之五，整個括號的平方。",
              "width": 223,
              "img": "work/solutions/page53/08-06-sub1.png"
            }
          ],
          "width": 167,
          "img": "work/solutions/page53/08-06.png"
        },
        {
          "eq": "(x-\\frac{5}{2})^2\\geq 0",
          "title": "沒有實數解",
          "desc": "實數平方不可能小於 0。",
          "start": 99.74,
          "reveal": 101.78,
          "prompt": "平方會是負數嗎？",
          "alt": "任何實數平方都大於或等於零，不可能等於負四分之三。所以沒有實數解。",
          "img": "work/solutions/page53/08-07.png",
          "width": 141
        }
      ],
      "duration": 109.1,
      "video": "work/videos/page53/08.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－5x＋7＝0",
      "compare": [
        2,
        -5,
        1
      ]
    }
  ]
};
