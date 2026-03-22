// 格式化时间为 MM:SS
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

// 导出列表中加入formatTime
export { formatTime};

// 从文件名提取歌曲信息
function parseSongInfo(filename) {
    // 示例: "周杰伦 - 晴天.mp3" => {artist: "周杰伦", title: "晴天"}
    const parts = filename.replace('.mp3', '').split(' - ');
    return {
        artist: parts.length > 1 ? parts[0] : '未知艺术家',
        title: parts.length > 1 ? parts[1] : parts[0]
    };
}

// 模拟获取歌词
async function fetchLyrics(songTitle) {
    // 实际项目中这里应该是API调用
    return new Promise(resolve => {
        setTimeout(() => {
            const lyrics = {
                "晴天": `晴天 - 周杰伦\n\n[00:00.00]故事的小黄花\n[00:03.00]从出生那年就飘着\n[00:06.00]童年的荡秋千\n[00:09.00]随记忆一直晃到现在\n...`,
                "夜曲": `夜曲 - 周杰伦\n\n[00:00.00]一群嗜血的蚂蚁\n[00:03.00]被腐肉所吸引\n[00:06.00]我面无表情\n[00:09.00]看孤独的风景\n...`,
                "稻香": `稻香 - 周杰伦\n\n[00:00.00]对这个世界如果你有太多的抱怨\n[00:03.00]跌倒了就不敢继续往前走\n[00:06.00]为什么人要这么的脆弱堕落\n...`
            };
            resolve(lyrics[songTitle] || "暂无歌词");
        }, 500);
    });
}

// 解析歌词
function parseLyrics(lyricsText) {
    const lines = lyricsText.split('\n');
    const lyrics = [];
    
    lines.forEach(line => {
        const match = line.match(/^\[(\d+):(\d+)\.(\d+)\](.*)/);
        if (match) {
            const minutes = parseInt(match[1]);
            const seconds = parseInt(match[2]);
            const time = minutes * 60 + seconds;
            lyrics.push({
                time,
                text: match[4].trim()
            });
        }
    });
    
    return lyrics;
}

// 节流函数
function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function() {
        const context = this;
        const args = arguments;
        if (!lastRan) {
            func.apply(context, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function() {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(context, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
}

export { formatTime, parseSongInfo, fetchLyrics, parseLyrics, throttle };