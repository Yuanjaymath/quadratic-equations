lessons[51] = {
  "title": "配方法解方程式",
  "tip": "一次項係數取一半再平方。等號兩邊補上同一個數，左邊就能寫成完全平方。",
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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減七移到右邊，變成加七。右邊就等於七。",
          "img": "work/solutions/page51/01-02.png",
          "width": 131
        },
        {
          "eq": "-4\\div 2=-2",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "負四除以二，得到負二。這就是平方括號裡的常數。",
          "start": 15.0,
          "reveal": 17.9,
          "width": 150,
          "img": "work/solutions/page51/01-03.png"
        },
        {
          "eq": "\\left(-2\\right)^2=4",
          "title": "將剛才的數平方",
          "desc": "負號也要放進括號裡平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的負二平方。負數乘以負數是正數，所以得到四。",
          "start": 23.1,
          "reveal": 25.1,
          "width": 113,
          "img": "work/solutions/page51/01-04.png"
        },
        {
          "eq": "x^2-4x+4=7+4",
          "title": "等號兩邊都補上 4",
          "desc": "左邊加 4，右邊也要加 4，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了四。為了讓等式成立，右邊也要加上四。注意看，兩個紅色的數是一樣的。",
          "start": 31.3,
          "reveal": 37.3,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 34.1,
              "eq": "x^2-4x+4=7+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 減二，整個括號的平方。再看右邊，七加四，得到十一。",
          "start": 42.6,
          "reveal": 48.8,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 45.0,
              "eq": "(x-2)^2=7+4",
              "alt": "把左邊寫成，x 減二，整個括號的平方",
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
          "start": 52.2,
          "reveal": 54.7,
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
          "start": 61.7,
          "reveal": 64.0,
          "prompt": "最後，如何留下 x？",
          "alt": "減二移到右邊，變成加二。得到 x 等於二，正負根號十一。",
          "img": "work/solutions/page51/01-08.png",
          "width": 157
        }
      ],
      "duration": 71.4,
      "video": "work/videos/page51/01.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－4x－7＝0"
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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減一移到右邊，變成加一。右邊就等於一。",
          "img": "work/solutions/page51/02-02.png",
          "width": 145
        },
        {
          "eq": "10\\div 2=5",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "十除以二，得到五。這就是平方括號裡的常數。",
          "start": 14.8,
          "reveal": 17.7,
          "width": 112,
          "img": "work/solutions/page51/02-03.png"
        },
        {
          "eq": "5^2=25",
          "title": "將剛才的數平方",
          "desc": "5 乘以 5，得到 25。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的五平方。五乘以五，就是二十五。",
          "start": 22.6,
          "reveal": 24.6,
          "width": 86,
          "img": "work/solutions/page51/02-04.png"
        },
        {
          "eq": "x^2+10x+25=1+25",
          "title": "等號兩邊都補上 25",
          "desc": "左邊加 25，右邊也要加 25，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了二十五。為了讓等式成立，右邊也要加上二十五。注意看，兩個紅色的數是一樣的。",
          "start": 29.5,
          "reveal": 35.7,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 32.2,
              "eq": "x^2+10x+25=1+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 加五，整個括號的平方。再看右邊，一加二十五，得到二十六。",
          "start": 41.1,
          "reveal": 47.4,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 43.6,
              "eq": "(x+5)^2=1+25",
              "alt": "把左邊寫成，x 加五，整個括號的平方",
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
          "start": 51.1,
          "reveal": 53.6,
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
          "start": 60.9,
          "reveal": 63.2,
          "prompt": "最後，如何留下 x？",
          "alt": "加五移到右邊，變成減五。得到 x 等於負五，正負根號二十六。",
          "img": "work/solutions/page51/02-08.png",
          "width": 187
        }
      ],
      "duration": 70.8,
      "video": "work/videos/page51/02.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²＋10x－1＝0"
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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "加九移到右邊，變成減九。右邊就等於負九。",
          "img": "work/solutions/page51/03-02.png",
          "width": 162
        },
        {
          "eq": "8\\div 2=4",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "八除以二，得到四。這就是平方括號裡的常數。",
          "start": 15.1,
          "reveal": 17.9,
          "width": 100,
          "img": "work/solutions/page51/03-03.png"
        },
        {
          "eq": "4^2=16",
          "title": "將剛才的數平方",
          "desc": "4 乘以 4，得到 16。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的四平方。四乘以四，就是十六。",
          "start": 22.8,
          "reveal": 24.9,
          "width": 88,
          "img": "work/solutions/page51/03-04.png"
        },
        {
          "eq": "x^2+8x+16=-9+16",
          "title": "等號兩邊都補上 16",
          "desc": "左邊加 16，右邊也要加 16，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了十六。為了讓等式成立，右邊也要加上十六。注意看，兩個紅色的數是一樣的。",
          "start": 29.9,
          "reveal": 36.0,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 32.6,
              "eq": "x^2+8x+16=-9+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 加四，整個括號的平方。再看右邊，負九加十六，得到七。",
          "start": 41.4,
          "reveal": 47.7,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 43.9,
              "eq": "(x+4)^2=-9+16",
              "alt": "把左邊寫成，x 加四，整個括號的平方",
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
          "start": 51.1,
          "reveal": 53.7,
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
          "start": 60.6,
          "reveal": 62.9,
          "prompt": "最後，如何留下 x？",
          "alt": "加四移到右邊，變成減四。得到 x 等於負四，正負根號七。",
          "img": "work/solutions/page51/03-08.png",
          "width": 172
        }
      ],
      "duration": 70.4,
      "video": "work/videos/page51/03.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²＋8x＋9＝0"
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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減六移到右邊，變成加六。右邊就等於六。",
          "img": "work/solutions/page51/04-02.png",
          "width": 132
        },
        {
          "eq": "-6\\div 2=-3",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "負六除以二，得到負三。這就是平方括號裡的常數。",
          "start": 15.0,
          "reveal": 17.9,
          "width": 149,
          "img": "work/solutions/page51/04-03.png"
        },
        {
          "eq": "\\left(-3\\right)^2=9",
          "title": "將剛才的數平方",
          "desc": "負號也要放進括號裡平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的負三平方。負數乘以負數是正數，所以得到九。",
          "start": 23.0,
          "reveal": 25.1,
          "width": 112,
          "img": "work/solutions/page51/04-04.png"
        },
        {
          "eq": "x^2-6x+9=6+9",
          "title": "等號兩邊都補上 9",
          "desc": "左邊加 9，右邊也要加 9，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了九。為了讓等式成立，右邊也要加上九。注意看，兩個紅色的數是一樣的。",
          "start": 31.2,
          "reveal": 37.2,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 34.0,
              "eq": "x^2-6x+9=6+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 減三，整個括號的平方。再看右邊，六加九，得到十五。",
          "start": 42.4,
          "reveal": 48.7,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 44.8,
              "eq": "(x-3)^2=6+9",
              "alt": "把左邊寫成，x 減三，整個括號的平方",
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
          "start": 52.0,
          "reveal": 54.6,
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
          "start": 61.6,
          "reveal": 63.9,
          "prompt": "最後，如何留下 x？",
          "alt": "減三移到右邊，變成加三。得到 x 等於三，正負根號十五。",
          "img": "work/solutions/page51/04-08.png",
          "width": 157
        }
      ],
      "duration": 71.3,
      "video": "work/videos/page51/04.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－6x－6＝0"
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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減五百八十九移到右邊，變成加五百八十九。右邊就等於五百八十九。",
          "img": "work/solutions/page51/05-02.png",
          "width": 178
        },
        {
          "eq": "-12\\div 2=-6",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "負十二除以二，得到負六。這就是平方括號裡的常數。",
          "start": 16.8,
          "reveal": 19.7,
          "width": 166,
          "img": "work/solutions/page51/05-03.png"
        },
        {
          "eq": "\\left(-6\\right)^2=36",
          "title": "將剛才的數平方",
          "desc": "負號也要放進括號裡平方。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的負六平方。負數乘以負數是正數，所以得到三十六。",
          "start": 25.0,
          "reveal": 27.1,
          "width": 128,
          "img": "work/solutions/page51/05-04.png"
        },
        {
          "eq": "x^2-12x+36=589+36",
          "title": "等號兩邊都補上 36",
          "desc": "左邊加 36，右邊也要加 36，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了三十六。為了讓等式成立，右邊也要加上三十六。注意看，兩個紅色的數是一樣的。",
          "start": 33.6,
          "reveal": 39.9,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 36.3,
              "eq": "x^2-12x+36=589+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 減六，整個括號的平方。再看右邊，五百八十九加三十六，得到六百二十五。",
          "start": 45.5,
          "reveal": 51.8,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 47.9,
              "eq": "(x-6)^2=589+36",
              "alt": "把左邊寫成，x 減六，整個括號的平方",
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
          "start": 56.3,
          "reveal": 58.9,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是六百二十五，取平方根時，記得寫正負號。",
          "img": "work/solutions/page51/05-07.png",
          "width": 203
        },
        {
          "eq": "x-6=\\pm25",
          "title": "化簡平方根",
          "desc": "找出平方後等於右式的數。",
          "start": 66.4,
          "reveal": 66.4,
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
          "start": 71.8,
          "reveal": 74.1,
          "prompt": "最後，如何留下 x？",
          "alt": "減六移到右邊，變成加六。得到 x 等於六，正負二十五。",
          "img": "work/solutions/page51/05-09.png",
          "width": 119
        },
        {
          "eq": "x=31\\quad,\\quad x=-19",
          "title": "分別算加和減",
          "desc": "兩種情況各得到一個解。",
          "start": 79.8,
          "reveal": 79.8,
          "prompt": "",
          "alt": "六加二十五，是三十一。六減二十五，是負十九。",
          "img": "work/solutions/page51/05-10.png",
          "width": 235
        }
      ],
      "duration": 86.5,
      "video": "work/videos/page51/05.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²－12x－589＝0"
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
          "start": 8.0,
          "reveal": 10.3,
          "prompt": "先把常數項移到哪裡？",
          "alt": "減三百二十三移到右邊，變成加三百二十三。右邊就等於三百二十三。",
          "img": "work/solutions/page51/06-02.png",
          "width": 162
        },
        {
          "eq": "2\\div 2=1",
          "title": "一次項係數取一半",
          "desc": "連同正負號一起除以 2。",
          "prompt": "先看一次項，係數是多少？",
          "alt": "二除以二，得到一。這就是平方括號裡的常數。",
          "start": 17.0,
          "reveal": 19.9,
          "width": 98,
          "img": "work/solutions/page51/06-03.png"
        },
        {
          "eq": "1^2=1",
          "title": "將剛才的數平方",
          "desc": "1 乘以 1，得到 1。",
          "prompt": "要補的數是多少呢？",
          "alt": "把剛剛算出來的一平方。一乘以一，就是一。",
          "start": 24.7,
          "reveal": 26.8,
          "width": 67,
          "img": "work/solutions/page51/06-04.png"
        },
        {
          "eq": "x^2+2x+1=323+1",
          "title": "等號兩邊都補上 1",
          "desc": "左邊加 1，右邊也要加 1，等式才會成立。",
          "prompt": "左邊補上這個數，右邊呢？",
          "alt": "左邊多加了一。為了讓等式成立，右邊也要加上一。注意看，兩個紅色的數是一樣的。",
          "start": 31.3,
          "reveal": 37.2,
          "extra": [
            {
              "title": "左邊先補上平方數",
              "desc": "想一想，右邊該加多少？",
              "start": 34.0,
              "eq": "x^2+2x+1=323+?",
              "alt": "右邊該加多少？",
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
          "alt": "把左邊寫成，x 加一，整個括號的平方。再看右邊，三百二十三加一，得到三百二十四。",
          "start": 42.4,
          "reveal": 48.6,
          "extra": [
            {
              "title": "左邊寫成括號的平方",
              "desc": "括號裡用一次項係數的一半。",
              "start": 44.8,
              "eq": "(x+1)^2=323+1",
              "alt": "把左邊寫成，x 加一，整個括號的平方",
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
          "start": 53.0,
          "reveal": 55.6,
          "prompt": "平方解開，有幾種可能？",
          "alt": "先把括號當成一個數。這個數的平方是三百二十四，取平方根時，記得寫正負號。",
          "img": "work/solutions/page51/06-07.png",
          "width": 203
        },
        {
          "eq": "x+1=\\pm18",
          "title": "化簡平方根",
          "desc": "找出平方後等於右式的數。",
          "start": 63.1,
          "reveal": 63.1,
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
          "start": 68.3,
          "reveal": 70.6,
          "prompt": "最後，如何留下 x？",
          "alt": "加一移到右邊，變成減一。得到 x 等於負一，正負十八。",
          "img": "work/solutions/page51/06-09.png",
          "width": 149
        },
        {
          "eq": "x=17\\quad,\\quad x=-19",
          "title": "分別算加和減",
          "desc": "兩種情況各得到一個解。",
          "start": 76.3,
          "reveal": 76.3,
          "prompt": "",
          "alt": "負一加十八，是十七。負一減十八，是負十九。",
          "img": "work/solutions/page51/06-10.png",
          "width": 235
        }
      ],
      "duration": 82.8,
      "video": "work/videos/page51/06.mp4",
      "instruction": "解下列一元二次方程式。",
      "problem": "x²＋2x－323＝0"
    }
  ]
};
