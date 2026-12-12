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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加一百四十四移到右邊，變成減一百四十四。右邊就等於負一百四十四。",
          "img": "work/solutions/page53/01-02.png",
          "width": 208
        },
        {
          "eq": "-24\\div 2=-12",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "負二十四除以二，得到負十二。這就是平方括號裡的常數。",
          "start": 17.0,
          "reveal": 19.9,
          "width": 181,
          "img": "work/solutions/page53/01-03.png"
        },
        {
          "eq": "\\left(-12\\right)^2=144",
          "title": "將剛才的數平方",
          "desc": "負號也要放進括號裡平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的負十二平方。負數乘以負數是正數，所以得到一百四十四。",
          "start": 25.6,
          "reveal": 27.7,
          "width": 159,
          "img": "work/solutions/page53/01-04.png"
        },
        {
          "eq": "x^2-24x+144=-144+144",
          "title": "等號兩邊都補上 144",
          "desc": "左邊加 144，右邊也要加 144，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了一百四十四。為了讓等式成立，右邊也要加上一百四十四。注意看，兩個紅色的數是一樣的。",
          "start": 34.6,
          "reveal": 41.1,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 37.3,
              "eq": "x^2-24x+144=-144+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 減十二，整個括號的平方。再看右邊，負一百四十四加一百四十四，得到零。",
          "start": 46.9,
          "reveal": 53.4,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 49.4,
              "eq": "(x-12)^2=-144+144",
              "alt": "把左邊寫成，x 減十二，整個括號的平方",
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
          "start": 57.9,
          "reveal": 57.9,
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
          "start": 62.0,
          "reveal": 64.6,
          "prompt": "移過等號，符號怎麼變？",
          "alt": "減十二移到右邊，變成加十二。得到 x 等於十二，這是重根。",
          "img": "work/solutions/page53/01-08.png",
          "width": 74
        }
      ],
      "duration": 72.2,
      "video": "work/videos/page53/01.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－24x＋144＝0"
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
          "start": 7.0,
          "reveal": 9.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加十九移到右邊，變成減十九。右邊就等於負十九。",
          "img": "work/solutions/page53/02-02.png",
          "width": 206
        },
        {
          "eq": "9\\left(x^2+\\frac{4}{3}x\\right)=-19",
          "title": "提出 9",
          "desc": "括號展開要能還原左式。",
          "start": 14.6,
          "reveal": 17.9,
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
          "start": 23.5,
          "reveal": 26.1,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "乘九移到右邊，改成除以九。負十九除以九，得到負九分之十九。",
          "img": "work/solutions/page53/02-04.png",
          "width": 169
        },
        {
          "eq": "\\frac{4}{3}\\div 2=\\frac{2}{3}",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "三分之四除以二，得到三分之二。這就是平方括號裡的常數。",
          "start": 32.5,
          "reveal": 35.3,
          "width": 97,
          "img": "work/solutions/page53/02-05.png"
        },
        {
          "eq": "\\left(\\frac{2}{3}\\right)^2=\\frac{4}{9}",
          "title": "將剛才的數平方",
          "desc": "分子、分母分別平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的三分之二平方。分子和分母分別平方，得到九分之四。",
          "start": 41.3,
          "reveal": 43.4,
          "width": 93,
          "img": "work/solutions/page53/02-06.png"
        },
        {
          "eq": "x^2+\\frac{4}{3}x+\\frac{4}{9}=-\\frac{19}{9}+\\frac{4}{9}",
          "title": "等號兩邊都補上 4/9",
          "desc": "左邊加 4/9，右邊也要加 4/9，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了九分之四。為了讓等式成立，右邊也要加上九分之四。注意看，兩個紅色的數是一樣的。",
          "start": 49.9,
          "reveal": 56.4,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 52.7,
              "eq": "x^2+\\frac{4}{3}x+\\frac{4}{9}=-\\frac{19}{9}+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 加三分之二，整個括號的平方。再看右邊，負九分之十九加九分之四，得到負三分之五。",
          "start": 62.1,
          "reveal": 68.8,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 64.5,
              "eq": "(x+\\frac{2}{3})^2=-\\frac{19}{9}+\\frac{4}{9}",
              "alt": "把左邊寫成，x 加三分之二，整個括號的平方",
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
          "start": 73.8,
          "reveal": 75.8,
          "prompt": "平方會是負數嗎？",
          "alt": "任何實數平方都大於或等於零，不可能等於負三分之五。所以沒有實數解。",
          "img": "work/solutions/page53/02-09.png",
          "width": 141
        }
      ],
      "duration": 84.0,
      "video": "work/videos/page53/02.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "9x²＋12x＋19＝0"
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
          "start": 7.1,
          "reveal": 9.4,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加十八移到右邊，變成減十八。右邊就等於負十八。",
          "img": "work/solutions/page53/03-02.png",
          "width": 205
        },
        {
          "eq": "2\\left(x^2+6x\\right)=-18",
          "title": "提出 2",
          "desc": "括號展開要能還原左式。",
          "start": 14.6,
          "reveal": 17.8,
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
          "start": 23.0,
          "reveal": 25.6,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "乘二移到右邊，改成除以二。負十八除以二，得到負九。",
          "img": "work/solutions/page53/03-04.png",
          "width": 162
        },
        {
          "eq": "6\\div 2=3",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "六除以二，得到三。這就是平方括號裡的常數。",
          "start": 31.3,
          "reveal": 34.2,
          "width": 99,
          "img": "work/solutions/page53/03-05.png"
        },
        {
          "eq": "3^2=9",
          "title": "將剛才的數平方",
          "desc": "3 乘以 3，得到 9。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的三平方。三乘以三，就是九。",
          "start": 39.1,
          "reveal": 41.1,
          "width": 71,
          "img": "work/solutions/page53/03-06.png"
        },
        {
          "eq": "x^2+6x+9=-9+9",
          "title": "等號兩邊都補上 9",
          "desc": "左邊加 9，右邊也要加 9，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了九。為了讓等式成立，右邊也要加上九。注意看，兩個紅色的數是一樣的。",
          "start": 45.9,
          "reveal": 51.8,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 48.6,
              "eq": "x^2+6x+9=-9+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 加三，整個括號的平方。再看右邊，負九加九，得到零。",
          "start": 57.0,
          "reveal": 63.3,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 59.4,
              "eq": "(x+3)^2=-9+9",
              "alt": "把左邊寫成，x 加三，整個括號的平方",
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
          "start": 66.6,
          "reveal": 66.6,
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
          "start": 70.7,
          "reveal": 73.3,
          "prompt": "移過等號，符號怎麼變？",
          "alt": "加三移到右邊，變成減三。得到 x 等於負三，這是重根。",
          "img": "work/solutions/page53/03-10.png",
          "width": 88
        }
      ],
      "duration": 80.5,
      "video": "work/videos/page53/03.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "2x²＋12x＋18＝0"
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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加十五移到右邊，變成減十五。右邊就等於負十五。",
          "img": "work/solutions/page53/04-02.png",
          "width": 176
        },
        {
          "eq": "-7\\div 2=-\\frac{7}{2}",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "負七除以二，得到負二分之七。這就是平方括號裡的常數。",
          "start": 15.5,
          "reveal": 18.4,
          "width": 147,
          "img": "work/solutions/page53/04-03.png"
        },
        {
          "eq": "\\left(-\\frac{7}{2}\\right)^2=\\frac{49}{4}",
          "title": "將剛才的數平方",
          "desc": "分子、分母分別平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的負二分之七平方。分子和分母分別平方，得到四分之四十九。",
          "start": 24.0,
          "reveal": 26.1,
          "width": 125,
          "img": "work/solutions/page53/04-04.png"
        },
        {
          "eq": "x^2-7x+\\frac{49}{4}=-15+\\frac{49}{4}",
          "title": "等號兩邊都補上 49/4",
          "desc": "左邊加 49/4，右邊也要加 49/4，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了四分之四十九。為了讓等式成立，右邊也要加上四分之四十九。注意看，兩個紅色的數是一樣的。",
          "start": 33.2,
          "reveal": 39.9,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 35.9,
              "eq": "x^2-7x+\\frac{49}{4}=-15+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 減二分之七，整個括號的平方。再看右邊，右邊先通分，分母用四。負十五加四分之四十九，得到負四分之十一。",
          "start": 45.9,
          "reveal": 52.7,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 48.4,
              "eq": "(x-\\frac{7}{2})^2=-15+\\frac{49}{4}",
              "alt": "把左邊寫成，x 減二分之七，整個括號的平方",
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
          "start": 60.4,
          "reveal": 62.5,
          "prompt": "平方會是負數嗎？",
          "alt": "任何實數平方都大於或等於零，不可能等於負四分之十一。所以沒有實數解。",
          "img": "work/solutions/page53/04-07.png",
          "width": 140
        }
      ],
      "duration": 70.9,
      "video": "work/videos/page53/04.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－7x＋15＝0"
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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減二移到右邊，變成加二。右邊就等於二。",
          "img": "work/solutions/page53/05-02.png",
          "width": 132
        },
        {
          "eq": "7\\div 2=\\frac{7}{2}",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "七除以二，得到二分之七。這就是平方括號裡的常數。",
          "start": 14.9,
          "reveal": 17.8,
          "width": 97,
          "img": "work/solutions/page53/05-03.png"
        },
        {
          "eq": "\\left(\\frac{7}{2}\\right)^2=\\frac{49}{4}",
          "title": "將剛才的數平方",
          "desc": "分子、分母分別平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的二分之七平方。分子和分母分別平方，得到四分之四十九。",
          "start": 23.2,
          "reveal": 25.2,
          "width": 104,
          "img": "work/solutions/page53/05-04.png"
        },
        {
          "eq": "x^2+7x+\\frac{49}{4}=2+\\frac{49}{4}",
          "title": "等號兩邊都補上 49/4",
          "desc": "左邊加 49/4，右邊也要加 49/4，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了四分之四十九。為了讓等式成立，右邊也要加上四分之四十九。注意看，兩個紅色的數是一樣的。",
          "start": 32.1,
          "reveal": 38.9,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 34.9,
              "eq": "x^2+7x+\\frac{49}{4}=2+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 加二分之七，整個括號的平方。再看右邊，右邊先通分，分母用四。二加四分之四十九，得到四分之五十七。",
          "start": 44.9,
          "reveal": 51.6,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 47.3,
              "eq": "(x+\\frac{7}{2})^2=2+\\frac{49}{4}",
              "alt": "把左邊寫成，x 加二分之七，整個括號的平方",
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
          "start": 59.1,
          "reveal": 61.7,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是四分之五十七，取平方根時，記得寫正負號。",
          "img": "work/solutions/page53/05-07.png",
          "width": 180
        },
        {
          "eq": "x+\\frac{7}{2}=\\pm\\frac{\\sqrt{57}}{2}",
          "title": "化簡平方根",
          "desc": "分子、分母分別開根號。",
          "start": 69.4,
          "reveal": 69.4,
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
          "start": 77.9,
          "reveal": 80.2,
          "prompt": "最後，如何留下 x？",
          "alt": "加二分之七移到右邊，變成減二分之七。得到 x 等於負二分之七，正負二分之根號五十七。",
          "img": "work/solutions/page53/05-09.png",
          "width": 166
        },
        {
          "eq": "x=\\frac{-7\\pm\\sqrt{57}}{2}",
          "title": "整理成同分母",
          "desc": "分母相同，分子合在一起寫。",
          "start": 88.3,
          "reveal": 88.3,
          "prompt": "",
          "alt": "現在分母都是二，把分子合在一起，記得保留正負號。",
          "img": "work/solutions/page53/05-10.png",
          "width": 138
        }
      ],
      "duration": 94.6,
      "video": "work/videos/page53/05.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²＋7x－2＝0"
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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減三百九十一移到右邊，變成加三百九十一。右邊就等於三百九十一。",
          "img": "work/solutions/page53/06-02.png",
          "width": 161
        },
        {
          "eq": "-6\\div 2=-3",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "負六除以二，得到負三。這就是平方括號裡的常數。",
          "start": 16.7,
          "reveal": 19.6,
          "width": 149,
          "img": "work/solutions/page53/06-03.png"
        },
        {
          "eq": "\\left(-3\\right)^2=9",
          "title": "將剛才的數平方",
          "desc": "負號也要放進括號裡平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的負三平方。負數乘以負數是正數，所以得到九。",
          "start": 24.8,
          "reveal": 26.8,
          "width": 112,
          "img": "work/solutions/page53/06-04.png"
        },
        {
          "eq": "x^2-6x+9=391+9",
          "title": "等號兩邊都補上 9",
          "desc": "左邊加 9，右邊也要加 9，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了九。為了讓等式成立，右邊也要加上九。注意看，兩個紅色的數是一樣的。",
          "start": 33.0,
          "reveal": 38.9,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 35.7,
              "eq": "x^2-6x+9=391+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 減三，整個括號的平方。再看右邊，三百九十一加九，得到四百。",
          "start": 44.1,
          "reveal": 50.4,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 46.5,
              "eq": "(x-3)^2=391+9",
              "alt": "把左邊寫成，x 減三，整個括號的平方",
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
          "start": 54.3,
          "reveal": 56.9,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是四百，取平方根時，記得寫正負號。",
          "img": "work/solutions/page53/06-07.png",
          "width": 203
        },
        {
          "eq": "x-3=\\pm20",
          "title": "化簡平方根",
          "desc": "找出平方後等於右式的數。",
          "start": 63.9,
          "reveal": 63.9,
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
          "start": 68.6,
          "reveal": 70.9,
          "prompt": "最後，如何留下 x？",
          "alt": "減三移到右邊，變成加三。得到 x 等於三，正負二十。",
          "img": "work/solutions/page53/06-09.png",
          "width": 120
        },
        {
          "eq": "x=23\\quad,\\quad x=-17",
          "title": "分別算加和減",
          "desc": "兩種情況各得到一個解。",
          "start": 76.6,
          "reveal": 76.6,
          "prompt": "",
          "alt": "三加二十，是二十三。三減二十，是負十七。",
          "img": "work/solutions/page53/06-10.png",
          "width": 235
        }
      ],
      "duration": 83.3,
      "video": "work/videos/page53/06.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－6x－391＝0"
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
          "start": 7.2,
          "reveal": 9.5,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減三移到右邊，變成加三。右邊就等於三。",
          "img": "work/solutions/page53/07-02.png",
          "width": 164
        },
        {
          "eq": "-4\\left(x^2-2x\\right)=3",
          "title": "提出 －4",
          "desc": "括號展開要能還原左式。",
          "start": 14.2,
          "reveal": 17.4,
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
          "start": 22.7,
          "reveal": 25.3,
          "prompt": "移過等號，運算怎麼變？",
          "alt": "乘負四移到右邊，改成除以負四。三除以負四，得到負四分之三。",
          "img": "work/solutions/page53/07-04.png",
          "width": 159
        },
        {
          "eq": "-2\\div 2=-1",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "負二除以二，得到負一。這就是平方括號裡的常數。",
          "start": 31.8,
          "reveal": 34.7,
          "width": 148,
          "img": "work/solutions/page53/07-05.png"
        },
        {
          "eq": "\\left(-1\\right)^2=1",
          "title": "將剛才的數平方",
          "desc": "負號也要放進括號裡平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的負一平方。負數乘以負數是正數，所以得到一。",
          "start": 39.8,
          "reveal": 41.9,
          "width": 110,
          "img": "work/solutions/page53/07-06.png"
        },
        {
          "eq": "x^2-2x+1=-\\frac{3}{4}+1",
          "title": "等號兩邊都補上 1",
          "desc": "左邊加 1，右邊也要加 1，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了一。為了讓等式成立，右邊也要加上一。注意看，兩個紅色的數是一樣的。",
          "start": 47.9,
          "reveal": 53.8,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 50.7,
              "eq": "x^2-2x+1=-\\frac{3}{4}+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 減一，整個括號的平方。再看右邊，右邊先通分，分母用四。負四分之三加一，得到四分之一。",
          "start": 59.0,
          "reveal": 65.3,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 61.5,
              "eq": "(x-1)^2=-\\frac{3}{4}+1",
              "alt": "把左邊寫成，x 減一，整個括號的平方",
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
          "start": 72.3,
          "reveal": 74.8,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是四分之一，取平方根時，記得寫正負號。",
          "img": "work/solutions/page53/07-09.png",
          "width": 170
        },
        {
          "eq": "x-1=\\pm\\frac{1}{2}",
          "title": "化簡平方根",
          "desc": "分子、分母分別開根號。",
          "start": 82.2,
          "reveal": 82.2,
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
          "start": 87.7,
          "reveal": 90.1,
          "prompt": "最後，如何留下 x？",
          "alt": "減一移到右邊，變成加一。得到 x 等於一，正負二分之一。",
          "img": "work/solutions/page53/07-11.png",
          "width": 101
        },
        {
          "eq": "x=\\frac{3}{2}\\quad,\\quad x=\\frac{1}{2}",
          "title": "分別算加和減",
          "desc": "兩種情況各得到一個解。",
          "start": 95.8,
          "reveal": 95.8,
          "prompt": "",
          "alt": "一加二分之一，是二分之三。一減二分之一，是二分之一。",
          "img": "work/solutions/page53/07-12.png",
          "width": 170
        }
      ],
      "duration": 103.1,
      "video": "work/videos/page53/07.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "－4x²＋8x－3＝0"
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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加七移到右邊，變成減七。右邊就等於負七。",
          "img": "work/solutions/page53/08-02.png",
          "width": 161
        },
        {
          "eq": "-5\\div 2=-\\frac{5}{2}",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "負五除以二，得到負二分之五。這就是平方括號裡的常數。",
          "start": 15.2,
          "reveal": 18.0,
          "width": 147,
          "img": "work/solutions/page53/08-03.png"
        },
        {
          "eq": "\\left(-\\frac{5}{2}\\right)^2=\\frac{25}{4}",
          "title": "將剛才的數平方",
          "desc": "分子、分母分別平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的負二分之五平方。分子和分母分別平方，得到四分之二十五。",
          "start": 23.6,
          "reveal": 25.6,
          "width": 125,
          "img": "work/solutions/page53/08-04.png"
        },
        {
          "eq": "x^2-5x+\\frac{25}{4}=-7+\\frac{25}{4}",
          "title": "等號兩邊都補上 25/4",
          "desc": "左邊加 25/4，右邊也要加 25/4，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了四分之二十五。為了讓等式成立，右邊也要加上四分之二十五。注意看，兩個紅色的數是一樣的。",
          "start": 32.7,
          "reveal": 39.4,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 35.4,
              "eq": "x^2-5x+\\frac{25}{4}=-7+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 減二分之五，整個括號的平方。再看右邊，右邊先通分，分母用四。負七加四分之二十五，得到負四分之三。",
          "start": 45.4,
          "reveal": 52.2,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 47.9,
              "eq": "(x-\\frac{5}{2})^2=-7+\\frac{25}{4}",
              "alt": "把左邊寫成，x 減二分之五，整個括號的平方",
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
          "start": 59.7,
          "reveal": 61.7,
          "prompt": "平方會是負數嗎？",
          "alt": "任何實數平方都大於或等於零，不可能等於負四分之三。所以沒有實數解。",
          "img": "work/solutions/page53/08-07.png",
          "width": 141
        }
      ],
      "duration": 69.9,
      "video": "work/videos/page53/08.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－5x＋7＝0"
    }
  ]
};
