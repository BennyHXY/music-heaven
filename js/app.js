document.addEventListener("DOMContentLoaded", () => {
  // DOM元素
  const audioPlayer = document.getElementById("audio-player");
  const songListEl = document.getElementById("song-list");
  const playBtn = document.getElementById("play-btn");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const songTitleEl = document.getElementById("song-title");
  const songArtistEl = document.getElementById("song-artist");
  const coverImage = document.getElementById("cover-image");
  const shuffleBtn = document.getElementById("shuffle-btn");
  const mvBtn = document.getElementById("mv-btn");
  const progressBar = document.getElementById("progress-bar");
  const currentTimeEl = document.getElementById("current-time");
  const durationEl = document.getElementById("duration");
  const volumeBar = document.getElementById("volume-bar");
  const volumeIcon = document.querySelector(".volume-control i");

  // 歌曲数据库
  const songsDatabase = [
    // My Heart Will Go On - Céline Dion
    {
      filename: "My Heart Will Go On - Céline Dion.mp3",
      path: "assets/songs/My Heart Will Go On - Céline Dion.mp3",
      cover: "assets/images/My-Heart-Will-Go-On.jpg",
      artist: "Céline Dion",
      title: "My Heart Will Go On",
      lyrics:
        "[00:00.000]My Heart Will Go On (Love Theme from \"Titanic\") - Céline Dion\n[00:10.140]Written by：Will Jennings/Nick Vestuto\n[00:20.280]每一个夜晚，在我的梦里\n[00:20.285]Every night in my dreams\n[00:24.480]我看见你，我感觉到你\n[00:24.483]I see you I feel you\n[00:29.740]我懂得你的心\n[00:29.741]That is how I know you go on\n[00:39.580]跨越我们\n[00:39.583]Far across the distance\n[00:43.840]And spaces between us\n[00:43.840]心灵的空间\n[00:49.250]你向我显现你的来临\n[00:49.253]You have come to show you go on\n[00:58.860]无论你如何远离我\n[00:58.863]Near far wherever you are\n[01:07.480]我相信我心已相随\n[01:07.483]I believe that the heart does go on\n[01:18.440]你再次敲开我的心扉\n[01:18.441]Once more you open the door\n[01:26.860]And you're here in my heart and\n[01:26.860]你融入我的心灵\n[01:32.280]我心与你同往 与你相随\n[01:32.283]My heart will go on and on\n[01:47.490]爱每时每刻在触摸我们\n[01:47.499]Love can touch us one time\n[01:51.670]为着生命最后的时刻\n[01:51.679]And last for a lifetime\n[01:57.200]不愿失去，直到永远\n[01:57.206]And never let go till we're gone\n[02:06.910]Love was when I loved you\n[02:06.910]爱就是当我爱着你时的感觉\n[02:11.100]我牢牢把握住那真实的一刻\n[02:11.107]One true time I'd hold to\n[02:16.500]在我的生命里，爱无止境\n[02:16.508]In my life we'll always go on\n[02:26.240]无论你离我多么遥远\n[02:26.246]Near far wherever you are\n[02:34.630]我相信我心同往\n[02:34.636]I believe that the heart does go on\n[02:45.690]你敲开我的心扉\n[02:45.698]Once more you open the door\n[02:54.120]你融入我的心灵\n[02:54.126]And you're here in my heart and\n[02:59.560]我心与你同往，我心与你相依\n[02:59.566]My heart will go on and on\n[03:24.400]你就在我身旁，以至我全无畏惧\n[03:24.406]You're here there's nothing I fear\n[03:32.860]我知道我心与你相依\n[03:32.869]And I know that my heart will go on\n[03:43.780]我们永远相携而行\n[03:43.786]We'll stay forever this way\n[03:52.360]在我心中你安然无恙\n[03:52.361]You are safe in my heart\n[03:56.580]我心属于你，爱无止境\n[03:56.582]And my heart will go on and on",
      mvUrl: "./assets/videos/我心永恒.mp4",
    },
    // Taylor Swift - Love Story
    {
      filename: "Taylor Swift - Love Story.mp3",
      path: "assets/songs/Taylor Swift - Love Story.mp3",
      cover: "assets/images/love-story.jpg",
      artist: "Taylor Swift",
      title: "Love Story",
      lyrics:
        "[00:00.000]Love Story - Taylor Swift\n[00:04.050]Lyrics by：Taylor Swift\n[00:08.100]Composed by：Taylor Swift\n[00:12.150]Produced by：Nathan Chapman/Taylor Swift\n[00:16.200]当我第一次看见你的时候 我们都还年轻\n[00:16.206]We were both young when I first saw you\n[00:19.930]我闭上眼睛 一幕幕往事又在脑海中重现\n[00:19.939]I close my eyes and the flashback starts\n[00:23.520]我站在阳台上 空气里浓浓的是夏天的味道\n[00:23.525]I'm standing there on a balcony in summer air\n[00:32.360]看见灯火 看见热闹的舞会 华丽的盛装\n[00:32.362]See the lights see the party the ball gowns\n[00:36.380]See you make your way through the crowd\n[00:36.380]看见你费劲地从人群中挤出来\n[00:39.560]对我打招呼\n[00:39.561]And say hello\n[00:43.510]那时的我全然不知\n[00:43.519]Little did I know\n[00:48.260]你就是罗密欧 那个对着我家窗户扔小石子儿的人\n[00:48.263]That you were Romeo you were throwing pebbles\n[00:52.000]我爸爸气急败坏地\n[00:52.008]And my daddy said\n[00:53.450]叫你离我远一点\n[00:53.451]Stay away from Juliet\n[00:55.720]我却蜷坐在楼梯间里偷偷地抹眼泪\n[00:55.724]And I was crying on the staircase\n[00:58.520]在心底里祈求你不要离开\n[00:58.523]Begging you please don't go\n[01:03.060]我说\n[01:03.061]And I said\n[01:04.560]罗密欧 带我走 一起去到一个我们可以相依相偎的地方\n[01:04.566]Romeo take me somewhere we can be alone\n[01:08.640]我一直在等待 只有逃离才能让我们摆脱束缚\n[01:08.646]I'll be waiting all there's left to do is run\n[01:12.720]You'll be the prince and I'll be the princess\n[01:12.720]我们就可以像王子和公主一样\n[01:16.670]这是多么美好的爱情故事呀 亲爱的 答应我吧\n[01:16.673]It's a love story baby just say yes\n[01:24.550]于是 我偷偷摸摸地溜到小花园去见你\n[01:24.551]So I sneak out to the garden to see you\n[01:28.840]我们压抑着声息 被他们发现我们就完蛋了\n[01:28.842]We keep quiet 'cause we're dead if they knew\n[01:32.110]那么闭上你的双眼 逃避这个喧嚣的尘世 即使只有如此短暂的一刻\n[01:32.111]So close your eyes escape this town for a little while\n[01:40.690]因为你是罗密欧 我们便像红字里的主人公 我们的爱情不被人接受\n[01:40.691]'Cause you were Romeo I was a scarlet letter\n[01:44.360]And my daddy said\n[01:44.360]我爸爸气急败坏地\n[01:45.960]叫你离我远一点\n[01:45.961]Stay away from Juliet\n[01:48.150]但我又怎么能够承受没有你的痛苦\n[01:48.156]But you were everything to me\n[01:50.470]在心底里祈求你不要离开\n[01:50.475]I was begging you please don't go\n[01:55.450]我说 罗密欧 带我走 一起去到一个我们可以相依相偎的地方\n[01:55.453]And I said Romeo take me somewhere we can be alone\n[02:01.100]我一直在等待 只有逃离才能让我们摆脱束缚\n[02:01.101]I'll be waiting all there's left to do is run\n[02:05.120]我们就可以像王子和公主一样\n[02:05.123]You'll be the prince and I'll be the princess\n[02:09.190]这是多么美好的爱情故事呀 亲爱的 答应我吧\n[02:09.194]It's a love story baby just say yes\n[02:13.240]罗密欧 拯救我痛苦的灵魂吧 他们总在试图左右我的思想\n[02:13.249]Romeo save me they're trying to tell me how to feel\n[02:17.480]我们的爱情面对着重重的困难 却无比的忠诚坚贞\n[02:17.486]This love is difficult but it's real\n[02:21.270]不要害怕 我们终究会冲破困境\n[02:21.274]Don't be afraid we'll make it out of this mess\n[02:25.240]这是多么美好的爱情故事呀 亲爱的 答应我吧\n[02:25.249]It's a love story baby just say yes\n[02:32.668]Oh oh\n[02:44.360]我厌倦了似乎无穷无尽的等待\n[02:44.365]I got tired of waiting\n[02:48.560]渐渐开始怀疑你是否会如期出现在我面前\n[02:48.566]Wondering if you were ever coming around\n[02:52.230]曾经坚定的信念 也渐渐开始动摇\n[02:52.235]My faith in you was fading\n[02:57.150]当我再一次在小镇的郊外与你相会\n[02:57.152]When I met you on the outskirts of town\n[03:00.370]我说\n[03:00.377]And I said\n[03:01.620]罗密欧 救救我 我再也无法承受这孤独的煎熬\n[03:01.624]Romeo save me I've been feeling so alone\n[03:05.640]我一直在等着你 而你却杳然无踪\n[03:05.647]I keep waiting for you but you never come\n[03:09.350]我脑子里乱糟糟的 一片空白 又像是一团浆糊\n[03:09.353]Is this in my head I don't know what to think\n[03:13.260]他此时正虔诚地跪在我的面前 呈出手中的戒指\n[03:13.262]He knelt to the ground and pulled out a ring and said\n[03:17.720]说嫁给我吧 茱丽叶 你再也不会感受到孤独\n[03:17.722]Marry me Juliet you'll never have to be alone\n[03:21.760]我只知道 我爱你\n[03:21.762]I love you and that's all I really know\n[03:25.570]我和你的父亲交谈过了 去挑选一件嫁衣吧\n[03:25.577]I talked to your dad go pick out a white dress\n[03:29.810]It's a love story baby just say yes\n[03:29.810]这是多么美好的爱情故事呀 亲爱的 答应我吧\n[03:37.234]Oh oh\n[03:40.651]Oh oh\n[03:45.730]我第一次看见你的时候 那时我们还年轻\n[03:45.738]'Cause we were both young when I first saw you",
      mvUrl: "./assets/videos/Taylor Swift-Love Story.mp4",
    },

    // 谢安琪 - 喜帖街
    {
      filename: "谢安琪 - 喜帖街.mp3",
      path: "assets/songs/谢安琪 - 喜帖街.mp3",
      cover: "assets/images/谢安琪-binary.jpg",
      artist: "谢安琪",
      title: "喜帖街",
      lyrics:
        "[00:00.000]囍帖街 - 谢安琪\n[00:04.820]词：黄伟文\n[00:09.640]曲：Eric Kwok\n[00:14.467]忘掉种过的花\n[00:17.290]重新的出发\n[00:19.618]放弃理想吧\n[00:23.219]别再看\n[00:24.930]尘封的喜帖\n[00:27.043]你正在要搬家\n[00:30.839]筑得起\n[00:32.519]人应该接受\n[00:34.711]都有日倒下\n[00:37.999]其实没有一种安稳快乐\n[00:42.415]永远也不差\n[00:45.647]就似这一区\n[00:47.663]曾经称得上美满甲天下\n[00:53.567]但霎眼\n[00:55.375]全街的单位\n[00:57.607]快要住满乌鸦\n[01:01.443]好景不会每日常在\n[01:05.195]天梯不可只往上爬\n[01:09.067]爱的人没有一生一世吗\n[01:14.195]大概不需要害怕\n[01:19.556]忘掉爱过的他\n[01:21.822]当初的喜帖金箔\n[01:23.918]印着那位他\n[01:25.726]裱起婚纱照那道墙\n[01:27.998]及一切美丽旧年华\n[01:31.430]明日同步拆下\n[01:35.246]忘掉有过的家\n[01:37.251]小餐枱沙发雪柜\n[01:39.123]及两份红茶\n[01:41.003]温馨的光境不过借出\n[01:43.475]到期拿回吗\n[01:46.747]等不到下一代\n[01:50.020]是吗\n[02:04.926]忘掉砌过的沙\n[02:07.734]回忆的堡垒\n[02:10.143]刹那已倒下\n[02:13.878]面对这坟起的荒土\n[02:17.580]你注定学会潇洒\n[02:21.190]阶砖不会拒绝磨蚀\n[02:25.212]窗花不可幽禁落霞\n[02:29.116]有感情就会一生一世吗\n[02:34.093]又再惋惜有用吗\n[02:39.340]忘掉爱过的他\n[02:41.998]当初的喜帖金箔\n[02:43.935]印着那位他\n[02:45.794]裱起婚纱照那道墙\n[02:47.954]及一切美丽旧年华\n[02:51.298]明日同步拆下\n[02:54.932]忘掉有过的家\n[02:57.267]小餐枱沙发雪柜\n[02:59.210]及两份红茶\n[03:01.138]温馨的光境不过借出\n[03:03.450]到期拿回吗\n[03:06.618]终须会时辰到\n[03:09.998]别怕\n[03:13.566]请放下手里那锁匙\n[03:17.558]好吗",
      mvUrl: "./assets/videos/谢安琪-喜帖街.mp4",
    },
    // 王菲 - 红豆
    {
      filename: "王菲 - 红豆.mp3",
      path: "assets/songs/王菲-红豆.mp3",
      cover: "assets/images/王菲-唱游.jpg",
      artist: "王菲",
      title: "红豆",
      lyrics:
        "[00:00.000]红豆 - 王菲 (Faye Wong)\n[00:04.120]词：林夕\n[00:08.250]曲：柳重言\n[00:12.380]编曲：辛伟力\n[00:16.510]还没好好的感受\n[00:20.532]雪花绽放的气候\n[00:24.952]我们一起颤抖 会更明白\n[00:30.347]什么是温柔\n[00:33.513]还没跟你牵着手\n[00:37.806]走过荒芜的沙丘\n[00:42.055]可能从此以后\n[00:45.303]学会珍惜天长和地久\n[00:50.764]有时候 有时候\n[00:55.017]我会相信一切有尽头\n[00:59.253]相聚离开 都有时候\n[01:03.556]没有什么会永垂不朽\n[01:07.812]可是我 有时候\n[01:12.100]宁愿选择留恋不放手\n[01:16.350]等到风景都看透\n[01:20.728]也许你会陪我 看细水长流\n[01:42.203]还没为你把红豆\n[01:46.368]熬成缠绵的伤口\n[01:50.640]然后一起分享 会更明白\n[01:56.033]相思的哀愁\n[01:59.209]还没好好的感受\n[02:03.505]醒着亲吻的温柔\n[02:07.794]可能在我左右 你才追求\n[02:13.169]孤独的自由\n[02:18.472]有时候 有时候\n[02:22.843]我会相信一切有尽头\n[02:27.085]相聚离开 都有时候\n[02:31.379]没有什么会永垂不朽\n[02:35.713]可是我 有时候\n[02:39.937]宁愿选择留恋不放手\n[02:44.277]等到风景都看透\n[02:48.544]也许你会陪我 看细水长流\n[03:07.882]有时候 有时候\n[03:12.130]我会相信一切有尽头\n[03:16.370]相聚离开 都有时候\n[03:20.690]没有什么会永垂不朽\n[03:24.978]可是我 有时候\n[03:29.258]宁愿选择留恋不放手\n[03:33.555]等到风景都看透\n[03:37.841]也许你会陪我看细水长流",
      mvUrl: "./assets/videos/红豆-王菲.mp4",
    },
    // 邓紫棋 - 光年之外
    {
      filename: "邓紫棋 - 光年之外.mp3",
      path: "assets/songs/邓紫棋-光年之外.mp3",
      cover: "assets/images/光年之外.jpg",
      artist: "邓紫棋",
      title: "光年之外",
      lyrics:
        "[00:00.000]光年之外 (G.E.M.重生版) - G.E.M. 邓紫棋\n[00:04.953]词：G.E.M.邓紫棋\n[00:07.155]曲：G.E.M.邓紫棋\n[00:09.357]制作人：G.E.M.邓紫棋/刘卓\n[00:12.934]感受停在我发端的指尖\n[00:16.838]如何瞬间冻结时间\n[00:23.630]记住望着我坚定的双眼\n[00:27.750]也许已经没有明天\n[00:34.211]面对浩瀚的星海\n[00:36.805]我们微小得像尘埃\n[00:39.316]漂浮在一片无奈\n[00:45.156]缘分让我们相遇乱世以外\n[00:50.572]命运却要我们危难中相爱\n[00:56.070]也许未来遥远在光年之外\n[01:01.500]我愿守候未知里\n[01:04.089]为你等待\n[01:05.591]我没想到\n[01:06.879]为了你我能疯狂到\n[01:11.126]山崩海啸\n[01:12.311]没有你根本不想逃\n[01:16.439]我的大脑\n[01:17.775]为了你已经疯狂到\n[01:21.942]脉搏心跳\n[01:23.238]没有你根本不重要\n[01:29.191]一双围在我胸口的臂弯\n[01:33.198]足够抵挡 天旋地转\n[01:39.998]一种执迷不放手的倔强\n[01:44.118]足以点燃 所有希望\n[01:50.555]宇宙磅礴而冷漠\n[01:53.200]我们的爱微小却闪烁\n[01:55.666]颠簸却如此忘我\n[02:01.525]缘分让我们相遇乱世以外\n[02:06.923]命运却要我们危难中相爱\n[02:12.386]也许未来遥远在光年之外\n[02:17.834]我愿守候未知里\n[02:20.377]为你等待\n[02:21.894]我没想到\n[02:23.254]为了你我能疯狂到\n[02:27.366]山崩海啸\n[02:28.710]没有你根本不想逃\n[02:32.838]我的大脑\n[02:34.184]为了你已经疯狂到\n[02:38.262]脉搏心跳\n[02:39.599]没有你根本不重要\n[02:44.305]也许航道以外\n[02:49.983]是醒不来的梦\n[02:56.880]乱世以外\n[03:00.856]是纯粹的相拥\n[03:05.688]我没想到\n[03:06.928]为了你我能疯狂到\n[03:11.023]山崩海啸\n[03:12.424]没有你根本不想逃\n[03:16.504]我的大脑\n[03:17.744]为了你已经疯狂到\n[03:21.929]脉搏心跳\n[03:23.264]没有你根本不重要\n[03:28.055]相遇乱世以外\n03:33.525]危难中相爱\n[03:38.829]相遇乱世以外\n[03:44.338]危难中相爱\n[03:49.266]我没想到\n[03:51.639]混音：Richard Furch @ mixHaus studios, Los Angeles\n[03:52.377]母带：黄可爱\n[03:52.547]版权所有，翻版必究",
      mvUrl: "./assets/videos/光年之外-G.E.M.邓紫棋.mp4",
    },
    // 林俊杰 - 江南
    {
      filename: "林俊杰 - 江南.mp3",
      path: "assets/songs/林俊杰-江南.mp3",
      cover: "./assets/images/第二天堂（江南）.jpg",
      artist: "林俊杰",
      title: "江南",
      lyrics:
        "[00:00.000]江南 - 林俊杰 (JJ Lin)\n[00:09.280]词：李瑞洵\n[00:18.560]曲：林俊杰\n[00:27.850]编曲：蔡政勋/陈建玮\n[00:37.137]风到这里就是黏\n[00:40.567]黏住过客的思念\n[00:45.037]雨到了这里缠成线\n[00:48.687]缠着我们留恋人世间\n[00:53.027]你在身边就是缘\n[00:56.547]缘分写在三生石上面\n[01:01.077]爱有万分之一甜\n[01:04.587]宁愿我就葬在这一点\n[01:08.907]圈圈圆圆圈圈\n[01:10.877]天天年年天天的我\n[01:13.727]深深看你的脸\n[01:16.027]生气的温柔\n[01:18.057]埋怨的温柔的脸\n[01:24.177]不懂爱恨情愁煎熬的我们\n[01:27.807]都以为相爱就像风云的善变\n[01:32.007]相信爱一天抵过永远\n[01:36.737]在这一刹那冻结了时间\n[01:40.266]不懂怎么表现温柔的我们\n[01:43.946]还以为殉情只是古老的传言\n[01:48.096]离愁能有多痛痛有多浓\n[01:52.346]当梦被埋在江南烟雨中\n[01:55.566]心碎了才懂\n[02:21.276]圈圈圆圆圈圈\n[02:22.816]天天年年天天的我\n[02:25.856]深深看你的脸\n[02:28.116]生气的温柔\n[02:30.206]埋怨的温柔的脸\n[02:36.086]不懂爱恨情愁煎熬的我们\n[02:39.846]都以为相爱就像风云的善变\n[02:43.916]相信爱一天抵过永远\n[02:48.246]在这一刹那冻结了时间\n[02:52.206]不懂怎么表现温柔的我们\n[02:55.816]还以为殉情只是古老的传言\n[02:59.976]离愁能有多痛痛有多浓\n[03:04.346]当梦被埋在江南烟雨中\n[03:07.626]心碎了才懂\n[03:20.135]相信爱一天抵过永远\n[03:24.405]在这一刹那冻结了时间\n[03:28.515]不懂怎么表现温柔的我们\n[03:32.155]还以为殉情只是古老的传言\n[03:36.215]离愁能有多痛痛有多浓\n[03:40.395]当梦被埋在江南烟雨中\n[03:45.695]心碎了才懂",
      mvUrl: "./assets/videos/林俊杰-江南.mp4",
    },
    // Beyond - 海阔天空
    {
      filename: "Beyond - 海阔天空.mp3",
      path: "assets/songs/Beyond - 海阔天空.mp3",
      cover: "assets/images/海阔天空.jpg",
      artist: "Beyond",
      title: "海阔天空",
      lyrics:
        "[00:00.000]海阔天空 - BEYOND\n[00:07.256]词：黄家驹\n[00:13.302]曲：黄家驹\n[00:19.349]今天我\n[00:22.999]寒夜里看雪飘过\n[00:26.011]怀着冷却了的心窝飘远方\n[00:31.852]风雨里追赶\n[00:34.920]雾里分不清影踪\n[00:38.008]天空海阔你与我\n[00:41.111]可会变\n[00:42.354]谁没在变\n[00:44.526]多少次\n[00:47.841]迎着冷眼与嘲笑\n[00:50.878]从没有放弃过心中的理想\n[00:56.608]一刹那恍惚\n[00:59.854]若有所失的感觉\n[01:02.944]不知不觉已变淡\n[01:06.062]心里爱\n[01:07.201]谁明白我\n[01:09.637]原谅我这一生不羁放纵爱自由\n[01:16.623]也会怕有一天会跌倒oh no\n[01:22.847]背弃了理想谁人都可以\n[01:29.102]哪会怕有一天只你共我\n[01:43.645]今天我\n[01:46.988]寒夜里看雪飘过\n[01:50.142]怀着冷却了的心窝飘远方\n[01:55.886]风雨里追赶\n[01:59.102]雾里分不清影踪\n[02:02.253]天空海阔你与我\n[02:05.357]可会变\n[02:06.788]谁没在变\n[02:08.900]原谅我这一生不羁放纵爱自由\n[02:15.908]也会怕有一天会跌倒oh no\n[02:22.163]背弃了理想谁人都可以\n[02:28.372]哪会怕有一天只你共我oh yeah\n[03:09.268]仍然自由自我\n[03:12.758]永远高唱我歌\n[03:15.915]走遍千里\n[03:20.613]原谅我这一生不羁放纵爱自由\n[03:27.622]也会怕有一天会跌倒oh no\n[03:33.907]背弃了理想谁人都可以\n[03:40.137]哪会怕有一天只你共我\n[03:46.331]背弃了理想谁人都可以\n[03:52.604]哪会怕有一天只你共我oh yeah\n[03:58.174]原谅我这一生不羁放纵爱自由\n[04:03.551]Oh yeah\n[04:05.047]也会怕有一天会跌倒\n[04:11.247]背弃了理想谁人都可以\n[04:17.498]哪会怕有一天只你共我",
      mvUrl: "./assets/videos/BEYOND - 海阔天空.mp4",
    },
    // 蔡健雅 - 红色高跟鞋
    {
      filename: "蔡健雅 - 红色高跟鞋.mp3",
      path: "assets/songs/蔡健雅-红色高跟鞋.mp3",
      cover: "assets/images/Tanya-若你看到他.jpg",
      artist: "蔡健雅",
      title: "红色高跟鞋",
      lyrics:
        "[00:00.000]红色高跟鞋 - 蔡健雅 (Tanya Chua)\n[00:07.580]词：蔡健雅\n[00:15.160]曲：蔡健雅\n[00:22.753]该怎么去形容你最贴切\n[00:28.159]拿什么跟你作比较才算特别\n[00:33.602]对你的感觉 强烈\n[00:36.315]却又不太了解 只凭直觉\n[00:42.683]你像窝在被子里的舒服\n[00:47.905]却又像风捉摸不住\n[00:53.102]像手腕上散发的香水味\n[00:58.745]像爱不释手的 红色高跟鞋\n[01:17.415]该怎么去形容你最贴切\n[01:22.606]拿什么跟你作比较才算特别\n[01:28.090]对你的感觉 强烈\n[01:30.824]却又不太了解 只凭直觉\n[01:37.255]你像窝在被子里的舒服\n[01:42.426]却又像风捉摸不住\n[01:47.576]像手腕上散发的香水味\n[01:53.283]像爱不释手的 红色高跟鞋\n[02:15.329]你像窝在被子里的舒服\n[02:20.699]却又像风 捉摸不住\n[02:25.791]像手腕上散发的香水味\n[02:31.446]像爱不释手的\n[02:36.654]我爱你有种左灯右行的冲突\n[02:42.493]疯狂却怕没有退路\n[02:47.568]你能否让我停止这种追逐\n[02:53.767]就当那双 最后唯一的\n[02:58.581]红色高跟鞋",
      mvUrl: "./assets/videos/红色高跟鞋-蔡健雅.mp4",
    },
    // 陈奕迅 - 富士山下.mp3
    {
      filename: "陈奕迅 - 富士山下.mp3",
      path: "assets/songs/富士山下-陈奕迅.mp3",
      cover: "assets/images/eason-fssx.jpg",
      artist: "陈奕迅",
      title: "富士山下",
      lyrics:
        "[00:00.000]富士山下 - 陈奕迅 (Eason Chan)\n[00:07.430]词：林夕\n[00:14.870]曲：泽日生\n[00:22.314]拦路雨偏似雪花\n[00:24.680]饮泣的你冻吗\n[00:26.886]这风褛我给你磨到有襟花\n[00:31.377]连调了职也不怕\n[00:33.741]怎么始终牵挂\n[00:36.014]苦心选中今天想车你回家\n[00:40.545]原谅我不再送花\n[00:42.879]伤口应要结疤\n[00:45.100]花瓣铺满心里坟场才害怕\n[00:49.655]如若你非我不嫁\n[00:51.997]彼此终必火化\n[00:54.327]一生一世等一天需要代价\n[00:58.826]谁都只得那双手\n[01:01.168]靠拥抱亦难任你拥有\n[01:04.010]要拥有必先懂失去怎接受\n[01:08.534]曾沿着雪路浪游\n[01:10.866]为何为好事泪流\n[01:13.124]谁能凭爱意要富士山私有\n[01:17.746]何不把悲哀感觉\n[01:19.695]假设是来自你虚构\n[01:22.285]试管里找不到它染污眼眸\n[01:26.854]前尘硬化像石头\n[01:29.129]随缘地抛下便逃走\n[01:34.483]我绝不罕有\n[01:36.455]往街里绕过一周\n[01:38.929]我便化乌有\n[01:43.144]情人节不要说穿\n[01:45.495]只敢抚你发端\n[01:47.721]这种姿态可会令你更心酸\n[01:52.232]留在汽车里取暖\n[01:54.530]应该怎么规劝\n[01:56.838]怎么可以将手腕忍痛划损\n[02:01.354]人活到几岁算短\n[02:03.686]失恋只有更短\n[02:05.999]归家需要几里路谁能预算\n[02:10.540]忘掉我跟你恩怨\n[02:12.810]樱花开了几转\n[02:15.151]东京之旅一早比一世遥远\n[02:19.607]谁都只得那双手\n[02:21.944]靠拥抱亦难任你拥有\n[02:24.837]要拥有必先懂失去怎接受\n[02:29.381]曾沿着雪路浪游\n[02:31.702]为何为好事泪流\n[02:33.969]谁能凭爱意要富士山私有\n[02:38.482]何不把悲哀感觉\n[02:40.478]假设是来自你虚构\n[02:43.126]试管里找不到它染污眼眸\n[02:47.653]前尘硬化像石头\n[02:49.978]随缘地抛下便逃走\n[02:54.659]我绝不罕有\n[02:56.807]往街里绕过一周\n[02:59.608]我便化乌有\n[03:03.816]谁都只得那双手\n[03:06.157]靠拥抱亦难任你拥有\n[03:09.125]要拥有必先懂失去怎接受\n[03:13.864]曾沿着雪路浪游\n[03:16.182]为何为好事泪流\n[03:18.618]谁能凭爱意要富士山私有\n[03:23.300]何不把悲哀感觉\n[03:25.316]假设是来自你虚构\n[03:27.951]试管里找不到它染污眼眸\n[03:32.723]前尘硬化像石头\n[03:35.073]随缘地抛下便逃走\n[03:41.635]我绝不罕有\n[03:43.893]往街里绕过一周\n[03:47.123]我便化乌有\n[03:52.424]你还嫌不够\n[03:54.380]我把这陈年风褛\n[03:57.281]送赠你解咒",
      mvUrl: "./assets/videos/富士山下-陈奕迅.mp4",
    },
    // 周深 - 大鱼
    {
      filename: "周深 - 大鱼.mp3",
      path: "assets/songs/周深-大鱼.mp3",
      cover: "assets/images/大鱼-周深.jpg",
      artist: "周深",
      title: "大鱼",
      lyrics:
        "[00:00.000]大鱼 - 周深\n[00:14.420]词：尹约\n[00:28.850]曲：钱雷\n[00:43.277]海浪无声将夜幕深深淹没\n[00:50.097]漫过天空尽头的角落\n[00:56.796]大鱼在梦境的缝隙里游过\n[01:03.766]凝望你沉睡的轮廓\n[01:09.886]看海天一色 听风起雨落\n[01:16.486]执子手吹散苍茫茫烟波\n[01:23.616]大鱼的翅膀 已经太辽阔\n[01:31.095]我松开时间的绳索\n[01:37.305]怕你飞远去 怕你离我而去\n[01:43.875]更怕你永远停留在这里\n[01:50.765]每一滴泪水 都向你流淌去\n[01:58.584]倒流进天空的海底\n[02:19.117]海浪无声将夜幕深深淹没\n[02:25.867]漫过天空尽头的角落\n[02:32.766]大鱼在梦境的缝隙里游过\n[02:39.586]凝望你沉睡的轮廓\n[02:45.636]看海天一色 听风起雨落\n[02:52.416]执子手吹散苍茫茫烟波\n[02:59.305]大鱼的翅膀 已经太辽阔\n[03:07.085]我松开时间的绳索\n[03:13.095]看你飞远去 看你离我而去\n[03:19.865]原来你生来就属于天际\n[03:26.685]每一滴泪水 都向你流淌去\n[03:34.513]倒流回最初的相遇",
      mvUrl: "./assets/videos/大鱼-周深.mp4",
    },
    // 周杰伦 - 晴天
    {
      filename: "周杰伦 - 晴天.mp3",
      path: "assets/songs/周杰伦-晴天.mp3",
      cover: "./assets/images/周杰伦-叶惠美.jpg",
      artist: "周杰伦",
      title: "晴天",
      lyrics:
        "[00:00.000]晴天 - 周杰伦 (Jay Chou)\n[00:02.250]词：周杰伦\n[00:04.500]曲：周杰伦\n[00:06.750]编曲：周杰伦\n[00:09.000]制作人：周杰伦\n[00:11.250]合声：周杰伦\n[00:13.500]合声编写：周杰伦\n[00:15.750]吉他：蔡科俊Again\n[00:18.000]贝斯：陈任佑\n[00:20.250]鼓：陈柏州\n[00:22.510]录音助理：刘勇志\n[00:24.760]录音工程：杨瑞代（Alfa Studio）\n[00:27.010]混音工程：杨大纬（杨大纬录音工作室）\n[00:29.264]故事的小黄花\n[00:32.710]从出生那年就飘着\n[00:36.247]童年的荡秋千\n[00:39.752]随记忆一直晃到现在\n[00:42.917]Re So So Si Do Si La\n[00:45.934]So La Si Si Si Si La Si La So\n[00:49.874]吹着前奏望着天空\n[00:53.206]我想起花瓣试着掉落\n[00:56.726]为你翘课的那一天\n[00:58.838]花落的那一天\n[01:00.607]教室的那一间\n[01:02.322]我怎么看不见\n[01:04.129]消失的下雨天\n[01:05.817]我好想再淋一遍\n[01:09.996]没想到失去的勇气我还留着\n[01:16.126]好想再问一遍\n[01:17.979]你会等待还是离开\n[01:24.916]刮风这天我试过握着你手\n[01:30.459]但偏偏雨渐渐大到我看你不见\n[01:38.888]还要多久我才能在你身边\n[01:45.444]等到放晴的那天也许我会比较好一点\n[01:52.875]从前从前有个人爱你很久\n[01:58.543]但偏偏风渐渐把距离吹得好远\n[02:06.947]好不容易又能再多爱一天\n[02:13.508]但故事的最后你好像还是说了拜拜\n[02:34.907]为你翘课的那一天\n[02:36.882]花落的那一天\n[02:38.667]教室的那一间\n[02:40.395]我怎么看不见\n[02:42.154]消失的下雨天\n[02:43.877]我好想再淋一遍\n[02:48.001]没想到失去的勇气我还留着\n[02:54.157]好想再问一遍\n[02:56.030]你会等待还是离开\n[03:02.925]刮风这天我试过握着你手\n[03:08.494]但偏偏雨渐渐大到我看你不见\n[03:16.942]还要多久我才能在你身边\n[03:23.430]等到放晴的那天也许我会比较好一点\n[03:30.877]从前从前有个人爱你很久\n[03:37.142]偏偏风渐渐把距离吹得好远\n[03:44.885]好不容易又能再多爱一天\n[03:51.428]但故事的最后你好像还是说了拜拜\n[03:58.498]刮风这天我试过握着你手\n[04:01.974]但偏偏雨渐渐大到我看你不见\n[04:05.650]还要多久我才能够在你身边\n[04:09.072]等到放晴那天也许我会比较好一点\n[04:12.920]从前从前有个人爱你很久\n[04:15.917]但偏偏雨渐渐把距离吹得好远\n[04:19.389]好不容易又能再多爱一天\n[04:22.863]但故事的最后你好像还是说了拜",
      mvUrl: "./assets/videos/周杰伦-晴天.mp4",
    },

    // 梁咏琪 - 胆小鬼
    {
      filename: "梁咏琪 - 胆小鬼.mp3",
      path: "assets/songs/梁咏琪-胆小鬼.mp3",
      cover: "assets/images/梁詠琪_最愛梁詠琪.jpg",
      artist: "梁咏琪",
      title: "胆小鬼",
      lyrics:
        "[00:00.000]&nbsp;&nbsp胆小鬼 - 梁咏琪(Gigi Leung)\n[00:00.500]作词 : 郑淑妃\n[00:01.000]作曲 : 李偲菘\n[00:02.000]编曲 : 吴庆隆\n[00:17.490]你爱咖啡 低调的感觉\n[00:21.170]偏爱收集的音乐怪得很另类\n[00:26.370]你很特别 每一个小细节\n[00:30.020]哎呀呀呀 如此的对味\n[00:42.620]我怕浪费情绪的错觉\n[00:46.250]讨厌自己像刺猬小心的防备\n[00:51.500]我很反对为失恋掉眼泪\n[00:55.080]哎呀呀呀 离你远一些\n[01:02.900]喜欢看你紧紧皱眉 叫我胆小鬼\n[01:07.090]你的表情大过于朋友的暧昧\n[01:12.380]寂寞的称谓 甜蜜的责备\n[01:15.960]有独一无二专属的特别\n[01:19.900]喜欢看你紧紧皱眉 叫我胆小鬼\n[01:24.140]我的心情就像和情人在斗嘴\n[01:29.080]奇怪的直觉 错误的定位\n[01:32.410]对你 哎呀呀呀 我有点胆怯\n[02:05.310]我怕浪费情绪的错觉\n[02:09.000]讨厌自己像刺猬小心的防备\n[02:14.190]我很反对为失恋掉眼泪\n[02:17.870]哎呀呀呀 离你远一些\n[02:25.630]喜欢看你紧紧皱眉 叫我胆小鬼\n[02:30.460]你的表情大过于朋友的暧昧\n[02:35.150]寂寞的称谓 甜蜜的责备\n[02:38.730]有独一无二专属的特别\n[02:42.610]喜欢看你紧紧皱眉 叫我胆小鬼\n[02:46.850]我的心情就像和情人在斗嘴\n[02:52.450]奇怪的直觉 错误的定位\n[02:55.740]对你 哎呀呀呀 我有点胆怯\n[03:04.110]喜欢看你紧紧皱眉 叫我胆小鬼\n[03:08.350]你的表情大过于朋友的暧昧\n[03:13.300]寂寞的称谓 甜蜜的责备\n[03:17.530]有独一无二专属的特别\n[03:21.410]喜欢看你紧紧皱眉 叫我胆小鬼\n[03:25.560]我的心情就像和情人在斗嘴\n[03:30.550]奇怪的直觉 错误的定位\n[03:33.910]对你 哎呀呀呀 我有点胆怯\n[03:41.730]我在我的世界不能犯规\n[03:50.130]你在你的世界笑我无所谓",
      mvUrl: "./assets/videos/梁咏琪-胆小鬼.mp4",
    },

    // 李荣浩 - 麻雀
    {
      filename: "李荣浩 - 麻雀.mp3",
      path: "assets/songs/李荣浩-麻雀.mp3",
      cover: "assets/images/Sparrow.jpg",
      artist: "李荣浩",
      title: "麻雀",
      lyrics:
        "[00:00.272]麻雀 - 李荣浩\n[00:01.064]词：李荣浩\n[00:01.664]曲：李荣浩\n[00:02.272]编曲：李荣浩\n[00:03.024]制作人：李荣浩\n[00:03.968]吉他：李荣浩\n[00:04.736]贝斯：李荣浩\n[00:05.536]和音编写：李荣浩\n[00:06.636]和音：李荣浩\n[00:07.392]录音师：李荣浩\n[00:08.344]混音师：李荣浩\n[00:09.313]音乐制作助理：青格乐\n[00:10.752]录音工作室：北京一样音乐录音室\n[00:12.946]混音工作室：北京一样音乐录音室\n[00:15.048]母带后期制作人：李荣浩\n[00:16.617]母带后期处理工程师：周天澈\n[00:18.520]母带后期处理录音室：Studio21A\n[00:23.216]山隔壁还是山\n[00:25.618]都有一个伴\n[00:28.729]相信海枯石烂\n[00:31.201]也许我笨蛋\n[00:34.363]飞太慢会落单\n[00:36.849]太快会受伤\n[00:40.117]日子不就都这样\n[00:45.762]天会晴就会暗\n[00:48.170]我早就习惯\n[00:51.306]一日为了三餐\n[00:53.802]不至于寒酸\n[00:56.962]为给你取暖我把翅膀折断\n[01:02.251]我遭遇那些苦难\n[01:05.079]你却不管\n[01:07.622]我飞翔在乌云之中\n[01:11.045]你看着我无动于衷\n[01:13.829]有多少次波涛汹涌\n[01:16.653]在我 心中\n[01:18.805]你飞向了雪山之巅\n[01:22.245]我留在你回忆里面\n[01:25.142]你成仙我替你留守人间\n[01:30.709]麻雀也有明天\n[01:56.363]天会晴就会暗\n[01:58.715]我早就习惯\n[02:01.883]一日为了三餐\n[02:04.380]不至于寒酸\n[02:07.555]为给你取暖我把翅膀折断\n[02:12.841]我遭遇那些苦难\n[02:15.618]你却不管\n[02:18.215]我飞翔在乌云之中\n[02:21.588]你看着我无动于衷\n[02:24.372]有多少次波涛汹涌\n[02:27.276]在我 心中\n[02:29.501]你飞向了雪山之巅\n[02:32.820]我留在你回忆里面\n[02:35.652]你成仙我替你留守人间\n[02:41.148]麻雀也有明天\n[03:06.266]我飞翔在乌云之中\n[03:09.546]你看着我无动于衷\n[03:12.362]有多少次波涛汹涌\n[03:15.362]在我 心中\n[03:17.474]你飞向了雪山之巅\n[03:20.818]我留在你回忆里面\n[03:23.650]你成仙我替你留守人间\n[03:29.114]麻雀也有明天",
      mvUrl: "./assets/videos/李荣浩 - 麻雀.mp4",
    },
    // 倩女幽魂 - 张国荣
    {
      filename: "倩女幽魂 - 张国荣.mp3",
      path: "assets/songs/倩女幽魂-张国荣.mp3",
      cover: "assets/images/倩女幽魂.jpg",
      artist: "张国荣",
      title: "倩女幽魂",
      lyrics:
        "[00:00.000]倩女幽魂 - 张国荣 (Leslie Cheung)\n[00:02.700]词：黄霑\n[00:05.400]曲：黄霑\n[00:08.110]人生路美梦似路长\n[00:16.220]路里风霜风霜扑面干\n[00:24.370]红尘里美梦有几多方向\n[00:32.210]找痴痴梦幻中心爱\n[00:37.560]路随人茫茫\n[00:42.730]人生是美梦与热望\n[00:50.790]梦里依稀依稀有泪光\n[00:59.010]何从何去去觅我心中方向\n[01:06.990]风仿佛在梦中轻叹\n[01:12.290]路和人茫茫\n[02:40.950]人间路快乐少年郎\n[02:49.010]路里崎岖崎岖不见阳光\n[02:57.200]泥尘里快乐有几多方向\n[03:04.980]一丝丝梦幻般风雨\n[03:10.410]路随人茫茫\n[03:15.030]丝丝梦幻般风雨\n[03:20.590]路随人茫茫",
      mvUrl: "./assets/videos/倩女幽魂-张国荣.mp4",
    },
    // 吻别 - 张学友
    {
      filename: "吻别 - 张学友.mp3",
      path: "assets/songs/吻别 - 张学友.mp3",
      cover: "assets/images/吻别.jpg",
      artist: "张学友",
      title: "吻别",
      lyrics:
        "[00:00.000]吻别 - 张学友 (Jacky Cheung)\n[00:09.040]词：何启弘\n[00:18.090]曲：殷文琦\n[00:27.130]编曲：殷文琦\n[00:36.187]前尘往事成云烟\n[00:39.115]消散在彼此眼前\n[00:43.835]就连说过了再见\n[00:47.355]也看不见你有些哀怨\n[00:52.275]给我的一切\n[00:55.395]你不过是在敷衍\n[01:00.305]你笑得越无邪\n[01:02.845]我就会爱你爱得更狂野\n[01:06.525]总在刹那间\n[01:08.435]有一些了解\n[01:10.355]说过的话不可能会实现\n[01:14.385]就在一转眼\n[01:16.305]发现你的脸\n[01:18.355]已经陌生不会再像从前\n[01:22.225]我的世界开始下雪\n[01:26.625]冷得让我无法多爱一天\n[01:30.565]冷得连隐藏的遗憾\n[01:34.785]都那么的明显\n[01:38.015]我和你吻别\n[01:40.165]在无人的街\n[01:42.645]让风痴笑我不能拒绝\n[01:45.765]我和你吻别\n[01:47.985]在狂乱的夜\n[01:50.915]我的心\n[01:52.755]等着迎接伤悲\n[02:34.069]想要给你的思念\n[02:37.089]就像风筝断了线\n[02:41.889]飞不进你的世界\n[02:45.309]也温暖不了你的视线\n[02:50.189]我已经看见\n[02:53.159]一出悲剧正上演\n[02:57.248]剧终没有喜悦\n[03:00.968]我仍然躲在你的梦里面\n[03:04.438]总在刹那间\n[03:06.478]有一些了解\n[03:08.448]说过的话不可能会实现\n[03:12.268]就在一转眼\n[03:14.298]发现你的脸\n[03:16.268]已经陌生不会再像从前\n[03:20.158]我的世界开始下雪\n[03:24.668]冷得让我无法多爱一天\n[03:28.618]冷得连隐藏的遗憾\n[03:32.688]都那么的明显\n[03:35.858]我和你吻别\n[03:38.148]在无人的街\n[03:40.688]让风痴笑我不能拒绝\n[03:43.678]我和你吻别\n[03:46.028]在狂乱的夜\n[03:48.538]我的心\n[03:50.538]等着迎接伤悲\n[03:55.618]我和你吻别\n[03:57.868]在无人的街\n[04:00.318]让风痴笑我不能拒绝\n[04:03.408]我和你吻别\n[04:05.788]在狂乱的夜\n[04:08.238]我的心\n[04:10.318]等着迎接伤悲",
      mvUrl: "./assets/videos/吻别-张学友.mp4",
    },
  ];

  // 播放状态
  let currentSongIndex = 0;
  let currentSong = null;

  let isPlaying = false;
  let isShuffled = false;
  let originalPlaylist = [...songsDatabase];

  // by benny
  const bk = new URLSearchParams(window.location.search);
  const num = bk.get("num");

  if (num) {
    // alert("num");
    currentSongIndex = Number(num);
  }

  // 初始化播放器
  function initPlayer() {
    renderPlaylist(songsDatabase);
    loadSong(songsDatabase[currentSongIndex]);
    setupEventListeners();
  }

  // 设置事件监听器
  function setupEventListeners() {
    // 播放/暂停按钮
    playBtn.addEventListener("click", togglePlay);

    // 上一首/下一首
    prevBtn.addEventListener("click", playPrevious);
    nextBtn.addEventListener("click", playNext);

    // 进度条控制
    progressBar.addEventListener("input", seekAudio);
    audioPlayer.addEventListener("timeupdate", updateProgress);
    audioPlayer.addEventListener("loadedmetadata", updateDuration);
    audioPlayer.addEventListener("ended", playNext);

    // 音量控制
    volumeBar.addEventListener("input", adjustVolume);

    // 随机播放
    shuffleBtn.addEventListener("click", toggleShuffle);

    // MV按钮
    mvBtn.addEventListener("click", openMvPlayer);
  }

  // 渲染播放列表
  function renderPlaylist(songs) {
    songListEl.innerHTML = "";

    songs.forEach((song, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
                <div class="song-item">
                    <img src="${song.cover}" alt="${song.title}" class="song-cover">
                    <div class="song-info">
                        <strong>${song.title}</strong>
                        <span>${song.artist}</span>
                    </div>
                </div>
                <span class="song-duration">4：04</span>
            `;

      li.addEventListener("click", () => {
        currentSongIndex = index;
        loadSong(song);
        playSong();
      });

      songListEl.appendChild(li);
    });
  }

  // 加载歌曲
  function loadSong(song) {
    currentSong = song;
    audioPlayer.src = song.path;

    // 更新UI
    songTitleEl.textContent = song.title;
    songArtistEl.textContent = song.artist;
    coverImage.src = song.cover;
    updateLyrics(song.lyrics);

    // 高亮当前歌曲
    highlightCurrentSong();
  }

  // 播放/暂停切换
  function togglePlay() {
    if (!currentSong) return;

    if (audioPlayer.paused) {
      playSong();
    } else {
      pauseSong();
    }
  }

  // 播放歌曲
  function playSong() {
    audioPlayer
      .play()
      .then(() => {
        isPlaying = true;
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      })
      .catch((error) => {
        console.error("播放失败:", error);
      });
  }

  // 暂停歌曲
  function pauseSong() {
    audioPlayer.pause();
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
  }

  // 播放上一首
  function playPrevious() {
    currentSongIndex =
      (currentSongIndex - 1 + songsDatabase.length) % songsDatabase.length;
    loadSong(songsDatabase[currentSongIndex]);
    playSong();
  }

  // 播放下一首
  function playNext() {
    currentSongIndex = (currentSongIndex + 1) % songsDatabase.length;
    loadSong(songsDatabase[currentSongIndex]);
    playSong();
  }

  // 更新进度条
  function updateProgress() {
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    progressBar.value = audioPlayer.currentTime;
  }

  // 更新总时长
  function updateDuration() {
    durationEl.textContent = formatTime(audioPlayer.duration);
    progressBar.max = audioPlayer.duration;
  }

  // 跳转播放进度
  function seekAudio() {
    audioPlayer.currentTime = progressBar.value;
    updateProgress();
  }

  // 调整音量
  function adjustVolume() {
    audioPlayer.volume = volumeBar.value;
    updateVolumeIcon(audioPlayer.volume);
  }

  // 更新音量图标
  function updateVolumeIcon(volume) {
    if (volume <= 0) {
      volumeIcon.className = "fas fa-volume-mute";
    } else if (volume < 0.5) {
      volumeIcon.className = "fas fa-volume-down";
    } else {
      volumeIcon.className = "fas fa-volume-up";
    }
  }

  // 更新歌词显示
  function updateLyrics(lyricsText) {
    // const lyricsBox = document.getElementById("lyrics-box");
    // lyricsBox.innerHTML = `<p>${lyricsText.split("\n")[0] || "暂无歌词"}</p>`;

    // by benny

    const lyricsBox = document.getElementById("lyricer");
    var lrc = new Lyricer();
    lrc.setLrc(lyricsText);
    lrc.move(100);
    var audio = document.getElementById("audio-player");
    audio.addEventListener("timeupdate", function () {
      lrc.move(audio.currentTime);
    });
    window.addEventListener("lyricerclick", function (e) {
      // console.log("clicked on " + e.detail.time);
      if (e.detail.time > 0) {
        audio.currentTime = e.detail.time;
      }
    });
  }

  // 高亮当前歌曲
  function highlightCurrentSong() {
    document.querySelectorAll("#song-list li").forEach((li) => {
      li.classList.remove("active");
    });

    const currentLi = [...songListEl.children][currentSongIndex];
    if (currentLi) currentLi.classList.add("active");
  }

  // 切换随机播放
  function toggleShuffle() {
    isShuffled = !isShuffled;

    if (isShuffled) {
      shuffleBtn.classList.add("active");
      const shuffled = [...songsDatabase].sort(() => Math.random() - 0.5);
      renderPlaylist(shuffled);
    } else {
      shuffleBtn.classList.remove("active");
      renderPlaylist(originalPlaylist);
    }
  }

  // 打开MV播放器
  function openMvPlayer() {
    if (!currentSong) {
      alert("没有正在播放的歌曲");
      return;
    }

    if (!currentSong.mvUrl) {
      alert("该歌曲没有MV资源");
      return;
    }

    const params = new URLSearchParams({
      mvUrl: currentSong.mvUrl,
      title: currentSong.title,
      artist: currentSong.artist,
      index: currentSongIndex,
    });
    window.location.href = `mv-player.html?${params.toString()}`;
  }

  // 格式化时间 (秒 -> MM:SS)
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  // 初始化播放器
  initPlayer();
});
