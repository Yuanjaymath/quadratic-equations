lessons[47] = {
  "title": "化簡係數與求另一解",
  "tip": "有分母時，整個方程式同乘公分母。已知一解時，先代入求出係數，再回到原式找另一解。",
  "units": [
    {
      "q": "work/questions/page47/01.png",
      "w": 211,
      "name": "類題 5（1）",
      "problem": "(5/3)x²−(8/3)x−7＝0",
      "instruction": "解下列一元二次方程式。",
      "steps": [
        {
          "eq": "\\frac{5}{3}x^2-\\frac{8}{3}x-7=0",
          "title": "找出公分母",
          "desc": "每一項都要乘以 3。",
          "alt": "前兩項的分母都是三。用三當公分母。",
          "prompt": "",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page47/01-01.png",
          "width": 170
        },
        {
          "eq": "3(\\frac{5}{3}x^2-\\frac{8}{3}x-7)=3\\times0",
          "title": "兩邊同乘公分母",
          "desc": "整個左式都要乘，右邊仍是零。",
          "alt": "等號兩邊同乘三。右邊的零乘以三，仍然是零。",
          "prompt": "沒有分母的項也要乘嗎？",
          "start": 4.14,
          "reveal": 6.47,
          "img": "work/solutions/page47/01-02.png",
          "width": 240
        },
        {
          "eq": "3\\cdot\\frac{5}{3}=5,\\quad3\\cdot\\frac{8}{3}=8",
          "title": "逐項約分",
          "desc": "常數項也要乘，負七乘以 3 得負二十一。",
          "alt": "三分之五乘以三得到五，三分之八乘以三得到八。負七也要乘以三，得到負二十一。",
          "prompt": "",
          "start": 11.42,
          "reveal": 11.42,
          "img": "work/solutions/page47/01-03.png",
          "width": 196
        },
        {
          "eq": "5x^2-8x-21=0",
          "title": "檢查要分解的三項",
          "desc": "先拆二次項和常數項，再核對一次項。",
          "alt": "要用十字交乘法。先找出能乘出首項和常數項的兩組因數。",
          "prompt": "",
          "start": 19.08,
          "reveal": 19.08,
          "img": "work/solutions/page47/01-04.png",
          "width": 185
        },
        {
          "eq": "x\\cdot 5x=5x^2",
          "title": "拆開二次項",
          "desc": "兩個一次項的乘積要等於首項。",
          "alt": "把首項拆成 x乘以五 x。",
          "prompt": "",
          "start": 25.05,
          "reveal": 25.05,
          "img": "work/solutions/page47/01-05.png",
          "width": 120
        },
        {
          "eq": "(-3)\\times (7)=-21",
          "title": "試選兩個常數",
          "desc": "常數的乘積要和原式末項相同。",
          "alt": "試試看負三和七，乘起來是負二十一。接著要檢查位置對不對。",
          "prompt": "",
          "start": 27.65,
          "reveal": 27.65,
          "img": "work/solutions/page47/01-06.png",
          "width": 189
        },
        {
          "eq": "x(7)=7x,\\quad 5x(-3)=-15x",
          "title": "沿兩條斜線交叉相乘",
          "desc": "每個含 x 的項乘上另一列的常數。",
          "alt": " x乘以七是七 x。五 x乘以負三是負十五 x。",
          "prompt": "交叉相乘會得到哪兩項？",
          "start": 34.03,
          "reveal": 36.52,
          "img": "work/solutions/page47/01-07.png",
          "width": 360
        },
        {
          "eq": "7x-15x=-8x",
          "title": "核對一次項",
          "desc": "交叉乘積相加，恰好等於原式一次項。",
          "alt": "把兩個交叉乘積相加，得到負八 x，和原來的一次項相同。",
          "prompt": "",
          "start": 41.39,
          "reveal": 41.39,
          "img": "work/solutions/page47/01-08.png",
          "width": 171
        },
        {
          "eq": "(x-3)(5x+7)=0",
          "title": "寫成兩個因式的乘積",
          "desc": "每一橫列各組成一個括號。",
          "alt": "把同一橫列寫進同一個括號。第一個括號是 x減三，第二個是五 x加七。",
          "prompt": "",
          "start": 46.47,
          "reveal": 46.47,
          "img": "work/solutions/page47/01-09.png",
          "width": 196
        },
        {
          "eq": "x-3=0\\quad\\mathrm{or}\\quad 5x+7=0",
          "title": "令兩個因式各等於零",
          "desc": "乘積為 0，至少有一個因式為 0。",
          "alt": "只要其中一個因式是零，乘積就是零。所以把兩種可能分開來算。",
          "prompt": "哪一個因式可能是零呢？",
          "start": 53.18,
          "reveal": 55.59,
          "img": "work/solutions/page47/01-10.png",
          "width": 261
        },
        {
          "eq": "x=3",
          "title": "第一個因式移項",
          "desc": "減 3 移到右邊變成加 3。",
          "alt": "看第一個因式。減三移到右邊，變成加三。得到 x 等於三。",
          "prompt": "",
          "cue": "－3 → ＋3",
          "start": 61.79,
          "reveal": 61.79,
          "img": "work/solutions/page47/01-11.png",
          "width": 55
        },
        {
          "eq": "5x=-7",
          "title": "第二個因式移項",
          "desc": "加 7 移到右邊變成減 7。",
          "alt": "看第二個因式。加七移到右邊，變成減七。",
          "prompt": "",
          "cue": "＋7 → －7",
          "start": 68.22,
          "reveal": 68.22,
          "img": "work/solutions/page47/01-12.png",
          "width": 94
        },
        {
          "eq": "x=-7\\div 5=-\\frac{7}{5}",
          "title": "除以係數 5",
          "desc": "等號兩邊同除以 5，留下 x。",
          "alt": "兩邊同除以五，得到 x 等於負五分之七。",
          "prompt": "",
          "start": 72.85,
          "reveal": 72.85,
          "img": "work/solutions/page47/01-13.png",
          "width": 182
        },
        {
          "eq": "x=3\\quad\\mathrm{or}\\quad x=-\\frac{7}{5}",
          "title": "寫出兩個解",
          "desc": "任一解都能讓原方程式成立。",
          "alt": "整理兩種情況，答案是 x 等於三，或是 x 等於負五分之七。",
          "prompt": "",
          "start": 76.51,
          "reveal": 76.51,
          "img": "work/solutions/page47/01-14.png",
          "width": 193
        }
      ],
      "orig": "work/questions/page47/01-full.png",
      "ow": 266,
      "video": "work/videos/page47/01.mp4",
      "duration": 82.07
    },
    {
      "q": "work/questions/page47/02.png",
      "w": 211,
      "name": "類題 5（2）",
      "problem": "3x²−33x＋84＝0",
      "instruction": "解下列一元二次方程式。",
      "steps": [
        {
          "eq": "3x^2-33x+84=0",
          "title": "找共同因數",
          "desc": "所有係數都可以被 3 整除。",
          "alt": "先觀察三個係數。它們都可以被三整除，所以可以先把數字變小。",
          "prompt": "",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page47/02-01.png",
          "width": 198
        },
        {
          "eq": "(3x^2-33x+84)\\div 3=0\\div 3",
          "title": "兩邊同除以 3",
          "desc": "每一項都要除，正負號不變。",
          "alt": "等號兩邊同除以三。左邊三項的係數依序變成一、負十一、二十八，右邊仍然是零。",
          "prompt": "",
          "start": 6.05,
          "reveal": 6.05,
          "img": "work/solutions/page47/02-02.png",
          "width": 290
        },
        {
          "eq": "x^2-11x+28=0",
          "title": "檢查要分解的三項",
          "desc": "先拆二次項和常數項，再核對一次項。",
          "alt": "要用十字交乘法。先找出能乘出首項和常數項的兩組因數。",
          "prompt": "",
          "start": 13.89,
          "reveal": 13.89,
          "img": "work/solutions/page47/02-03.png",
          "width": 185
        },
        {
          "eq": "x\\cdot x=x^2",
          "title": "拆開二次項",
          "desc": "兩個一次項的乘積要等於首項。",
          "alt": "把首項拆成 x乘以 x。",
          "prompt": "",
          "start": 19.86,
          "reveal": 19.86,
          "img": "work/solutions/page47/02-04.png",
          "width": 93
        },
        {
          "eq": "(-4)\\times (-7)=28",
          "title": "試選兩個常數",
          "desc": "常數的乘積要和原式末項相同。",
          "alt": "試試看負四和負七，乘起來是二十八。接著要檢查位置對不對。",
          "prompt": "",
          "start": 22.27,
          "reveal": 22.27,
          "img": "work/solutions/page47/02-05.png",
          "width": 181
        },
        {
          "eq": "x(-7)=-7x,\\quad x(-4)=-4x",
          "title": "沿兩條斜線交叉相乘",
          "desc": "每個含 x 的項乘上另一列的常數。",
          "alt": " x乘以負七是負七 x。 x乘以負四是負四 x。",
          "prompt": "交叉相乘會得到哪兩項？",
          "start": 28.68,
          "reveal": 31.17,
          "img": "work/solutions/page47/02-06.png",
          "width": 360
        },
        {
          "eq": "-7x-4x=-11x",
          "title": "核對一次項",
          "desc": "交叉乘積相加，恰好等於原式一次項。",
          "alt": "把兩個交叉乘積相加，得到負十一 x，和原來的一次項相同。",
          "prompt": "",
          "start": 36.09,
          "reveal": 36.09,
          "img": "work/solutions/page47/02-07.png",
          "width": 190
        },
        {
          "eq": "(x-4)(x-7)=0",
          "title": "寫成兩個因式的乘積",
          "desc": "每一橫列各組成一個括號。",
          "alt": "把同一橫列寫進同一個括號。第一個括號是 x減四，第二個是 x減七。",
          "prompt": "",
          "start": 41.29,
          "reveal": 41.29,
          "img": "work/solutions/page47/02-08.png",
          "width": 182
        },
        {
          "eq": "x-4=0\\quad\\mathrm{or}\\quad x-7=0",
          "title": "令兩個因式各等於零",
          "desc": "乘積為 0，至少有一個因式為 0。",
          "alt": "只要其中一個因式是零，乘積就是零。所以把兩種可能分開來算。",
          "prompt": "哪一個因式可能是零呢？",
          "start": 47.93,
          "reveal": 50.34,
          "img": "work/solutions/page47/02-09.png",
          "width": 247
        },
        {
          "eq": "x=4",
          "title": "第一個因式移項",
          "desc": "減 4 移到右邊變成加 4。",
          "alt": "看第一個因式。減四移到右邊，變成加四。得到 x 等於四。",
          "prompt": "",
          "cue": "－4 → ＋4",
          "start": 56.54,
          "reveal": 56.54,
          "img": "work/solutions/page47/02-10.png",
          "width": 55
        },
        {
          "eq": "x=7",
          "title": "第二個因式移項",
          "desc": "減 7 移到右邊變成加 7。",
          "alt": "看第二個因式。減七移到右邊，變成加七。得到 x 等於七。",
          "prompt": "",
          "cue": "－7 → ＋7",
          "start": 62.99,
          "reveal": 62.99,
          "img": "work/solutions/page47/02-11.png",
          "width": 55
        },
        {
          "eq": "x=4\\quad\\mathrm{or}\\quad x=7",
          "title": "寫出兩個解",
          "desc": "任一解都能讓原方程式成立。",
          "alt": "整理兩種情況，答案是 x 等於四，或是 x 等於七。",
          "prompt": "",
          "start": 69.47,
          "reveal": 69.47,
          "img": "work/solutions/page47/02-12.png",
          "width": 168
        }
      ],
      "orig": "work/questions/page47/02-full.png",
      "ow": 266,
      "video": "work/videos/page47/02.mp4",
      "duration": 74.486
    },
    {
      "q": "work/questions/page47/03.png",
      "w": 211,
      "name": "熟練 5（1）",
      "problem": "(3/4)x²＋4x−3＝0",
      "instruction": "解下列一元二次方程式。",
      "steps": [
        {
          "eq": "\\frac{3}{4}x^2+4x-3=0",
          "title": "找出公分母",
          "desc": "每一項都要乘以 4。",
          "alt": "第一項的係數是四分之三，可以同乘四來消去分母。",
          "prompt": "",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page47/03-01.png",
          "width": 171
        },
        {
          "eq": "4(\\frac{3}{4}x^2+4x-3)=4\\times0",
          "title": "兩邊同乘公分母",
          "desc": "整個左式都要乘，右邊仍是零。",
          "alt": "等號兩邊同乘四。右邊的零乘以四，仍然是零。",
          "prompt": "沒有分母的項也要乘嗎？",
          "start": 4.5,
          "reveal": 6.84,
          "img": "work/solutions/page47/03-02.png",
          "width": 241
        },
        {
          "eq": "4\\cdot\\frac{3}{4}=3,\\quad4\\cdot4x=16x",
          "title": "逐項約分",
          "desc": "常數項負三乘以 4 得負十二。",
          "alt": "四分之三乘以四得到三。四 x 乘以四得到十六 x，負三乘以四得到負十二。",
          "prompt": "",
          "start": 11.85,
          "reveal": 11.85,
          "img": "work/solutions/page47/03-03.png",
          "width": 234
        },
        {
          "eq": "3x^2+16x-12=0",
          "title": "檢查要分解的三項",
          "desc": "先拆二次項和常數項，再核對一次項。",
          "alt": "要用十字交乘法。先找出能乘出首項和常數項的兩組因數。",
          "prompt": "",
          "start": 18.83,
          "reveal": 18.83,
          "img": "work/solutions/page47/03-04.png",
          "width": 198
        },
        {
          "eq": "x\\cdot 3x=3x^2",
          "title": "拆開二次項",
          "desc": "兩個一次項的乘積要等於首項。",
          "alt": "把首項拆成 x乘以三 x。",
          "prompt": "",
          "start": 24.8,
          "reveal": 24.8,
          "img": "work/solutions/page47/03-05.png",
          "width": 120
        },
        {
          "eq": "(6)\\times (-2)=-12",
          "title": "試選兩個常數",
          "desc": "常數的乘積要和原式末項相同。",
          "alt": "試試看六和負二，乘起來是負十二。接著要檢查位置對不對。",
          "prompt": "",
          "start": 27.37,
          "reveal": 27.37,
          "img": "work/solutions/page47/03-06.png",
          "width": 189
        },
        {
          "eq": "x(-2)=-2x,\\quad 3x(6)=18x",
          "title": "沿兩條斜線交叉相乘",
          "desc": "每個含 x 的項乘上另一列的常數。",
          "alt": " x乘以負二是負二 x。三 x乘以六是十八 x。",
          "prompt": "交叉相乘會得到哪兩項？",
          "start": 33.6,
          "reveal": 36.09,
          "img": "work/solutions/page47/03-07.png",
          "width": 360
        },
        {
          "eq": "-2x+18x=16x",
          "title": "核對一次項",
          "desc": "交叉乘積相加，恰好等於原式一次項。",
          "alt": "把兩個交叉乘積相加，得到十六 x，和原來的一次項相同。",
          "prompt": "",
          "start": 40.93,
          "reveal": 40.93,
          "img": "work/solutions/page47/03-08.png",
          "width": 178
        },
        {
          "eq": "(x+6)(3x-2)=0",
          "title": "寫成兩個因式的乘積",
          "desc": "每一橫列各組成一個括號。",
          "alt": "把同一橫列寫進同一個括號。第一個括號是 x加六，第二個是三 x減二。",
          "prompt": "",
          "start": 46.05,
          "reveal": 46.05,
          "img": "work/solutions/page47/03-09.png",
          "width": 196
        },
        {
          "eq": "x+6=0\\quad\\mathrm{or}\\quad 3x-2=0",
          "title": "令兩個因式各等於零",
          "desc": "乘積為 0，至少有一個因式為 0。",
          "alt": "只要其中一個因式是零，乘積就是零。所以把兩種可能分開來算。",
          "prompt": "哪一個因式可能是零呢？",
          "start": 52.79,
          "reveal": 55.2,
          "img": "work/solutions/page47/03-10.png",
          "width": 261
        },
        {
          "eq": "x=-6",
          "title": "第一個因式移項",
          "desc": "加 6 移到右邊變成減 6。",
          "alt": "看第一個因式。加六移到右邊，變成減六。得到 x 等於負六。",
          "prompt": "",
          "cue": "＋6 → －6",
          "start": 61.4,
          "reveal": 61.4,
          "img": "work/solutions/page47/03-11.png",
          "width": 81
        },
        {
          "eq": "3x=2",
          "title": "第二個因式移項",
          "desc": "減 2 移到右邊變成加 2。",
          "alt": "看第二個因式。減二移到右邊，變成加二。",
          "prompt": "",
          "cue": "－2 → ＋2",
          "start": 67.93,
          "reveal": 67.93,
          "img": "work/solutions/page47/03-12.png",
          "width": 69
        },
        {
          "eq": "x=2\\div 3=\\frac{2}{3}",
          "title": "除以係數 3",
          "desc": "等號兩邊同除以 3，留下 x。",
          "alt": "兩邊同除以三，得到 x 等於三分之二。",
          "prompt": "",
          "start": 72.47,
          "reveal": 72.47,
          "img": "work/solutions/page47/03-13.png",
          "width": 130
        },
        {
          "eq": "x=-6\\quad\\mathrm{or}\\quad x=\\frac{2}{3}",
          "title": "寫出兩個解",
          "desc": "任一解都能讓原方程式成立。",
          "alt": "整理兩種情況，答案是 x 等於負六，或是 x 等於三分之二。",
          "prompt": "",
          "start": 76.05,
          "reveal": 76.05,
          "img": "work/solutions/page47/03-14.png",
          "width": 193
        }
      ],
      "orig": "work/questions/page47/03-full.png",
      "ow": 266,
      "video": "work/videos/page47/03.mp4",
      "duration": 81.662
    },
    {
      "q": "work/questions/page47/04.png",
      "w": 211,
      "name": "熟練 5（2）",
      "problem": "4x²＋2x−20＝0",
      "instruction": "解下列一元二次方程式。",
      "steps": [
        {
          "eq": "4x^2+2x-20=0",
          "title": "找共同因數",
          "desc": "所有係數都可以被 2 整除。",
          "alt": "先觀察三個係數。它們都可以被二整除，所以可以先把數字變小。",
          "prompt": "",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page47/04-01.png",
          "width": 185
        },
        {
          "eq": "(4x^2+2x-20)\\div 2=0\\div 2",
          "title": "兩邊同除以 2",
          "desc": "每一項都要除，正負號不變。",
          "alt": "等號兩邊同除以二。左邊三項的係數依序變成二、一、負十，右邊仍然是零。",
          "prompt": "",
          "start": 6.01,
          "reveal": 6.01,
          "img": "work/solutions/page47/04-02.png",
          "width": 277
        },
        {
          "eq": "2x^2+x-10=0",
          "title": "檢查要分解的三項",
          "desc": "先拆二次項和常數項，再核對一次項。",
          "alt": "要用十字交乘法。先找出能乘出首項和常數項的兩組因數。",
          "prompt": "",
          "start": 13.43,
          "reveal": 13.43,
          "img": "work/solutions/page47/04-03.png",
          "width": 171
        },
        {
          "eq": "x\\cdot 2x=2x^2",
          "title": "拆開二次項",
          "desc": "兩個一次項的乘積要等於首項。",
          "alt": "把首項拆成 x乘以二 x。",
          "prompt": "",
          "start": 19.4,
          "reveal": 19.4,
          "img": "work/solutions/page47/04-04.png",
          "width": 120
        },
        {
          "eq": "(-2)\\times (5)=-10",
          "title": "試選兩個常數",
          "desc": "常數的乘積要和原式末項相同。",
          "alt": "試試看負二和五，乘起來是負十。接著要檢查位置對不對。",
          "prompt": "",
          "start": 22.01,
          "reveal": 22.01,
          "img": "work/solutions/page47/04-05.png",
          "width": 189
        },
        {
          "eq": "x(5)=5x,\\quad 2x(-2)=-4x",
          "title": "沿兩條斜線交叉相乘",
          "desc": "每個含 x 的項乘上另一列的常數。",
          "alt": " x乘以五是五 x。二 x乘以負二是負四 x。",
          "prompt": "交叉相乘會得到哪兩項？",
          "start": 28.09,
          "reveal": 30.58,
          "img": "work/solutions/page47/04-06.png",
          "width": 360
        },
        {
          "eq": "5x-4x=x",
          "title": "核對一次項",
          "desc": "交叉乘積相加，恰好等於原式一次項。",
          "alt": "把兩個交叉乘積相加，得到 x，和原來的一次項相同。",
          "prompt": "",
          "start": 35.27,
          "reveal": 35.27,
          "img": "work/solutions/page47/04-07.png",
          "width": 119
        },
        {
          "eq": "(x-2)(2x+5)=0",
          "title": "寫成兩個因式的乘積",
          "desc": "每一橫列各組成一個括號。",
          "alt": "把同一橫列寫進同一個括號。第一個括號是 x減二，第二個是二 x加五。",
          "prompt": "",
          "start": 40.08,
          "reveal": 40.08,
          "img": "work/solutions/page47/04-08.png",
          "width": 196
        },
        {
          "eq": "x-2=0\\quad\\mathrm{or}\\quad 2x+5=0",
          "title": "令兩個因式各等於零",
          "desc": "乘積為 0，至少有一個因式為 0。",
          "alt": "只要其中一個因式是零，乘積就是零。所以把兩種可能分開來算。",
          "prompt": "哪一個因式可能是零呢？",
          "start": 46.77,
          "reveal": 49.18,
          "img": "work/solutions/page47/04-09.png",
          "width": 261
        },
        {
          "eq": "x=2",
          "title": "第一個因式移項",
          "desc": "減 2 移到右邊變成加 2。",
          "alt": "看第一個因式。減二移到右邊，變成加二。得到 x 等於二。",
          "prompt": "",
          "cue": "－2 → ＋2",
          "start": 55.38,
          "reveal": 55.38,
          "img": "work/solutions/page47/04-10.png",
          "width": 55
        },
        {
          "eq": "2x=-5",
          "title": "第二個因式移項",
          "desc": "加 5 移到右邊變成減 5。",
          "alt": "看第二個因式。加五移到右邊，變成減五。",
          "prompt": "",
          "cue": "＋5 → －5",
          "start": 61.7,
          "reveal": 61.7,
          "img": "work/solutions/page47/04-11.png",
          "width": 94
        },
        {
          "eq": "x=-5\\div 2=-\\frac{5}{2}",
          "title": "除以係數 2",
          "desc": "等號兩邊同除以 2，留下 x。",
          "alt": "兩邊同除以二，得到 x 等於負二分之五。",
          "prompt": "",
          "start": 66.22,
          "reveal": 66.22,
          "img": "work/solutions/page47/04-12.png",
          "width": 182
        },
        {
          "eq": "x=2\\quad\\mathrm{or}\\quad x=-\\frac{5}{2}",
          "title": "寫出兩個解",
          "desc": "任一解都能讓原方程式成立。",
          "alt": "整理兩種情況，答案是 x 等於二，或是 x 等於負二分之五。",
          "prompt": "",
          "start": 69.92,
          "reveal": 69.92,
          "img": "work/solutions/page47/04-13.png",
          "width": 193
        }
      ],
      "orig": "work/questions/page47/04-full.png",
      "ow": 266,
      "video": "work/videos/page47/04.mp4",
      "duration": 75.518
    },
    {
      "q": "work/questions/page47/05.png",
      "w": 427,
      "name": "類題 6",
      "problem": "已知 x＝6 是 2x²−9x＋m＝0 的解，求 m 和另一解。",
      "instruction": "",
      "steps": [
        {
          "eq": "2(6)^2-9(6)+m=0",
          "title": "代入已知解 6",
          "desc": "代入後只剩 m 待求。",
          "alt": "先把方程式裡的 x 都換成六。因為六是解，所以等式成立。",
          "prompt": "",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page47/05-01.png",
          "width": 216
        },
        {
          "eq": "2\\times36-54+m=0",
          "title": "先算平方和乘法",
          "desc": "6 的平方是 36，9 乘以 6 得 54。",
          "alt": "先算六的平方，得到三十六。九乘以六是五十四。",
          "prompt": "",
          "start": 5.86,
          "reveal": 5.86,
          "img": "work/solutions/page47/05-02.png",
          "width": 207
        },
        {
          "eq": "72-54+m=0",
          "title": "算出第一項",
          "desc": "2 乘以 36 等於 72。",
          "alt": "二乘以三十六，得到七十二。",
          "prompt": "",
          "start": 11.02,
          "reveal": 11.02,
          "img": "work/solutions/page47/05-03.png",
          "width": 169
        },
        {
          "eq": "18+m=0",
          "title": "合併常數",
          "desc": "72 減 54 等於 18。",
          "alt": "七十二減五十四，得到十八。",
          "prompt": "",
          "start": 14.05,
          "reveal": 14.05,
          "img": "work/solutions/page47/05-04.png",
          "width": 115
        },
        {
          "eq": "m=-18",
          "title": "移項求 m",
          "desc": "加 18 移到右邊變成減 18。",
          "alt": "把加十八移到右邊，變成減十八。所以 m 等於負十八。",
          "prompt": "",
          "cue": "＋18 → －18",
          "start": 17.0,
          "reveal": 17.0,
          "img": "work/solutions/page47/05-05.png",
          "width": 102
        },
        {
          "eq": "2x^2-9x-18=0",
          "title": "把 m 換回負十八",
          "desc": "保留 x，才能求出另一解。",
          "alt": "回到原方程式，只把 m 換成負十八。這次保留 x，才能找到另一個解。",
          "prompt": "要求另一解，該把哪個數代回去？",
          "start": 22.33,
          "reveal": 25.6,
          "img": "work/solutions/page47/05-06.png",
          "width": 185
        },
        {
          "eq": "2x^2-9x-18=0",
          "title": "檢查要分解的三項",
          "desc": "先拆二次項和常數項，再核對一次項。",
          "alt": "要用十字交乘法。先找出能乘出首項和常數項的兩組因數。",
          "prompt": "",
          "start": 32.16,
          "reveal": 32.16,
          "img": "work/solutions/page47/05-07.png",
          "width": 185
        },
        {
          "eq": "x\\cdot 2x=2x^2",
          "title": "拆開二次項",
          "desc": "兩個一次項的乘積要等於首項。",
          "alt": "把首項拆成 x乘以二 x。",
          "prompt": "",
          "start": 38.13,
          "reveal": 38.13,
          "img": "work/solutions/page47/05-08.png",
          "width": 120
        },
        {
          "eq": "(-6)\\times (3)=-18",
          "title": "試選兩個常數",
          "desc": "常數的乘積要和原式末項相同。",
          "alt": "試試看負六和三，乘起來是負十八。接著要檢查位置對不對。",
          "prompt": "",
          "start": 40.75,
          "reveal": 40.75,
          "img": "work/solutions/page47/05-09.png",
          "width": 189
        },
        {
          "eq": "x(3)=3x,\\quad 2x(-6)=-12x",
          "title": "沿兩條斜線交叉相乘",
          "desc": "每個含 x 的項乘上另一列的常數。",
          "alt": " x乘以三是三 x。二 x乘以負六是負十二 x。",
          "prompt": "交叉相乘會得到哪兩項？",
          "start": 46.85,
          "reveal": 49.34,
          "img": "work/solutions/page47/05-10.png",
          "width": 360
        },
        {
          "eq": "3x-12x=-9x",
          "title": "核對一次項",
          "desc": "交叉乘積相加，恰好等於原式一次項。",
          "alt": "把兩個交叉乘積相加，得到負九 x，和原來的一次項相同。",
          "prompt": "",
          "start": 54.19,
          "reveal": 54.19,
          "img": "work/solutions/page47/05-11.png",
          "width": 171
        },
        {
          "eq": "(x-6)(2x+3)=0",
          "title": "寫成兩個因式的乘積",
          "desc": "每一橫列各組成一個括號。",
          "alt": "把同一橫列寫進同一個括號。第一個括號是 x減六，第二個是二 x加三。",
          "prompt": "",
          "start": 59.26,
          "reveal": 59.26,
          "img": "work/solutions/page47/05-12.png",
          "width": 196
        },
        {
          "eq": "x-6=0\\quad\\mathrm{or}\\quad 2x+3=0",
          "title": "令兩個因式各等於零",
          "desc": "乘積為 0，至少有一個因式為 0。",
          "alt": "只要其中一個因式是零，乘積就是零。所以把兩種可能分開來算。",
          "prompt": "哪一個因式可能是零呢？",
          "start": 66.01,
          "reveal": 68.43,
          "img": "work/solutions/page47/05-13.png",
          "width": 261
        },
        {
          "eq": "x=6",
          "title": "第一個因式移項",
          "desc": "減 6 移到右邊變成加 6。",
          "alt": "看第一個因式。減六移到右邊，變成加六。得到 x 等於六。",
          "prompt": "",
          "cue": "－6 → ＋6",
          "start": 74.62,
          "reveal": 74.62,
          "img": "work/solutions/page47/05-14.png",
          "width": 55
        },
        {
          "eq": "2x=-3",
          "title": "第二個因式移項",
          "desc": "加 3 移到右邊變成減 3。",
          "alt": "看第二個因式。加三移到右邊，變成減三。",
          "prompt": "",
          "cue": "＋3 → －3",
          "start": 81.01,
          "reveal": 81.01,
          "img": "work/solutions/page47/05-15.png",
          "width": 94
        },
        {
          "eq": "x=-3\\div 2=-\\frac{3}{2}",
          "title": "除以係數 2",
          "desc": "等號兩邊同除以 2，留下 x。",
          "alt": "兩邊同除以二，得到 x 等於負二分之三。",
          "prompt": "",
          "start": 85.63,
          "reveal": 85.63,
          "img": "work/solutions/page47/05-16.png",
          "width": 182
        },
        {
          "eq": "m=-18,\\quad x=-\\frac{3}{2}",
          "title": "寫出所求的兩個值",
          "desc": "x＝6 是已知解，另一解才是答案。",
          "alt": "剛才求得 m 等於負十八。題目已經給了其中一個解，所以另一個解是負二分之三。",
          "prompt": "",
          "start": 89.34,
          "reveal": 89.34,
          "img": "work/solutions/page47/05-17.png",
          "width": 209
        }
      ],
      "orig": "work/questions/page47/05.png",
      "ow": 427,
      "video": "work/videos/page47/05.mp4",
      "duration": 96.782
    },
    {
      "q": "work/questions/page47/06.png",
      "w": 427,
      "name": "熟練 6",
      "problem": "已知 x＝−8 是 x²＋nx−(n−8)＝0 的解，求 n 和另一解。",
      "instruction": "",
      "steps": [
        {
          "eq": "(-8)^2-8n-(n-8)=0",
          "title": "代入負八",
          "desc": "n 乘以負八，得到負 8n。",
          "alt": "負八是已知解。代入之後，第一項是負八的平方，第二項是負八 n。",
          "prompt": "",
          "start": 0,
          "reveal": 0,
          "img": "work/solutions/page47/06-01.png",
          "width": 255
        },
        {
          "eq": "64-8n-n+8=0",
          "title": "去掉括號",
          "desc": "括號前是減號，裡面兩項都要變號。",
          "alt": "負八的平方是六十四。減掉括號 n 減八，去括號後是減 n 加八。",
          "prompt": "括號裡的減八會變成什麼？",
          "start": 6.33,
          "reveal": 8.87,
          "img": "work/solutions/page47/06-02.png",
          "width": 202
        },
        {
          "eq": "72-9n=0",
          "title": "合併同類項",
          "desc": "64＋8＝72，負 8n 減 n 得負 9n。",
          "alt": "六十四加八是七十二，負八 n 減掉一個 n，得到負九 n。",
          "prompt": "",
          "start": 15.1,
          "reveal": 15.1,
          "img": "work/solutions/page47/06-03.png",
          "width": 122
        },
        {
          "eq": "72=9n",
          "title": "負 9n 移到右邊",
          "desc": "移項後變成正 9n。",
          "alt": "減九 n 移到右邊，變成加九 n。",
          "prompt": "",
          "cue": "－9n → ＋9n",
          "start": 19.91,
          "reveal": 19.91,
          "img": "work/solutions/page47/06-04.png",
          "width": 83
        },
        {
          "eq": "n=72\\div9=8",
          "title": "求出 n",
          "desc": "兩邊同除以 9。",
          "alt": "兩邊同除以九，得到 n 等於八。",
          "prompt": "",
          "start": 22.97,
          "reveal": 22.97,
          "img": "work/solutions/page47/06-05.png",
          "width": 146
        },
        {
          "eq": "x^2+8x-(8-8)=0",
          "title": "把 8 代回兩個 n",
          "desc": "括號內的 n 也要代入。",
          "alt": "回到原方程式。兩個 n 都換成八，最後的括號變成八減八。",
          "prompt": "",
          "start": 26.0,
          "reveal": 26.0,
          "img": "work/solutions/page47/06-06.png",
          "width": 216
        },
        {
          "eq": "x^2+8x=0",
          "title": "化簡常數",
          "desc": "8 減 8 等於 0。",
          "alt": "八減八等於零，所以只剩下 x 平方加八 x 等於零。",
          "prompt": "",
          "start": 31.68,
          "reveal": 31.68,
          "img": "work/solutions/page47/06-07.png",
          "width": 119
        },
        {
          "eq": "x(x+8)=0",
          "title": "提出公因式 x",
          "desc": "兩項都有 x。",
          "alt": "提出 x，得到 x 乘以括號 x 加八，等於零。",
          "prompt": "",
          "start": 36.14,
          "reveal": 36.14,
          "img": "work/solutions/page47/06-08.png",
          "width": 125
        },
        {
          "eq": "x=0\\quad\\mathrm{or}\\quad x+8=0",
          "title": "令因式各等於零",
          "desc": "任一因式為零，乘積就是零。",
          "alt": "所以 x 等於零，或是 x 加八等於零。",
          "prompt": "",
          "start": 40.19,
          "reveal": 40.19,
          "img": "work/solutions/page47/06-09.png",
          "width": 207
        },
        {
          "eq": "x=0\\quad\\mathrm{or}\\quad x=-8",
          "title": "移項找出兩解",
          "desc": "加 8 移到右邊變成減 8。",
          "alt": "加八移到右邊變成減八。兩個解是零和負八。",
          "prompt": "",
          "start": 43.68,
          "reveal": 43.68,
          "img": "work/solutions/page47/06-10.png",
          "width": 193
        },
        {
          "eq": "n=8,\\quad x=0",
          "title": "寫出 n 和另一解",
          "desc": "負八是已知解，另一解是 0。",
          "alt": "題目已經給了負八，所以另一解是零。別忘了寫出 n 等於八。",
          "prompt": "",
          "start": 48.29,
          "reveal": 48.29,
          "img": "work/solutions/page47/06-11.png",
          "width": 138
        }
      ],
      "orig": "work/questions/page47/06.png",
      "ow": 427,
      "video": "work/videos/page47/06.mp4",
      "duration": 54.374
    }
  ],
  "sections": [
    {
      "no": "5",
      "title": "化簡係數",
      "pp": "155",
      "groups": [
        {
          "label": "類題 5",
          "sub": "例題演練",
          "items": [
            0,
            1
          ],
          "head": "work/questions/page47/prompt-0-0.png",
          "hw": 266
        },
        {
          "label": "熟練 5",
          "sub": "隨堂練習",
          "items": [
            2,
            3
          ],
          "head": "work/questions/page47/prompt-0-1.png",
          "hw": 266
        }
      ]
    },
    {
      "no": "6",
      "title": "求方程式的另一解",
      "pp": "156",
      "groups": [
        {
          "label": "類題 6",
          "sub": "例題演練",
          "items": [
            4
          ]
        },
        {
          "label": "熟練 6",
          "sub": "隨堂練習",
          "items": [
            5
          ]
        }
      ]
    }
  ]
};
