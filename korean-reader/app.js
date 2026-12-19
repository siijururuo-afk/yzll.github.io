/* 中文单语小说阅读器：保留译文、排版、插图和阅读位置。 */
(()=>{
'use strict';
const BUILTINS={
 "transfer-love-5":{"layoutPage":"archive-view.html?file=transfer-love-zh-05","zh":"换乘恋爱 · 第5篇","ko":"환승연애(5)","author":"샛별","series":"换乘恋爱","part":"第5篇","index":5,"total":12,"translation":"zh-complete","count":309},
 "transfer-love-6":{"layoutPage":"archive-view.html?file=transfer-love-zh-06","zh":"换乘恋爱 · 第6篇","ko":"환승연애(6)","author":"샛별","series":"换乘恋爱","part":"第6篇","index":6,"total":12,"translation":"zh-complete","count":314},
 "transfer-love-7":{"layoutPage":"archive-view.html?file=transfer-love-zh-07","zh":"换乘恋爱 · 第7篇","ko":"환승연애(7)","author":"샛별","series":"换乘恋爱","part":"第7篇","index":7,"total":12,"translation":"zh-complete","count":324},
 "transfer-love-8":{"layoutPage":"archive-view.html?file=transfer-love-zh-08","zh":"换乘恋爱 · 第8篇","ko":"환승연애(8)","author":"샛별","series":"换乘恋爱","part":"第8篇","index":8,"total":12,"translation":"zh-complete"},
 "transfer-love-9":{"layoutPage":"archive-view.html?file=transfer-love-zh-09","zh":"换乘恋爱 · 第9篇","ko":"환승연애(9)","author":"샛별","series":"换乘恋爱","part":"第9篇","index":9,"total":12,"translation":"zh-complete"},
 "transfer-love-10":{"layoutPage":"archive-view.html?file=transfer-love-zh-10","zh":"换乘恋爱 · 完结篇","ko":"환승연애(完)","author":"샛별","series":"换乘恋爱","part":"完结篇","index":10,"total":12,"translation":"zh-complete"},
 "transfer-love-11":{"layoutPage":"archive-view.html?file=transfer-love-zh-11","zh":"换乘恋爱 · 番外上","ko":"환승연애(외전上)","author":"샛별","series":"换乘恋爱","part":"番外上","index":11,"total":12,"translation":"zh-complete"},
 "transfer-love-12":{"layoutPage":"archive-view.html?file=transfer-love-zh-12","zh":"换乘恋爱 · 番外下","ko":"환승연애(외전下)","author":"샛별","series":"换乘恋爱","part":"番外下","index":12,"total":12,"translation":"zh-complete"},
 "house-rose-main":{"layoutPage":"archive-view.html?file=house-rose-main-zh","zh":"House Of Rose","ko":"[승석] House Of Rose","author":"낭창인생(NC)","series":"House Of Rose","part":"原文件（无编号）","index":1,"translation":"zh-complete"},
 "house-rose-1":{"layoutPage":"archive-view.html?file=house-rose-1-zh","zh":"House Of Rose","ko":"[승석] House Of Rose","author":"낭창인생(NC)","series":"House Of Rose","part":"原文件 (1)","index":2,"translation":"zh-complete"},
 "house-rose-2":{"layoutPage":"archive-view.html?file=house-rose-2-zh","zh":"House Of Rose","ko":"[승석] House Of Rose","author":"낭창인생(NC)","series":"House Of Rose","part":"原文件 (2)","index":3,"translation":"zh-complete"},
 "house-rose-3":{"layoutPage":"archive-view.html?file=house-rose-3-zh","zh":"House Of Rose","ko":"[승석] House Of Rose","author":"낭창인생(NC)","series":"House Of Rose","part":"原文件 (3)","index":4,"translation":"zh-complete"},
 "house-rose-4":{"layoutPage":"archive-view.html?file=house-rose-4-zh","zh":"House Of Rose","ko":"[승석] House Of Rose","author":"낭창인생(NC)","series":"House Of Rose","part":"原文件 (4)","index":5,"translation":"zh-complete"},
 "your-way":{"layoutPage":"archive-view.html?file=your-way-zh","zh":"随你心意","ko":"네맘대로","author":"RQ","part":"正文","translation":"zh-complete"},
 "transfer-love-3":{"layoutPage":"archive-view.html?file=transfer-love-zh-03","zh":"换乘恋爱（3）","ko":"환승연애(3)","author":"샛별","series":"换乘恋爱","part":"换乘恋爱（3）","count":264,"index":3,"translation":"zh-complete"},
 "transfer-love-4":{"layoutPage":"archive-view.html?file=transfer-love-zh-04","zh":"换乘恋爱（4）","ko":"환승연애(4)","author":"샛별","series":"换乘恋爱","part":"换乘恋爱（4）","count":269,"index":4,"translation":"zh-complete"},
 "office-request":{"layoutPage":"archive-view.html?file=office-request-zh","zh":"金代理，烦请协助工作","ko":"김 대리님 업무 협조 요청 드립니다","author":"RQ","part":"正文","translation":"zh-complete"},
 "hot-day":{"layoutPage":"archive-view.html?file=hot-day-zh","zh":"天气很热，你又轻浮","ko":"날은 덥고 너는 헤프고","author":"RQ","part":"正文","translation":"zh-complete"},
 "military-love":{"layoutPage":"archive-view.html?file=military-love-zh","zh":"一等兵末、上等兵初，万事皆休","ko":"일말상초 다망사","author":"RQ","part":"正文","translation":"zh-complete"},
 "house-rose-setting":{"layoutPage":"archive-view.html?file=house-rose-setting-zh","zh":"House Of Rose","ko":"House Of Rose","author":"낭창인생(NC)","series":"House Of Rose","part":"原文件 House Of Rose","index":0,"translation":"zh-complete"},
 "live-right":{"layoutPage":"archive-view.html?file=live-right-zh","zh":"好好生活吧","ko":"똑바로 살자","author":"RQ","part":"正文","translation":"partial-zh"},
 "what-is-love":{"layoutPage":"archive-view.html?file=what-is-love-zh","zh":"爱情是什么？","ko":"사랑이 뭔데?","author":"RQ","part":"正文","translation":"zh-complete"},
 "reply-2019-1":{"layoutPage":"archive-view.html?file=reply-2019-1-zh","zh":"请回答2019","ko":"응답하라 2019(1)","author":"연연","series":"请回答2019","part":"1","index":1,"translation":"zh-complete"},
 "transfer-love-1":{layoutPage:"transfer-love/01.html",zh:"换乘恋爱（1）",ko:"환승연애(1)",author:"샛별",series:"换乘恋爱",part:"换乘恋爱（1）",count:236,index:1},
 "transfer-love-2":{layoutPage:"transfer-love/02.html",zh:"换乘恋爱（2）",ko:"환승연애(2)",author:"샛별",series:"换乘恋爱",part:"换乘恋爱（2）",count:277,index:2},
 'groomsman':{path:'groomsman.json',zh:'伴郎',ko:'들러리',author:'다이빈',count:103,part:'正文',translation:'zh-complete'},
 'yama-up':{path:'yama-up.html',zh:'把那家伙的火气惹起来',ko:'그놈의 야마를 돌려라 上',author:'undo',count:75,series:'把那家伙的火气惹起来',part:'上',index:1,total:2,translation:'zh-complete'},
 'yama-down':{path:'yama-down.html',zh:'把那家伙的火气惹起来',ko:'그놈의 야마를 돌려라 下',author:'undo',count:102,series:'把那家伙的火气惹起来',part:'下',index:2,total:2,translation:'zh-complete'},
 'fox-hunt-00':{path:'fox-hunt-00.json.gz',zh:'[承硕] 狐狸狩猎',ko:'[승석] 여우사냥 00',author:'오독',count:58,series:'[承硕] 狐狸狩猎',part:'00',index:0,total:3,translation:'zh-complete'},
 'fox-hunt-01':{path:'fox-hunt-01.json.gz',zh:'[承硕] 狐狸狩猎',ko:'[승석] 여우사냥 01',author:'오독',count:68,series:'[承硕] 狐狸狩猎',part:'01',index:1,total:3,translation:'zh-complete'},
 'fox-hunt-02':{path:'fox-hunt-02.json.gz',zh:'[承硕] 狐狸狩猎',ko:'[승석] 여우사냥 02',author:'오독',count:72,series:'[承硕] 狐狸狩猎',part:'02',index:2,total:3,translation:'zh-complete'},
 'rockstar-main':{path:'rockstar-main.html',zh:'[承硕] Rock Star Will Never Die',ko:'[승석] 락스타 윌 네버 다이',author:'포타슘',count:350,series:'[承硕] Rock Star Will Never Die',part:'正文',index:1,total:2,translation:'zh-complete'},
 'rockstar-extra':{path:'rockstar-extra.html',zh:'[承硕] Rock Star Will Never Die · 番外',ko:'[승석] 락스타 윌 네버 다이 외전',author:'포타슘',count:134,series:'[承硕] Rock Star Will Never Die',part:'番外',index:2,total:2,translation:'zh-complete'},
 'heart-eat-1':{path:'heart-eat-1.html',zh:'割下心脏吃掉 · 上篇',ko:'심장을 베어 먹고 (상)',author:'살기',count:65,series:'割下心脏吃掉',part:'上',index:1,total:2,translation:'zh-complete'},
 'heart-eat-2':{path:'heart-eat-2.html',zh:'割下心脏吃掉 · 下篇',ko:'심장을 베어 먹고 (하)',author:'살기',count:53,series:'割下心脏吃掉',part:'下',index:2,total:2,translation:'zh-complete'},
 'fist-rise-1':{path:'fist-rise-1.html',zh:'松开拳头站起来 · 上篇',ko:'주먹펴고 일어서 (상)',author:'살기',count:57,series:'松开拳头站起来',part:'上',index:1,total:2,translation:'zh-complete'},
 'fist-rise-2':{path:'fist-rise-2.html',zh:'松开拳头站起来 · 下篇',ko:'주먹펴고 일어서 (하)',author:'살기',count:49,series:'松开拳头站起来',part:'下',index:2,total:2,translation:'zh-complete'},
 'alone-wrong-wolf-1':{path:'alone-wrong-wolf-1.json',zh:'独自错了的狼 · 第1章',ko:'혼자 틀린 이리 1',author:'셰비키',count:140,series:'独自错了的狼',part:'1',index:1,total:5,translation:'zh-complete'},
 'alone-wrong-wolf-2':{path:'alone-wrong-wolf-2.json',zh:'独自错了的狼 · 第2章',ko:'혼자 틀린 이리 2',author:'셰비키',count:145,series:'独自错了的狼',part:'2',index:2,total:5,translation:'zh-complete'},
 'alone-wrong-wolf-3':{path:'alone-wrong-wolf-3.json',zh:'独自错了的狼 · 第3章',ko:'혼자 틀린 이리 3',author:'셰비키',count:99,series:'独自错了的狼',part:'3',index:3,total:5,translation:'zh-complete'},
 'alone-wrong-wolf-4':{path:'alone-wrong-wolf-4.json',zh:'独自错了的狼 · 第4章',ko:'혼자 틀린 이리 4',author:'셰비키',count:111,series:'独自错了的狼',part:'4',index:4,total:5,translation:'zh-complete'},
 'alone-wrong-wolf-5':{path:'alone-wrong-wolf-5.json',zh:'独自错了的狼 · 第5章',ko:'혼자 틀린 이리 5',author:'셰비키',count:103,series:'独自错了的狼',part:'5',index:5,total:5,translation:'zh-complete'},
 'selfish-up':{path:'selfish-up.json.gz',zh:'SELF!SH · 上篇',ko:'SELF!SH 上',author:'마오',count:64,series:'SELF!SH',part:'上',index:1,total:3,translation:'zh-complete'},
 'selfish-mid':{path:'selfish-mid.json.gz',zh:'SELF!SH · 中篇',ko:'SELF!SH 中',author:'마오',count:97,series:'SELF!SH',part:'中',index:2,total:3,translation:'zh-complete'},
 'selfish-down':{path:'selfish-down.json.gz',zh:'SELF!SH · 下篇（完）',ko:'SELF!SH 下',author:'마오',count:158,series:'SELF!SH',part:'下',index:3,total:3,translation:'zh-complete'},
 'love-again-1':{path:'love-again-1.json.gz',zh:'十八岁，再爱一次 · 第1章',ko:'열여덟 러브 어게인 1',author:'연기',count:190,series:'十八岁，再爱一次',part:'1',index:1,total:6,translation:'zh-complete'},
 'love-again-2':{path:'love-again-2.json.gz',zh:'十八岁，再爱一次 · 第2章',ko:'열여덟 러브 어게인 2',author:'연기',count:185,series:'十八岁，再爱一次',part:'2',index:2,total:6,translation:'zh-complete'},
 'love-again-3':{path:'love-again-3.json.gz',zh:'十八岁，再爱一次 · 第3章',ko:'열여덟 러브 어게인 3',author:'연기',count:164,series:'十八岁，再爱一次',part:'3',index:3,total:6,translation:'zh-complete'},
 'love-again-4':{path:'love-again-4.json.gz',zh:'十八岁，再爱一次 · 第4章',ko:'열여덟 러브 어게인 4',author:'연기',count:203,series:'十八岁，再爱一次',part:'4',index:4,total:6,translation:'zh-complete'},
 'love-again-5':{path:'love-again-5.json.gz',zh:'十八岁，再爱一次 · 第5章',ko:'열여덟 러브 어게인 5',author:'연기',count:131,series:'十八岁，再爱一次',part:'5',index:5,total:6,translation:'zh-complete'},
 'love-again-6':{path:'love-again-6.json.gz',zh:'十八岁，再爱一次 · 完结篇',ko:'열여덟 러브 어게인 (完)',author:'연기',count:162,series:'十八岁，再爱一次',part:'完',index:6,total:6,translation:'zh-complete'},
 'animato-1':{path:'animato-1.json.gz',zh:'泥潭·阿尼马托 · 第1章',ko:'시궁창 아니마토 1',author:'RQ',count:76,series:'泥潭·阿尼马托',part:'1',index:1,total:10,translation:'zh-complete'},
 'animato-2':{path:'animato-2.json.gz',zh:'泥潭·阿尼马托 · 第2章',ko:'시궁창 아니마토 2',author:'RQ',count:82,series:'泥潭·阿尼马托',part:'2',index:2,total:10,translation:'zh-complete'},
 'animato-3':{path:'animato-3.json.gz',zh:'泥潭·阿尼马托 · 第3章',ko:'시궁창 아니마토 3',author:'RQ',count:104,series:'泥潭·阿尼马托',part:'3',index:3,total:10,translation:'zh-complete'},
 'animato-4':{path:'animato-4.json.gz',zh:'泥潭·阿尼马托 · 第4章',ko:'시궁창 아니마토 4',author:'RQ',count:101,series:'泥潭·阿尼马托',part:'4',index:4,total:10,translation:'zh-complete'},
 'animato-5':{path:'animato-5.json.gz',zh:'泥潭·阿尼马托 · 第5章',ko:'시궁창 아니마토 5',author:'RQ',count:64,series:'泥潭·阿尼马托',part:'5',index:5,total:10,translation:'zh-complete'},
 'animato-6':{path:'animato-6.json.gz',zh:'泥潭·阿尼马托 · 第6章',ko:'시궁창 아니마토 6',author:'RQ',count:81,series:'泥潭·阿尼马托',part:'6',index:6,total:10,translation:'zh-complete'},
 'animato-7':{path:'animato-7.json.gz',zh:'泥潭·阿尼马托 · 第7章',ko:'시궁창 아니마토 7',author:'RQ',count:65,series:'泥潭·阿尼马托',part:'7',index:7,total:10,translation:'zh-complete'},
 'animato-8':{path:'animato-8.json.gz',zh:'泥潭·阿尼马托 · 第8章',ko:'시궁창 아니마토 8',author:'RQ',count:68,series:'泥潭·阿尼马托',part:'8',index:8,total:10,translation:'zh-complete'},
 'animato-9':{path:'animato-9.json.gz',zh:'泥潭·阿尼马托 · 第9章',ko:'시궁창 아니마토 9',author:'RQ',count:118,series:'泥潭·阿尼马托',part:'9',index:9,total:10,translation:'zh-complete'},
 'animato-10':{path:'animato-10.json.gz',zh:'泥潭·阿尼马托 · 第10章（完结）',ko:'시궁창 아니마토 10',author:'RQ',count:68,series:'泥潭·阿尼马托',part:'10',index:10,total:10,translation:'zh-complete'},
 'good-1':{path:'good-1.json',zh:'好人会谈一场糟糕的恋爱 · 第1章',ko:'좋은 사람은 나쁜 연애를 하게 돼 1',author:'RQ',count:82,series:'好人会谈一场糟糕的恋爱',part:'1',index:1,total:9,translation:'complete'},
 'good-2':{path:'good-2.json',zh:'好人会谈一场糟糕的恋爱 · 第2章',ko:'좋은 사람은 나쁜 연애를 하게 돼 2',author:'RQ',count:115,series:'好人会谈一场糟糕的恋爱',part:'2',index:2,total:9,translation:'complete'},
 'good-3':{path:'good-3.json',zh:'好人会谈一场糟糕的恋爱 · 第3章',ko:'좋은 사람은 나쁜 연애를 하게 돼 3',author:'RQ',count:62,series:'好人会谈一场糟糕的恋爱',part:'3',index:3,total:9,translation:'complete'},
 'good-4':{path:'good-4.json',zh:'好人会谈一场糟糕的恋爱 · 第4章',ko:'좋은 사람은 나쁜 연애를 하게 돼 4',author:'RQ',count:78,series:'好人会谈一场糟糕的恋爱',part:'4',index:4,total:9,translation:'complete'},
 'good-5':{path:'good-5.json',zh:'好人会谈一场糟糕的恋爱 · 第5章',ko:'좋은 사람은 나쁜 연애를 하게 돼 5',author:'RQ',count:87,series:'好人会谈一场糟糕的恋爱',part:'5',index:5,total:9,translation:'complete'},
 'good-6':{path:'good-6.json',zh:'好人会谈一场糟糕的恋爱 · 第6章',ko:'좋은 사람은 나쁜 연애를 하게 돼 6',author:'RQ',count:29,series:'好人会谈一场糟糕的恋爱',part:'6',index:6,total:9,translation:'complete'},
 'good-7':{path:'good-7.json',zh:'好人会谈一场糟糕的恋爱 · 第7章',ko:'좋은 사람은 나쁜 연애를 하게 돼 7',author:'RQ',count:114,series:'好人会谈一场糟糕的恋爱',part:'7',index:7,total:9,translation:'complete'},
 'good-8':{path:'good-8.json',zh:'好人会谈一场糟糕的恋爱 · 第8章',ko:'좋은 사람은 나쁜 연애를 하게 돼 8',author:'RQ',count:91,series:'好人会谈一场糟糕的恋爱',part:'8',index:8,total:9,translation:'complete'},
 'good-9':{path:'good-9.json',zh:'好人会谈一场糟糕的恋爱 · 第9章（完结）',ko:'좋은 사람은 나쁜 연애를 하게 돼 9 (完)',author:'RQ',count:87,series:'好人会谈一场糟糕的恋爱',part:'9',index:9,total:9,translation:'complete'},
 "one-room-paradise-1":{"layoutPage":"archive-view.html?file=one-room-paradise-1-zh","zh":"单间天堂 · 第1章","ko":"원룸 파라다이스 1","author":"데님","series":"单间天堂","part":"1","index":1,"total":5,"translation":"zh-complete"},
 "one-room-paradise-2":{"layoutPage":"archive-view.html?file=one-room-paradise-2-zh","zh":"单间天堂 · 第2章","ko":"원룸 파라다이스 2","author":"데님","series":"单间天堂","part":"2","index":2,"total":5,"translation":"zh-complete"},
 "one-room-paradise-3":{"layoutPage":"archive-view.html?file=one-room-paradise-3-zh","zh":"单间天堂 · 第3章","ko":"원룸 파라다이스 3","author":"데님","series":"单间天堂","part":"3","index":3,"total":5,"translation":"zh-complete"},
 "one-room-paradise-4":{"layoutPage":"archive-view.html?file=one-room-paradise-4-zh","zh":"单间天堂 · 第4章","ko":"원룸 파라다이스 4","author":"데님","series":"单间天堂","part":"4","index":4,"total":5,"translation":"zh-complete"},
 "one-room-paradise-5":{"layoutPage":"archive-view.html?file=one-room-paradise-5-zh","zh":"单间天堂 · 第5章","ko":"원룸 파라다이스 5","author":"데님","series":"单间天堂","part":"5","index":5,"total":5,"translation":"zh-complete"},
 'so-romantic-up':{path:'so-romantic-up.json',zh:"So F**kin' Romantic · 上篇",ko:"So F**kin' Romantic 上",author:'이로',count:246,series:"So F**kin' Romantic",part:'上',index:1,total:3,translation:'complete'},
 'so-romantic-mid':{path:'so-romantic-mid.json',zh:"So F**kin' Romantic · 中篇",ko:"So F**kin' Romantic 中",author:'이로',count:190,series:"So F**kin' Romantic",part:'中',index:2,total:3,translation:'complete'},
 'so-romantic-down':{path:'so-romantic-down.json',zh:"So F**kin' Romantic · 下篇（完结）",ko:"So F**kin' Romantic 下",author:'이로',count:261,series:"So F**kin' Romantic",part:'下',index:3,total:3,translation:'complete'},
 'hanip':{path:'hanip.json',zh:'就一口',ko:'한입만',author:'삐삐',count:142},
 'cover-eyes':{path:'cover-eyes.json',zh:'用手掌遮不住天空，但总能遮住你的眼睛吧',ko:'손바닥으로하늘을가리진못해도네눈을가릴순있겠지',author:'作者待核实',count:32},
 'existence-weight':{path:'existence-weight.json',zh:'存在的重量',ko:'존재의 무게',author:'넘버',count:361},
 '1836825-a':{path:'1836825-a.json',zh:'183 68 25 · 第1章',ko:'183 68 25 A',author:'켈룩',count:128,series:'183 68 25',part:'A'},
 '1836825-b':{path:'1836825-b.json',zh:'183 68 25 · 第2章',ko:'183 68 25 B',author:'켈룩',count:146,series:'183 68 25',part:'B'},
 '1836825-c':{path:'1836825-c.json',zh:'183 68 25 · 第3章',ko:'183 68 25 C',author:'켈룩',count:155,series:'183 68 25',part:'C'},
 '1836825-d':{path:'1836825-d.json',zh:'183 68 25 · 第4章',ko:'183 68 25 D',author:'켈룩',count:131,series:'183 68 25',part:'D'},
 '1836825-e':{path:'1836825-e.json',zh:'183 68 25 · 第5章',ko:'183 68 25 E',author:'켈룩',count:186,series:'183 68 25',part:'E'},
 "sea-1":{path:"sea-1.json",zh:"你好，我的海 · 第1章",ko:"안녕, 나의 바다. 1",author:"장마",count:210,series:"你好，我的海",part:"1",index:1,total:7,translation:"complete"},
 "sea-2":{path:"sea-2.json",zh:"你好，我的海 · 第2章",ko:"안녕, 나의 바다. 2",author:"장마",count:168,series:"你好，我的海",part:"2",index:2,total:7,translation:"complete"},
 "sea-3":{path:"sea-3.json",zh:"你好，我的海 · 第3章",ko:"안녕, 나의 바다. 3",author:"장마",count:111,series:"你好，我的海",part:"3",index:3,total:7,translation:"complete"},
 "sea-4":{path:"sea-4.json",zh:"你好，我的海 · 第4章",ko:"안녕, 나의 바다. 4",author:"장마",count:183,series:"你好，我的海",part:"4",index:4,total:7,translation:"complete"},
 "sea-5":{path:"sea-5.json",zh:"你好，我的海 · 第5章",ko:"안녕, 나의 바다. 5",author:"장마",count:205,series:"你好，我的海",part:"5",index:5,total:7,translation:"complete"},
 "sea-6":{path:"sea-6.json",zh:"你好，我的海 · 第6章",ko:"안녕, 나의 바다. 6",author:"장마",count:159,series:"你好，我的海",part:"6",index:6,total:7,translation:"complete"},
 "sea-7":{path:"sea-7.json",zh:"你好，我的海 · 第7章（完结）",ko:"안녕, 나의 바다. 7",author:"장마",count:289,series:"你好，我的海",part:"7",index:7,total:7,translation:"complete"},
 "raspberry-a":{path:"raspberry-a.json",zh:"覆盆子时光 · A",ko:"라즈베리 타임 A",author:"간쇼아",count:190,series:"覆盆子时光",part:"A",index:1,total:6,translation:"complete"},
 "raspberry-b":{path:"raspberry-b.json",zh:"覆盆子时光 · B",ko:"라즈베리 타임 B",author:"간쇼아",count:185,series:"覆盆子时光",part:"B",index:2,total:6,translation:"complete"},
 "raspberry-c":{path:"raspberry-c.json",zh:"覆盆子时光 · C",ko:"라즈베리 타임 C",author:"간쇼아",count:172,series:"覆盆子时光",part:"C",index:3,total:6,translation:"complete"},
 "raspberry-d":{path:"raspberry-d.json",zh:"覆盆子时光 · D",ko:"라즈베리 타임 D",author:"간쇼아",count:124,series:"覆盆子时光",part:"D",index:4,total:6,translation:"complete"},
 "raspberry-e":{path:"raspberry-e.json",zh:"覆盆子时光 · E",ko:"라즈베리 타임 E",author:"간쇼아",count:139,series:"覆盆子时光",part:"E",index:5,total:6,translation:"complete"},
 "raspberry-f":{path:"raspberry-f.json",zh:"覆盆子时光 · F",ko:"라즈베리 타임 F",author:"간쇼아",count:136,series:"覆盆子时光",part:"F",index:6,total:6,translation:"complete"},
 "cross-gang-1":{path:"cross-gang-1.json",zh:"Cross Gang · 第1章",ko:"c25th, Cross Gang 01",author:"간쇼아",count:356,series:"Cross Gang",part:"1",index:1,total:3,translation:"complete"},
 "cross-gang-2":{path:"cross-gang-2.json",zh:"Cross Gang · 第2章",ko:"c25th, Cross Gang 02",author:"간쇼아",count:539,series:"Cross Gang",part:"2",index:2,total:3,translation:"complete"},
 "cross-gang-3":{path:"cross-gang-3.json",zh:"Cross Gang · 第3章",ko:"c25th, Cross Gang 03",author:"간쇼아",count:415,series:"Cross Gang",part:"3",index:3,total:3,translation:"partial-ko-original"},
 "cgrade-1":{path:"cgrade-1.json", zh:"C级人生 · 第1章", ko:"씨끕인생 (1/5)", author:"us", count:157, translation:"complete", series:"C级人生", part:"1", index:1, total:7},
 "cgrade-2":{path:"cgrade-2.json", zh:"C级人生 · 第2章", ko:"씨끕인생 (2/5)", author:"us", count:116, translation:"complete", series:"C级人生", part:"2", index:2, total:7},
 "cgrade-3":{path:"cgrade-3.json", zh:"C级人生 · 第3章", ko:"씨끕인생 (3/5)", author:"us", count:109, translation:"complete", series:"C级人生", part:"3", index:3, total:7},
 "cgrade-4":{path:"cgrade-4.json", zh:"C级人生 · 第4章", ko:"씨끕인생 (4/5)", author:"us", count:90, translation:"complete", series:"C级人生", part:"4", index:4, total:7},
 "cgrade-5":{path:"cgrade-5.json", zh:"C级人生 · 第5章（完）", ko:"씨끕인생 (5/5) 완", author:"us", count:171, translation:"complete", series:"C级人生", part:"5", index:5, total:7},
 "cgrade-extra1":{path:"cgrade-extra1.json", zh:"C级人生 · 番外 +1", ko:"씨끕인생 +1", author:"us", count:152, translation:"complete", series:"C级人生", part:"+1", index:6, total:7},
 "cgrade-extra2":{path:"cgrade-extra2.json", zh:"C级人生 · 番外 +2", ko:"씨끕인생 +2", author:"us", count:234, translation:"complete", series:"C级人生", part:"+2", index:7, total:7},
 "first-person-pov":{path:"first-person-pov.json", zh:"第一人称主角视角", ko:"1인칭 주인공 시점", author:"us", count:261, translation:"complete"},
 "ice-ice-1":{path:"ice-ice-1.json",zh:"ICE ICE IT’S LIT · 第1章",ko:"아이스 아이스 잇츠릿 1",author:"모서리",count:174,series:"ICE ICE IT’S LIT",part:"1",index:1,total:9,translation:"complete"},
 "ice-ice-2":{path:"ice-ice-2.json",zh:"ICE ICE IT’S LIT · 第2章",ko:"아이스 아이스 잇츠릿 2",author:"모서리",count:195,series:"ICE ICE IT’S LIT",part:"2",index:2,total:9,translation:"complete"},
 "ice-ice-3":{path:"ice-ice-3.json",zh:"ICE ICE IT’S LIT · 第3章",ko:"아이스 아이스 잇츠릿 3",author:"모서리",count:166,series:"ICE ICE IT’S LIT",part:"3",index:3,total:9,translation:"complete"},
 "ice-ice-4":{path:"ice-ice-4.json",zh:"ICE ICE IT’S LIT · 第4章",ko:"아이스 아이스 잇츠릿 4",author:"모서리",count:194,series:"ICE ICE IT’S LIT",part:"4",index:4,total:9,translation:"complete"},
 "ice-ice-5":{path:"ice-ice-5.json",zh:"ICE ICE IT’S LIT · 第5章",ko:"아이스 아이스 잇츠릿 5",author:"모서리",count:183,series:"ICE ICE IT’S LIT",part:"5",index:5,total:9,translation:"complete"},
 "ice-ice-6":{path:"ice-ice-6.json",zh:"ICE ICE IT’S LIT · 第6章",ko:"아이스 아이스 잇츠릿 6",author:"모서리",count:185,series:"ICE ICE IT’S LIT",part:"6",index:6,total:9,translation:"complete"},
 "ice-ice-7":{path:"ice-ice-7.json",zh:"ICE ICE IT’S LIT · 第7章",ko:"아이스 아이스 잇츠릿 7",author:"모서리",count:201,series:"ICE ICE IT’S LIT",part:"7",index:7,total:9,translation:"complete"},
 "ice-ice-8-9":{path:"ice-ice-8-9.json",zh:"ICE ICE IT’S LIT · 第8—9章",ko:"아이스 아이스 잇츠릿 8—9",author:"모서리",count:300,series:"ICE ICE IT’S LIT",part:"8—9",index:8,total:9,translation:"complete"},
 "ice-ice-10":{path:"ice-ice-10.json",zh:"ICE ICE IT’S LIT · 第10章（完结）",ko:"아이스 아이스 잇츠릿 10",author:"모서리",count:355,series:"ICE ICE IT’S LIT",part:"10",index:9,total:9,translation:"complete"},
};

const $=s=>document.querySelector(s);
const store='between-lines-v2';
const get=(key,fallback)=>{try{const val=localStorage.getItem(store+':'+key);return val===null?fallback:JSON.parse(val)}catch{return fallback}};
const set=(key,val)=>{try{localStorage.setItem(store+':'+key,JSON.stringify(val))}catch{}};
const custom=()=>get('custom-ids',[]);
let current=null, currentId=null, activeView='reader', font=get('simple-font-size',1), searchText='', restoring=false, lastY=0, saveTimer=null;
const show=(el,yes)=>el.classList.toggle('hidden',!yes);
function notify(message){const n=$('#toast');n.textContent=message;show(n,true);clearTimeout(notify.timer);notify.timer=setTimeout(()=>show(n,false),3500)}

const chaptersByBook=new Map();
function bookKey(entry,id){return entry.series||entry.zh||entry.ko||id}
function bookTitle(entry,id){return entry.series||String(entry.zh||entry.ko||id).replace(/\s*·\s*(?:第\d+章|完结篇|上篇|中篇|下篇).*$/,'')}
function partTitle(b){const p=String(b.part??'').trim();if(p==='')return b.zh||b.ko||'正文';if(p==='上')return '上篇';if(p==='中')return '中篇';if(p==='下')return '下篇';if(p==='完')return '完结篇';if(/^\d+$/.test(p))return p.padStart(2,'0');if(p.startsWith('+'))return '番外 '+p;return p}
function rebuildBooks(){
 chaptersByBook.clear();
 for(const [id,b] of Object.entries(BUILTINS)){
  const key=bookKey(b,id);if(!chaptersByBook.has(key))chaptersByBook.set(key,[]);
  chaptersByBook.get(key).push([id,b]);
 }
 for(const list of chaptersByBook.values())list.sort((a,b)=>(a[1].index??999)-(b[1].index??999));
}
rebuildBooks();
let activeBook=null;
function updateRoute(query,replace=false){const url=location.pathname+query;(replace?history.replaceState:history.pushState).call(history,null,'',url)}
function view(name){
 activeView=name;
 show($('#reader-view'),name==='reader');
 show($('#import-view'),name==='shelf');
 show($('#series-view'),name==='series');
 if(name!=='reader')window.scrollTo(0,0);
}
function entryInfo(id){if(BUILTINS[id])return BUILTINS[id];const found=custom().find(x=>x.id===id);return found?{zh:found.title,author:'本地导入',translation:'ko-only'}:null}
function shelf(){
 const el=$('#book-list');el.replaceChildren();
 for(const [key,chapters] of chaptersByBook){
  const [firstId,first]=chapters[0];
  const btn=document.createElement('button');btn.type='button';btn.className='book-entry';
  const info=document.createElement('span');info.className='book-info';
  const title=document.createElement('strong');title.textContent=bookTitle(first,firstId);
  const meta=document.createElement('span');meta.className='book-meta';
  const partial=chapters.some(([,b])=>['partial-ko-original','ko-only','partial-zh'].includes(b.translation));
  meta.textContent=(first.author||'作者未标注')+' · '+(chapters.length===1?'单篇':chapters.length+' 篇')+(partial?' · 部分待译':'');
  const action=document.createElement('span');action.className='book-action';action.textContent='查看目录';
  info.append(title,meta);btn.append(info,action);
  btn.addEventListener('click',()=>openBook(key));
  el.append(btn);
 }
 for(const c of custom()){
  const btn=document.createElement('button');btn.type='button';btn.className='book-entry';
  const info=document.createElement('span');info.className='book-info';
  const title=document.createElement('strong');title.textContent=c.title;
  const meta=document.createElement('span');meta.className='book-meta';meta.textContent='本地导入 · 单篇';
  info.append(title,meta);btn.append(info);
  btn.addEventListener('click',()=>load(c.id,{resume:true}));el.append(btn);
 }
}
function goShelf(push=true){
 if(activeView==='reader'&&currentId&&!restoring&&!searchText)set('scroll:'+currentId,window.scrollY);
 shelf();view('shelf');activeBook=null;if(push)updateRoute('');
}
function openBook(key,push=true){
 const chapters=chaptersByBook.get(key);if(!chapters)return goShelf(push);
 if(activeView==='reader'&&currentId&&!restoring&&!searchText)set('scroll:'+currentId,window.scrollY);
 activeBook=key;
 const [,first]=chapters[0];
 $('#series-title').textContent=bookTitle(first,chapters[0][0]);
 $('#series-meta').textContent=(first.author||'作者未标注')+' · '+chapters.length+' 篇';
 const list=$('#chapter-list');list.replaceChildren();
 chapters.forEach(([id,b],i)=>{
  const btn=document.createElement('button');btn.type='button';btn.className='book-entry';
  const info=document.createElement('span');info.className='book-info';
  const title=document.createElement('strong');title.textContent=partTitle(b);
  const meta=document.createElement('span');meta.className='book-meta';
  meta.textContent=(b.count||'?')+' 段 · '+(id===get('last-story',null)?'上次阅读 · ':'')+
   (b.translation==='ko-only'?'韩文原文 · 待翻译':['partial-ko-original','partial-zh'].includes(b.translation)?'部分待译':'中文');
  const action=document.createElement('span');action.className='book-action';
  action.textContent=id===get('last-story',null)?'继续阅读':'开始阅读';
  info.append(title,meta);btn.append(info,action);
  btn.addEventListener('click',()=>load(id,{resume:id===get('last-story',null)}));list.append(btn);
 });
 view('series');
 if(push)updateRoute('?book='+encodeURIComponent(key));
}
function chapterNav(){
 const nav=$('#chapter-nav');nav.replaceChildren();const b=BUILTINS[currentId];
 if(!b){show(nav,false);return}
 show(nav,true);
 const key=bookKey(b,currentId),chapters=chaptersByBook.get(key)||[[currentId,b]];
 const idx=chapters.findIndex(([id])=>id===currentId);
 const label=document.createElement('span');label.className='chapter-position';
 label.textContent=bookTitle(b,currentId)+' · '+partTitle(b);nav.append(label);
 const links=document.createElement('div');links.className='chapter-links';
 const back=document.createElement('button');back.type='button';back.textContent='章节目录';
 back.addEventListener('click',()=>openBook(key));links.append(back);
 for(const step of [-1,1]){
  const item=chapters[idx+step];if(!item)continue;
  const btn=document.createElement('button');btn.type='button';btn.textContent=step<0?'上一篇':'下一篇';
  btn.addEventListener('click',()=>load(item[0],{resume:false}));
  links.append(btn);
 }
 nav.append(links);
}
function textParagraph(text,b,index){
 const section=document.createElement('section');section.className='story-par single';
 if(b.bubbleSide==='incoming'||b.bubbleSide==='outgoing')section.className+=' story-bubble story-bubble-'+b.bubbleSide;
 if(b.sourceMarginZero)section.classList.add('source-margin-zero');
 if(b.sourceFontSize==='15px')section.classList.add('source-small');
 section.dataset.index=index;
 if(Number.isInteger(b.sourceIndex))section.dataset.sourceIndex=String(b.sourceIndex);
 if(['left','center','right','justify'].includes(b.align))section.style.textAlign=b.align;
 const col=document.createElement('div');col.className='text-column translation';col.dataset.lang='zh';col.lang='zh-CN';
 const p=document.createElement('p');
 if(b.italic)p.style.fontStyle='italic';
 if(b.textIndent)p.style.textIndent=b.textIndent;
 if(b.bold)p.style.fontWeight='700';
 if(Array.isArray(b.runs)&&b.runs.length){for(const run of b.runs){if(!run.text)continue;let n=document.createTextNode(run.text);if(run.italic){const em=document.createElement('em');em.append(n);n=em}if(run.bold){const strong=document.createElement('strong');strong.append(n);n=strong}p.append(n)}}
 else if(b.sourceEmphasisText&&text.includes(b.sourceEmphasisText)){
  const pos=text.indexOf(b.sourceEmphasisText);p.append(document.createTextNode(text.slice(0,pos)));
  const em=document.createElement('em');em.textContent=b.sourceEmphasisText;p.append(em,document.createTextNode(text.slice(pos+b.sourceEmphasisText.length)));
 }else p.textContent=text;
 col.append(p);section.append(col);return section;
}
function render(){
 if(!current)return;const box=$('#paragraphs'),frag=document.createDocumentFragment();
 const isAnimato=/^animato-(?:[1-9]|10)$/.test(currentId);
 box.classList.toggle('animato-source-layout',isAnimato);
 box.classList.toggle('yama-source-layout',/^yama-(?:up|down)$/.test(currentId));
 box.classList.toggle('groomsman-source-layout',currentId==='groomsman');
 box.dataset.animatoChapter=isAnimato?currentId.slice(8):'';
 const entry=entryInfo(currentId)||{};$('#article-title').textContent=bookTitle(entry,currentId);
 $('#chapter-subtitle').textContent=partTitle(entry);
 $('#article-author').textContent=entryInfo(currentId)?.author||current.author||'作者待核实';
 box.classList.toggle('original-layout',Boolean(current.sourceAudit||current.koZhToggle) && current.sourceAudit?.indentMode!=='none');
 const blocks=current.blocks||[];let unfinished=0,printed=0;
 blocks.forEach((b,i)=>{
  const value=b.koOnly?'':(b.zh||'').trim();
  if(searchText && !value.toLowerCase().includes(searchText))return;
  if(b.image&&(/^(data:image\/(png|jpeg|webp|gif);base64,|\.\/images\/|images\/|https:\/\/)/i.test(b.image))){
   const f=document.createElement('figure');f.className='story-media';f.dataset.index=i;
   const img=document.createElement('img');img.src=b.image;img.alt=b.imageAlt||'原文插图';img.loading='lazy';f.append(img);frag.append(f);return;
  }
  const embed=(b.embed||(/youtube-nocookie\.com\/embed\/([A-Za-z0-9_-]{11})/.exec(b.embedUrl||'')||[])[1]);
  if(embed&&/^[A-Za-z0-9_-]{11}$/.test(embed)){
   const f=document.createElement('figure');f.className='story-media';f.dataset.index=i;
   const frame=document.createElement('iframe');frame.title='原文嵌入的视频';frame.loading='lazy';
   frame.src='https://www.youtube-nocookie.com/embed/'+embed;frame.sandbox='allow-scripts allow-same-origin allow-presentation';frame.allow='fullscreen; picture-in-picture';frame.allowFullscreen=true;f.append(frame);frag.append(f);return;
  }
  if(b.imageMissing){const el=document.createElement('div');el.className='omission-inline';el.dataset.index=i;el.textContent='[原文图片未能从离线文件中恢复]';frag.append(el);return}
  if(b.spacer){const el=document.createElement('div');el.className='scene-space';el.dataset.index=i;el.style.height=(Number.isFinite(b.spacerHeight)?b.spacerHeight:Math.min(100,14*b.spacer))+'px';frag.append(el);return}
  if(b.heading){const h=document.createElement('h2');h.className='story-inner-heading';h.dataset.index=i;h.textContent=value||'（章节标题待译）';if(['left','center','right'].includes(b.align))h.style.textAlign=b.align;if(b.sourceEmphasis)h.style.fontStyle='italic';frag.append(h);return}
  if(b.ko==='＊'||b.ko==='*'||value==='＊'||value==='§'){const el=document.createElement('div');el.className='scene-break';el.dataset.index=i;el.textContent=value==='§'?'§':'＊';frag.append(el);return}
  if(!value){if(b.ko||b.koOnly){unfinished++;frag.append(textParagraph('（本段中文待译）',b,i))}return}
  printed++;frag.append(textParagraph(value,b,i));
 });
 if(!frag.childNodes.length){const p=document.createElement('p');p.textContent='没有找到匹配内容';frag.append(p)}
 box.replaceChildren(frag);$('#article-count').textContent=printed+' 段中文';
 $('#unfinished-note').textContent=unfinished?'本章有 '+unfinished+' 段中文待补，未把韩文原文冒充译文。':'';
 show($('#unfinished-note'),unfinished>0);
 chapterNav();
}
function importChineseHtmlStory(html,entry){
 const doc=new DOMParser().parseFromString(html,'text/html');
 const article=doc.querySelector('article');
 if(!article)throw Error('中文章节 HTML 缺少 article');
 const blocks=Array.from(article.children).map((node,i)=>{
  if(node.tagName==='FIGURE'){
   const img=node.querySelector('img[src]');if(img)return {image:img.getAttribute('src'),imageAlt:img.getAttribute('alt')||'原文插图',sourceIndex:i};
   const frame=node.querySelector('iframe[src]');if(frame)return {embedUrl:frame.getAttribute('src'),sourceIndex:i};
   return null;
  }
  if(node.tagName==='P'){
   if(node.classList.contains('space')||node.classList.contains('blank'))return {spacer:1,spacerHeight:parseFloat(node.style.minHeight)||parseFloat(node.style.height)||32,sourceIndex:i};
   const val=node.textContent.trim();
   if(!val)return {spacer:1,spacerHeight:24,sourceIndex:i};
   const runs=Array.from(node.childNodes).filter(x=>x.textContent).map(x=>({
    text:x.textContent,bold:x.nodeType===1&&['STRONG','B'].includes(x.tagName),
    italic:x.nodeType===1&&['EM','I'].includes(x.tagName)}));
   return {zh:val,sourceIndex:i,align:node.style.textAlign||'left',textIndent:node.style.textIndent||'',
    sourceMarginZero:node.style.marginTop==='0px',sourceFontSize:node.style.fontSize||'',
    bold:node.classList.contains('bold')||node.style.fontWeight==='700',italic:node.classList.contains('italic')||node.style.fontStyle==='italic',
    runs:runs.some(x=>x.bold||x.italic)?runs:undefined};
  }
  return null;
 }).filter(Boolean);
 if(!blocks.length)throw Error('中文章节没有正文');
 return {id:entry.path,title:{zh:entry.zh,ko:entry.ko},author:entry.author,
  series:entry.series,translationStatus:'zh-complete',sourceAudit:{indentMode:'none',fromTranslatedHtml:true},blocks};
}
async function load(id,{resume=false,replace=false}={}){
 const layoutPage=BUILTINS[id]?.layoutPage;
 if(layoutPage){
  set('last-story',id);
  window.location[replace?'replace':'assign']('./stories/'+layoutPage);
  return;
 }
 try{
  if(currentId && activeView==='reader' && !restoring && !searchText){
    clearTimeout(saveTimer);set('scroll:'+currentId,window.scrollY);
  }
  restoring=true;const b=BUILTINS[id];let data;
  if(b){const response=await fetch('./stories/'+b.path+'?v=20261118-groomsman');
   if(!response.ok)throw Error('HTTP '+response.status);
   if(b.path.endsWith('.html'))data=importChineseHtmlStory(await response.text(),b);
   else if(b.path.endsWith('.json.gz')){
    if(typeof DecompressionStream==='undefined')throw Error('当前浏览器不支持压缩章节，请更新浏览器');
    const stream=new Blob([await response.arrayBuffer()]).stream().pipeThrough(new DecompressionStream('gzip'));
    data=await new Response(stream).json();
   } else data=await response.json();
  }else data=get('story-'+id,null);
  if(!data||!Array.isArray(data.blocks))throw Error('文章数据不存在');
  const old=get('translations:'+id,{});
  Object.entries(old).forEach(([k,t])=>{if(data.blocks[+k]&&t?.zh&&!data.blocks[+k].zh)data.blocks[+k].zh=t.zh});
  current=data;currentId=id;searchText='';$('#search-input').value='';
  const y=resume?Number(get('scroll:'+id,0))||0:0;
  set('last-story',id);lastY=y;
  render();view('reader');
  updateRoute('?story='+encodeURIComponent(id),replace);
  window.scrollTo(0,y);
  requestAnimationFrame(()=>{window.scrollTo(0,y);
   requestAnimationFrame(()=>window.scrollTo(0,y));
   setTimeout(()=>{window.scrollTo(0,y);restoring=false},100);
  });
 }catch(e){restoring=false;notify('打开失败：'+e.message);goShelf(false)}
}
$('#brand').addEventListener('click',()=>goShelf());
$('#shelf-trigger').addEventListener('click',()=>goShelf());
$('#series-back').addEventListener('click',()=>goShelf());
$('#reader-back').addEventListener('click',()=>{const b=BUILTINS[currentId];if(b)openBook(bookKey(b,currentId));else goShelf()});
$('#type-trigger').addEventListener('click',()=>$('#type-panel').classList.toggle('hidden'));
$('#font-minus').addEventListener('click',()=>resize(-.08));
$('#font-plus').addEventListener('click',()=>resize(.08));
function resize(diff){font=Math.max(.78,Math.min(1.7,Math.round((font+diff)*100)/100));document.documentElement.style.setProperty('--scale',font);set('simple-font-size',font)}
$('#search-trigger').addEventListener('click',()=>$('#search-panel').classList.toggle('hidden'));
$('#search-input').addEventListener('input',e=>{searchText=e.target.value.trim().toLowerCase();render();window.scrollTo(0,0)});
$('#search-clear').addEventListener('click',()=>{searchText='';$('#search-input').value='';render();show($('#search-panel'),false)});
window.addEventListener('scroll',()=>{if(restoring||activeView!=='reader'||!currentId||searchText)return;clearTimeout(saveTimer);saveTimer=setTimeout(()=>{lastY=window.scrollY;set('scroll:'+currentId,lastY)},200)},{passive:true});
document.documentElement.style.setProperty('--scale',font);
function routeFromUrl(){
 const params=new URLSearchParams(location.search);
 const story=params.get('story'),book=params.get('book');
 if(story&&entryInfo(story)){load(story,{resume:false,replace:true});return}
 if(book&&chaptersByBook.has(book)){openBook(book,false);return}
 goShelf(false);
}
window.addEventListener('popstate',routeFromUrl);
routeFromUrl();
})();
