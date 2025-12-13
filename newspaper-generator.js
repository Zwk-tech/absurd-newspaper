// 荒诞新闻生成器

// 新闻标题模板（带分类标记，用于匹配相关图片）
const headlineTemplates = [
    { template: "本地男子发现{object}会说话，已签约成为{job}", category: "tech", keywords: ["科技", "物品", "未来"] },
    { template: "{location}居民集体决定{action}，专家表示{expert_opinion}", category: "society", keywords: ["社会", "人群", "城市"] },
    { template: "科学家宣布{discovery}，全球{reaction_group}震惊", category: "science", keywords: ["科学", "实验", "研究"] },
    { template: "超市{item}突然涨价到{price}元，市民纷纷{response}", category: "economy", keywords: ["商业", "金钱", "购物"] },
    { template: "{animal}入侵{location}，当地政府{government_action}", category: "animal", keywords: ["动物", "自然", "混乱"] },
    { template: "研究表明：每天{activity}可以{benefit}", category: "health", keywords: ["健康", "生活", "运动"] },
    { template: "神秘{mysterious_object}出现在{location}，吸引{number}人围观", category: "mystery", keywords: ["神秘", "奇怪", "物品"] },
    { template: "{celebrity}宣布将{celebrity_action}，粉丝{fan_reaction}", category: "entertainment", keywords: ["娱乐", "明星", "粉丝"] },
    { template: "新型{technology}问世，可以让你{function}", category: "tech", keywords: ["科技", "发明", "未来"] },
    { template: "考古学家发现{ancient_item}，证明古人会{ancient_skill}", category: "history", keywords: ["历史", "考古", "古代"] },
    { template: "{location}天空出现{phenomenon}，专家：这很正常", category: "nature", keywords: ["自然", "天空", "奇观"] },
    { template: "本地{occupation}发明{invention}，获得诺贝尔{prize_type}奖", category: "achievement", keywords: ["成就", "奖杯", "庆祝"] },
    { template: "{animal}学会{skill}，动物园游客量暴增{percent}倍", category: "animal", keywords: ["动物", "可爱", "技能"] },
    { template: "研究发现{food}和{food2}一起吃会{effect}", category: "food", keywords: ["食物", "美食", "健康"] },
    { template: "程序员{work_action}后成功{achievement}，同事纷纷效仿", category: "work", keywords: ["工作", "电脑", "成功"] },
    { template: "{location}举办{event}，当地居民{celebration_action}", category: "festival", keywords: ["庆祝", "快乐", "人群"] },
    { template: "医生警告：过度{activity}可能导致{symptom}", category: "health", keywords: ["健康", "医疗", "警告"] },
    { template: "{company}推出{product}，售价仅需{price}元", category: "tech", keywords: ["产品", "科技", "创新"] },
    { template: "气象局预测下周{weather}，建议市民{weather_suggestion}", category: "weather", keywords: ["天气", "自然", "预报"] },
    { template: "{job_title}月薪达到{salary}万，前提是{condition}", category: "work", keywords: ["工作", "金钱", "职业"] }
];

// 数据库（按语义分组，避免混用）
const database = {
    // 物品类
    object: ['路边的石头', '家里的冰箱', '办公室的打印机', '超市的购物车', '公园的长椅', '电梯', '咖啡机', '共享单车', '垃圾桶', '红绿灯'],
    mysterious_object: ['光球', '时空裂缝', '巨型二维码', '会飞的石头', '发光的云朵', '神秘图案', '异常磁场', '未知物体'],

    // 职业类
    job: ['CEO', '说唱歌手', '脱口秀演员', '心理咨询师', '美食评论家', '时尚博主', '网红', 'UP主', '主持人', '配音演员'],
    occupation: ['外卖员', '程序员', '理发师', '奶茶店员工', '保安', '快递小哥', '网约车司机', '主播'],
    job_title: ['外卖员', '程序员', '保安', '快递员', '主播', '服务员', '销售员', '客服'],

    // 地点类
    location: ['北京三环', '上海外滩', '深圳华强北', '杭州西湖', '成都春熙路', '本地小区', '市中心广场', '大学食堂', '城市公园', '商业街'],

    // 动作类（需要区分不同语境）
    action: ['每天睡觉16小时', '集体跳广场舞', '改名换姓', '学习猫叫', '倒着走路上班', '用左手吃饭', '每天冥想', '放弃使用手机', '只说英语', '穿睡衣上班'],
    celebrity_action: ['改行卖煎饼', '公开认错', '宣布退圈', '学习编程', '创业开店', '去当保安', '转型务农', '做慈善'],
    work_action: ['连续加班三天', '删除全部代码', '拒绝写文档', '摸鱼一整天', '准点下班', '拒绝开会', '戴耳机上班', '远程办公'],
    celebration_action: ['载歌载舞', '纷纷参加', '热情围观', '拍照留念', '自发组织庆祝', '准备了表演', '兴高采烈', '欢呼雀跃'],

    // 专家意见
    expert_opinion: ['这是进化的必然结果', '值得全球推广', '需要进一步观察', '完全在意料之中', '这将改变人类历史', '建议保持冷静', '暂无合理解释', '不排除外星影响'],

    // 科学发现
    discovery: ['水其实是固体', '月球是方的', '重力可以关闭', '时间可以倒流', '梦境可以共享', '人类可以光合作用', '猫其实是液体', '数学已被破解'],

    // 反应群体（用于"全球XX震惊"）
    reaction_group: ['科学界', '互联网', '吃瓜群众', '网友', '学术界', '专业人士', '年轻人', '各界人士'],

    // 商品类
    item: ['空气', '方便面', '矿泉水', '白菜', '卫生纸', 'WiFi密码', '停车位', '奶茶'],
    price: ['999', '10000', '0.01', '888', '66666', '9.9', '1314', '520'],
    response: ['囤货', '抢购', '表示理解', '连夜排队', '拒绝购买', '疯狂吐槽', '集体抗议', '改买替代品'],

    // 动物类
    animal: ['猫咪大军', '一群鸽子', '流浪狗联盟', '蚂蚁军团', '野生锦鲤', '神秘物种', '变异蟑螂', '会飞的鱼'],
    government_action: ['发放猫粮补贴', '紧急召开会议', '启动应急预案', '派出特种部队', '请来驯兽师', '建立友好关系', '表示欢迎', '计划建立保护区'],

    // 活动类
    activity: ['刷手机', '喝奶茶', '打游戏', '睡懒觉', '发呆', '看直播', '刷短视频', '网购'],
    benefit: ['延长寿命100年', '提升智商', '变得更帅/美', '获得超能力', '财运亨通', '桃花运爆棚', '工作效率提升', '心情变好'],
    symptom: ['过度快乐', '智商提升过猛', '魅力值爆表', '财运亨通到困扰', '桃花运爆棚难以应对', '工作太顺利感到无聊', '朋友太多记不住名字', '睡得太香错过闹钟'],

    // 数字类
    number: ['999', '10000', '5000', '3000', '500', '100万', '1个亿', '数十万'],
    percent: ['10', '20', '50', '100', '300', '500', '1000', '5'],
    salary: ['100', '50', '10', '5', '1000', '0.5', '888', '666'],

    // 名人类
    celebrity: ['某知名博主', '神秘富豪', '网红大V', '流量明星', '科技大佬', '投资教父', '地产大亨', '电商巨头'],
    fan_reaction: ['集体沉默', '泪流满面', '表示支持', '纷纷效仿', '疯狂点赞', '连夜应援', '刷爆热搜'],

    // 科技类（已废弃，改用配对数据）
    technology: ['读心术耳机', '隐形眼镜电脑', '意念控制器', '时光倒流器', '瞬移装置', '记忆编辑器', '梦境播放器', '反重力鞋'],
    function: ['瞬间学会任何技能', '读懂动物语言', '控制天气', '隐身', '穿墙', '飞行', '预知未来', '永远不饿'],
    product: ['AI男/女朋友', '自动工作机器人', '一键暴富按钮', '永生胶囊', '快乐药丸', '记忆U盘', '梦境录像机', '时间暂停器'],

    // 历史类（已废弃，改用配对数据）
    ancient_item: ['5000年前的外卖', '古代WiFi路由器', '恐龙化石手机', '原始人的电脑', '先秦时期的电动车', '唐朝的咖啡机', '古埃及的VR眼镜'],
    ancient_skill: ['点外卖', '打游戏', '刷短视频', '网购', '发朋友圈', '直播', '编程', '炒股'],

    // 自然现象
    phenomenon: ['方形的云', '彩虹色的太阳', '倒着飞的鸟', '悬浮的岛屿', '紫色的闪电', '绿色的月亮', '会跳舞的星星'],

    // 发明类
    invention: ['永动机', '反重力装置', '时光机', '万能翻译器', '意念遥控器', '隐身衣', '瞬移门', '记忆面包'],
    prize_type: ['和平', '文学', '物理学', '化学', '生理学', '经济学', '搞笑', '摸鱼'],

    // 技能类（已废弃，改用配对数据）
    skill: ['用手机点外卖', '打王者荣耀', '自拍', '直播', '写代码', '做PPT', '开车', '炒股'],

    // 美食类
    food: ['榴莲', '香菜', '臭豆腐', '皮蛋', '豆汁', '螺蛳粉', '辣条', '奶茶'],
    food2: ['可乐', '雪碧', '咖啡', '牛奶', '啤酒', '红酒', '茶', '白开水'],
    effect: ['获得超能力', '变聪明', '长高10厘米', '减肥', '延寿', '失忆', '看到未来', '回到过去'],

    // 成就类
    achievement: ['财富自由', '升职加薪', '找到对象', '中彩票', '成为网红', '出任CEO', '迎娶白富美', '走上人生巅峰'],

    // 活动事件
    event: ['全民狂欢节', '传统庙会', '文化艺术节', '美食节', '音乐节', '灯光秀', '集体婚礼', '民俗表演'],

    // 公司类
    company: ['某知名互联网公司', '神秘科技公司', '新兴创业公司', '本地企业', '跨国集团', '知名品牌', '黑科技公司'],

    // 天气类（已废弃，改用配对数据）
    weather: ['下钞票', '下奶茶', '刮WiFi风', '降温到夏天', '升温到冬天', '七彩雨', '方形雪', '会唱歌的雷'],
    weather_suggestion: ['准备好桶', '带好网兜', '多准备杯子', '穿短袖', '穿羽绒服', '带好相机', '戴好耳机', '保持微笑'],

    // 工作条件
    condition: ['不用上班', '每天睡觉', '只需打卡', '在家躺平', '每天摸鱼', '只发朋友圈', '刷短视频', '打游戏']
};

// 配对数据（确保逻辑对应关系）
const pairedData = {
    // 古代物品与技能的对应关系
    ancientPairs: [
        { item: '5000年前的外卖单', skill: '点外卖' },
        { item: '古代WiFi路由器', skill: '刷短视频' },
        { item: '恐龙化石手机', skill: '打游戏' },
        { item: '原始人的电脑', skill: '编程' },
        { item: '商朝的智能手表', skill: '发朋友圈' },
        { item: '秦朝的直播设备', skill: '直播' },
        { item: '汉朝的股票交易所', skill: '炒股' },
        { item: '唐朝的网购平台', skill: '网购' }
    ],

    // 科技产品与功能的对应关系
    technologyPairs: [
        { tech: '读心术耳机', func: '读懂动物语言' },
        { tech: '隐形眼镜电脑', func: '预知未来' },
        { tech: '意念控制器', func: '控制天气' },
        { tech: '记忆编辑器', func: '瞬间学会任何技能' },
        { tech: '梦境播放器', func: '穿墙' },
        { tech: '反重力鞋', func: '飞行' },
        { tech: '透明斗篷', func: '隐身' },
        { tech: '能量转换器', func: '永远不饿' }
    ],

    // 动物与技能的对应关系
    animalSkillPairs: [
        { animal: '猫咪大军', skill: '自拍' },
        { animal: '一群鸽子', skill: '用手机点外卖' },
        { animal: '流浪狗联盟', skill: '直播' },
        { animal: '蚂蚁军团', skill: '做PPT' },
        { animal: '野生锦鲤', skill: '炒股' },
        { animal: '神秘乌鸦', skill: '写代码' },
        { animal: '变异仓鼠', skill: '开车' },
        { animal: '会飞的鱼', skill: '打王者荣耀' }
    ],

    // 天气与建议的对应关系
    weatherPairs: [
        { weather: '下钞票', suggestion: '准备好桶和麻袋' },
        { weather: '下奶茶', suggestion: '多准备杯子' },
        { weather: '刮WiFi风', suggestion: '打开手机热点' },
        { weather: '降温到夏天', suggestion: '穿短袖' },
        { weather: '升温到冬天', suggestion: '穿羽绒服' },
        { weather: '七彩雨', suggestion: '带好相机' },
        { weather: '方形雪', suggestion: '准备方形容器' },
        { weather: '会唱歌的雷', suggestion: '戴好耳机欣赏' }
    ]
};

// 随机选择函数
function randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// 填充模板，并记录填充的值
function fillTemplate(template, recordValues = false) {
    const filledValues = {};

    // 检查是否包含需要配对的变量
    const hasAncient = template.includes('{ancient_item}') && template.includes('{ancient_skill}');
    const hasTech = template.includes('{technology}') && template.includes('{function}');
    const hasAnimalSkill = template.includes('{animal}') && template.includes('{skill}');
    const hasWeather = template.includes('{weather}') && template.includes('{weather_suggestion}');

    // 如果有配对需求，先填充配对数据
    if (hasAncient) {
        const pair = randomChoice(pairedData.ancientPairs);
        filledValues['ancient_item'] = pair.item;
        filledValues['ancient_skill'] = pair.skill;
        template = template.replace('{ancient_item}', pair.item).replace('{ancient_skill}', pair.skill);
    }

    if (hasTech) {
        const pair = randomChoice(pairedData.technologyPairs);
        filledValues['technology'] = pair.tech;
        filledValues['function'] = pair.func;
        template = template.replace('{technology}', pair.tech).replace('{function}', pair.func);
    }

    if (hasAnimalSkill) {
        const pair = randomChoice(pairedData.animalSkillPairs);
        filledValues['animal'] = pair.animal;
        filledValues['skill'] = pair.skill;
        template = template.replace('{animal}', pair.animal).replace('{skill}', pair.skill);
    }

    if (hasWeather) {
        const pair = randomChoice(pairedData.weatherPairs);
        filledValues['weather'] = pair.weather;
        filledValues['weather_suggestion'] = pair.suggestion;
        template = template.replace('{weather}', pair.weather).replace('{weather_suggestion}', pair.suggestion);
    }

    // 填充其他非配对变量
    const result = template.replace(/\{(\w+)\}/g, (match, key) => {
        if (database[key]) {
            const value = randomChoice(database[key]);
            if (recordValues) {
                filledValues[key] = value;
            }
            return value;
        }
        return match;
    });

    return recordValues ? { text: result, values: filledValues } : result;
}

// 根据新闻类别和标题值生成相关内容
function generateAbsurdContent(category, titleValues, usedTemplateIndices = new Set()) {
    // 根据类别选择合适的内容模板
    const contentTemplates = {
        // 科技类
        tech: [
            "据{source}报道，这项技术的出现引发了{group}的广泛讨论。现场目击者{witness_name}激动地表示：\"{quote}\" 专家{expert_name}教授认为，这一创新{reason}，并建议相关部门{suggestion}。据了解，{similar_event}也曾引起类似关注，但此次事件的影响更为深远。{professional}进一步指出：\"{insight}\"，表示{additional_info}。",
            "{organization}发言人在发布会上表示：\"{statement}\" 这一表态立即在{platform}上引发{reaction}，相关话题获得了{engagement}。网友{netizen_name}评论道：\"{comment}\" 随后，{authority}表示将{decision}，确保{promise}。专家{expert_name}认为，这种{frequency}的发展趋势{reason}，值得{suggestion}。",
            "事件发生后，{authority}紧急召开专家会议进行讨论。与会人员一致认为{consensus}，并承诺{promise}。同时决定{decision}，以应对可能带来的{impact}。{witness_name}在接受采访时表示：\"{quote}\" 现场{crowd}人{action}，反响热烈。{organization}表示将{timeframe}{response}，给出{result}。"
        ],
        // 社会类
        society: [
            "据{source}透露，此事在当地引起了{group}的高度关注。居民{witness_name}表示：\"{quote}\" 相关部门{response}，并表示将{timeframe}给出{result}。与此同时，{crowd}市民{action}，场面颇为壮观。{expert_name}教授分析称，这种现象{frequency}出现，{reason}，建议{suggestion}。{organization}承诺将{decision}，确保{promise}。",
            "现场聚集了{crowd}围观群众，大家纷纷{action}。{expert_name}教授分析称，这种现象{frequency}出现，{reason}。他提醒市民{suggestion}，避免造成{consequence}。在{platform}上，相关话题获得{engagement}，引发{reaction}。{netizen_name}评论道：\"{comment}\" {authority}表示已经{response}，将{timeframe}采取进一步措施。",
            "这一事件在{platform}上迅速发酵，获得{engagement}。{organization}紧急回应称：\"{statement}\" 网友们对此{reaction}，纷纷发表自己的看法。{witness_name}在现场表示：\"{quote}\" {expert_name}认为，这体现了{consensus}，{reason}。{authority}承诺将{decision}，并{timeframe}给出{result}，确保{promise}。"
        ],
        // 科学类
        science: [
            "据{source}报道，这项研究成果震惊了{group}。研究团队负责人{expert_name}教授在接受采访时表示：\"{quote}\" 该发现{reason}，可能会{consensus}。{professional}补充道：\"{insight}\"，并表示{additional_info}。目前，{authority}已经{response}，将{timeframe}组织更深入的研究。{platform}上相关讨论获得{engagement}，引发{reaction}。",
            "{authority}组织专家对此进行评估，认为这一发现{frequency}出现。专业人士{professional}指出：\"{insight}\"，他补充说{additional_info}。{witness_name}表示：\"{quote}\" 现场{crowd}研究人员{action}。{organization}宣布将{decision}，并承诺{promise}，{timeframe}公布更多研究成果。",
            "消息传出后，{platform}上相关讨论获得{engagement}。{organization}表示：\"{statement}\" 并承诺{promise}，{timeframe}公布更多细节。{expert_name}教授认为，这一成果{reason}，体现了{consensus}。{witness_name}激动地说：\"{quote}\" {authority}决定{decision}，以推动该领域的进一步发展。"
        ],
        // 经济类
        economy: [
            "据{source}消息，这一变化引发了{group}的密切关注。市民{witness_name}表示：\"{quote}\" 现场{crowd}消费者{action}。{expert_name}分析指出，这种情况{frequency}发生，{reason}，建议{suggestion}。{organization}紧急回应称将{decision}，并{timeframe}{response}，确保市场{promise}。",
            "{expert_name}分析认为，这种情况{frequency}发生，{reason}。他建议消费者{suggestion}，以免{consequence}。{organization}回应称将{decision}。与此同时，{platform}上相关话题获得{engagement}，引发{reaction}。{netizen_name}评论道：\"{comment}\" {authority}表示已经注意到相关情况，将采取有效措施。",
            "该事件在{platform}上引发{reaction}，相关话题获得{engagement}。{authority}表示已经注意到相关情况，将{timeframe}{response}，并{promise}。{witness_name}在现场表示：\"{quote}\" {expert_name}分析称，这种现象{reason}，体现了{consensus}。{organization}承诺将{decision}，确保消费者权益。"
        ],
        // 动物类
        animal: [
            "据{source}报道，这一罕见现象吸引了{crowd}围观群众。目击者{witness_name}激动地说：\"{quote}\" 大家纷纷{action}，场面十分热闹。{expert_name}教授表示，这种情况{frequency}发生，{reason}。{organization}回应称：\"{statement}\" 并决定{decision}，确保{promise}。相关视频在{platform}上获得{engagement}。",
            "{expert_name}教授表示，这种情况{frequency}发生，{reason}。{organization}回应称：\"{statement}\" 并决定{decision}。{witness_name}描述道：\"{quote}\" 现场{crowd}市民{action}。{platform}上相关话题获得{engagement}，引发{reaction}。{authority}表示将{suggestion}，并{timeframe}{response}。",
            "相关视频在{platform}上迅速走红，获得{engagement}。网友{netizen_name}评论：\"{comment}\" {authority}表示将{suggestion}，确保{promise}。{expert_name}教授认为，这种现象{reason}，值得进一步观察。{witness_name}说：\"{quote}\" {organization}决定{decision}，并{timeframe}给出更多信息。"
        ],
        // 健康类
        health: [
            "据{source}报道，这项研究发现引起了{group}的广泛关注。{expert_name}教授指出：\"{insight}\"，他建议大家{suggestion}。实践者{witness_name}分享道：\"{quote}\"，表示效果显著。{organization}专家提醒，这种方法{frequency}有效，但{reason}，需要因人而异。相关话题在{platform}上获得{engagement}，引发{reaction}。",
            "实践者{witness_name}分享了自己的体会：\"{quote}\" {organization}专家提醒，这种方法{frequency}有效，但{reason}，需要{suggestion}。{expert_name}教授认为，这一发现{consensus}，值得推广。{platform}上相关讨论获得{engagement}。{authority}表示将{decision}，并{timeframe}发布更详细的指导。",
            "该话题在{platform}上获得{engagement}，引发{reaction}。{authority}表示将{decision}，并{timeframe}发布{result}。{expert_name}教授指出：\"{insight}\"，建议{suggestion}。{witness_name}表示：\"{quote}\" {organization}承诺将{promise}，让更多人受益。"
        ],
        // 神秘类
        mystery: [
            "据{source}透露，这一神秘事件让{group}困惑不已。现场{witness_name}描述道：\"{quote}\" 场面令人{action}。{expert_name}教授表示，这种现象{frequency}出现，{reason}。专业人士{professional}认为：\"{insight}\"，不过{additional_info}。{organization}表示已经{response}，将{timeframe}给出{result}。",
            "{expert_name}教授表示，这种现象{frequency}出现，{reason}。专业人士{professional}认为：\"{insight}\"，不过{additional_info}。{witness_name}激动地说：\"{quote}\" 现场{crowd}人{action}。{platform}上相关话题获得{engagement}，引发{reaction}。{authority}决定{decision}，并承诺{promise}。",
            "{organization}表示：\"{statement}\" 已经{response}。相关话题在{platform}上获得{engagement}，网友们{reaction}。{witness_name}描述：\"{quote}\" {expert_name}教授认为{reason}，表示{insight}。{authority}承诺将{timeframe}给出{result}，并{decision}以查明真相。"
        ],
        // 娱乐类
        entertainment: [
            "据{source}爆料，这一消息引发了{group}的热议。粉丝{witness_name}激动地表示：\"{quote}\" 相关话题迅速在{platform}上获得{engagement}。{netizen_name}评论道：\"{comment}\"，引发{reaction}。{organization}回应称：\"{statement}\" 并表示{promise}。现场{crowd}粉丝{action}，氛围热烈。{expert_name}分析认为，这一现象{reason}。",
            "{netizen_name}评论道：\"{comment}\"，引发{reaction}。{organization}回应称：\"{statement}\" 并表示{promise}。{witness_name}激动地说：\"{quote}\" 现场气氛十分火爆。{platform}上相关话题获得{engagement}。{expert_name}分析认为，这一现象{reason}，体现了{consensus}。{authority}表示将{decision}。",
            "现场{crowd}粉丝{action}，场面十分火爆。{expert_name}分析认为，这一现象{reason}，体现了{consensus}。{witness_name}表示：\"{quote}\" {platform}上相关话题获得{engagement}，引发{reaction}。{organization}回应：\"{statement}\" 并承诺{promise}。{authority}表示将{suggestion}，确保活动顺利进行。"
        ],
        // 历史类
        history: [
            "据{source}报道，这一考古发现震惊了{group}。考古队长{expert_name}教授表示：\"{quote}\" 这证明了{insight}。专业人士{professional}分析称，这一发现{reason}，{additional_info}。{organization}表示将{decision}，并{promise}。消息在{platform}上获得{engagement}，引发{reaction}。{authority}决定{timeframe}组织更深入的研究。",
            "专业人士{professional}分析称：\"{insight}\"，他补充说{additional_info}。{organization}表示将{decision}，并{promise}。{witness_name}激动地说：\"{quote}\"，认为这是重大突破。{expert_name}教授认为，这一发现{reason}，值得{consensus}。{platform}上相关讨论获得{engagement}。",
            "消息在{platform}上获得{engagement}，引发{reaction}。{authority}决定{timeframe}{response}，给出{result}。{expert_name}教授表示：\"{quote}\" 这证明了{insight}。{professional}补充道{additional_info}。{organization}承诺将{decision}，并{promise}，让更多人了解这一重要发现。"
        ],
        // 自然类
        nature: [
            "据{source}报道，这一罕见现象吸引了{crowd}市民围观。{witness_name}惊叹道：\"{quote}\" 大家纷纷{action}。{expert_name}教授解释说，这种现象{frequency}出现，{reason}。{organization}表示：\"{statement}\" 并提醒市民{suggestion}。相关视频在{platform}上获得{engagement}，引发{reaction}。{authority}表示将{decision}。",
            "{expert_name}教授解释说，这种现象{frequency}出现，{reason}。{organization}表示：\"{statement}\" 并提醒市民{suggestion}。{witness_name}描述：\"{quote}\" 现场{crowd}人{action}。{platform}上相关话题获得{engagement}。{authority}表示已经{response}，将{timeframe}公布{result}，并{promise}。",
            "相关视频在{platform}上获得{engagement}。{authority}表示已经{response}，将{timeframe}公布{result}。{expert_name}教授认为，这种现象{reason}，表示{insight}。{witness_name}惊叹：\"{quote}\" {organization}提醒：\"{statement}\" 建议市民{suggestion}。{professional}补充说{additional_info}。"
        ],
        // 成就类
        achievement: [
            "据{source}报道，这一成就获得了{group}的高度认可。获奖者{witness_name}谦虚地表示：\"{quote}\" {expert_name}教授评价道，这一成果{reason}，体现了{consensus}。{organization}表示：\"{statement}\" 并决定{decision}。消息在{platform}上引发{reaction}，获得{engagement}。{netizen_name}评论：\"{comment}\"，大家纷纷表示祝贺。",
            "{expert_name}教授评价道，这一成果{reason}，体现了{consensus}。{organization}表示：\"{statement}\" 并决定{decision}。{witness_name}感慨地说：\"{quote}\"，表示这是团队努力的结果。{platform}上相关话题获得{engagement}，引发{reaction}。{authority}表示将{suggestion}，让更多人受到激励。",
            "消息在{platform}上引发{reaction}，获得{engagement}。网友{netizen_name}评论：\"{comment}\"，大家纷纷表示祝贺。{witness_name}表示：\"{quote}\" {expert_name}教授认为，这一成就{reason}，具有{consensus}。{organization}承诺将{decision}，并{promise}，推动相关领域发展。"
        ],
        // 美食类
        food: [
            "据{source}报道，这一发现引起了{group}的关注。尝试者{witness_name}表示：\"{quote}\" 现场{crowd}围观者{action}。{expert_name}教授提醒，这种搭配{frequency}出现，{reason}。他建议{suggestion}，以免{consequence}。相关话题在{platform}上获得{engagement}，引发{reaction}。{organization}表示将{decision}，并{timeframe}给出更详细的研究报告。",
            "{expert_name}教授提醒，这种搭配{frequency}出现，{reason}。他建议{suggestion}，以免{consequence}。{witness_name}分享经验：\"{quote}\"，表示效果明显。{platform}上相关话题获得{engagement}，引发{reaction}。{organization}表示将{decision}，并{timeframe}给出{result}。{netizen_name}评论：\"{comment}\"",
            "相关话题在{platform}上获得{engagement}，引发{reaction}。{organization}表示将{decision}，并{timeframe}给出{result}。{expert_name}教授提醒，虽然{frequency}有此现象，但{reason}，需要{suggestion}。{witness_name}表示：\"{quote}\" {authority}承诺将{promise}，确保食品安全。"
        ],
        // 工作类
        work: [
            "据{source}消息，这一方法在职场引发关注。实践者{witness_name}分享经验：\"{quote}\" 同事们纷纷{action}。{expert_name}分析认为，这种做法{reason}，值得{suggestion}。{organization}表示：\"{statement}\" 并决定{decision}。该话题在{platform}上获得{engagement}，引发{reaction}。{netizen_name}评论：\"{comment}\"，引起广泛共鸣。",
            "{expert_name}分析认为，这种做法{reason}，值得{suggestion}。{organization}表示：\"{statement}\" 并决定{decision}。{witness_name}表示：\"{quote}\"，认为这改变了工作方式。{platform}上相关讨论获得{engagement}，引发{reaction}。{authority}表示将{timeframe}{response}，给出{result}。",
            "该话题在{platform}上获得{engagement}，引发{reaction}。网友{netizen_name}评论：\"{comment}\"，引起广泛共鸣。{witness_name}分享：\"{quote}\" 同事们纷纷{action}。{expert_name}认为，这种方法{reason}，体现了{consensus}。{organization}承诺将{decision}，并{promise}，推动职场文化改善。"
        ],
        // 节日类
        festival: [
            "据{source}报道，这一活动吸引了{crowd}参与者。{witness_name}开心地说：\"{quote}\" 现场气氛{action}。{organization}表示：\"{statement}\" 活动获得{reaction}。参与者在{platform}上分享体验，获得{engagement}。{expert_name}评价称，这种活动{reason}，体现了{consensus}。{authority}表示将{decision}，让活动{promise}。",
            "{organization}表示：\"{statement}\" 活动获得{reaction}。参与者在{platform}上分享体验，获得{engagement}。{witness_name}激动地说：\"{quote}\" 现场{crowd}人{action}，气氛热烈。{expert_name}评价称，这种活动{reason}，体现了{consensus}。{authority}表示将{decision}，让活动{promise}。",
            "{expert_name}评价称，这种活动{reason}，体现了{consensus}。{authority}表示将{decision}，让活动{promise}。{witness_name}分享：\"{quote}\" 参与者在{platform}上分享体验，获得{engagement}，引发{reaction}。{organization}承诺：\"{statement}\" 并表示将{timeframe}举办更多类似活动。"
        ],
        // 天气类
        weather: [
            "据{source}报道，这一天气现象引发{group}关注。市民{witness_name}惊呼：\"{quote}\" 大家纷纷{action}。{expert_name}教授解释，这种天气{frequency}出现，{reason}。{organization}提醒：\"{statement}\" 建议市民{suggestion}。相关话题在{platform}上获得{engagement}。{authority}表示已{response}，将{timeframe}发布{result}，并{promise}。",
            "{expert_name}教授解释，这种天气{frequency}出现，{reason}。{organization}提醒：\"{statement}\" 建议市民{suggestion}。{witness_name}描述：\"{quote}\" 现场{crowd}市民{action}。{platform}上相关话题获得{engagement}，引发{reaction}。{authority}表示已{response}，将{timeframe}发布{result}，并{promise}确保安全。",
            "相关话题在{platform}上获得{engagement}。{authority}表示已{response}，将{timeframe}发布{result}，并{promise}。{expert_name}教授认为，这种天气{reason}，表示{insight}。{witness_name}惊叹：\"{quote}\" {organization}提醒市民{suggestion}，做好应对准备。{professional}补充说{additional_info}。"
        ]
    };

    // 通用数据库
    const contentData = {
        source: ['本报记者', '知情人士', '权威媒体', '现场消息', '独家消息'],
        group: ['各界人士', '广大网友', '专业人士', '社会各界', '相关领域专家'],
        witness_name: ['张先生', '李女士', '王同学', '赵师傅', '小刘'],
        quote: ['太不可思议了！', '这辈子头一次见', '简直难以置信', '真是大开眼界', '这一定会被载入史册'],
        response: ['高度重视', '立即展开调查', '成立工作组', '采取相应措施', '进行妥善处置'],
        timeframe: ['24小时内', '近期', '本周内', '月底前', '适当时候'],
        result: ['合理解释', '调查结果', '处理方案', '官方回应', '权威结论'],
        crowd: ['数十名', '上百名', '大量', '众多', '许多'],
        action: ['拍照留念', '发朋友圈', '驻足观看', '热烈讨论', '惊叹不已'],
        expert_name: ['王教授', '李博士', '张研究员', '陈院士', '业内专家'],
        frequency: ['偶尔', '罕见地', '周期性地', '突然', '意外地'],
        reason: ['值得深入研究', '暂时无法完全解释', '符合科学规律', '需要进一步观察', '有其内在原因'],
        suggestion: ['保持理性', '科学看待', '适度关注', '不必过度担心', '做好相关准备'],
        consequence: ['不必要的恐慌', '资源浪费', '不良影响', '意外情况'],
        organization: ['相关部门', '当地政府', '官方机构', '主管部门', '权威机构'],
        statement: ['我们高度重视', '情况在掌控之中', '这是正常现象', '请大家不要过度解读', '会持续关注'],
        reaction: ['热烈讨论', '广泛关注', '强烈反响', '各方热议'],
        netizen_name: ['网友', '知名博主', '大V', '热心网民'],
        comment: ['太离谱了', '建议推广', '坐等后续', '这才是生活该有的样子'],
        platform: ['微博', '社交媒体', '各大平台', '网络'],
        engagement: ['数十万次讨论', '百万次点赞', '千万次阅读', '海量关注'],
        authority: ['相关部门', '工作组', '专家委员会', '指挥部'],
        decision: ['加强管理', '完善机制', '优化流程', '深入调研'],
        consensus: ['意义重大', '影响深远', '值得肯定', '前景广阔'],
        promise: ['持续关注', '及时通报', '公开透明', '给出交代'],
        similar_event: ['类似事件', '相关案例', '历史记录'],
        professional: ['业内人士', '资深专家', '权威人士'],
        insight: ['这很正常', '一切都有原因', '值得期待', '还有更多可能'],
        additional_info: ['具体细节还在核实中', '更多信息将陆续公布', '让我们拭目以待', '时间会给出答案'],
        impact: ['社会影响', '广泛关注', '全民参与', '文化现象']
    };

    // 选择合适的模板
    const templates = contentTemplates[category] || contentTemplates['mystery'];

    // 选择一个未使用过的模板
    let templateIndex;
    let attempts = 0;
    const maxAttempts = templates.length * 2; // 避免无限循环

    do {
        templateIndex = Math.floor(Math.random() * templates.length);
        attempts++;
    } while (usedTemplateIndices.has(templateIndex) && attempts < maxAttempts);

    // 记录已使用的模板索引
    usedTemplateIndices.add(templateIndex);
    const template = templates[templateIndex];

    // 填充模板
    return template.replace(/\{(\w+)\}/g, (match, key) => {
        if (contentData[key]) {
            return randomChoice(contentData[key]);
        }
        return match;
    });
}

// 根据新闻类别生成图片描述文字
function generateImageDescription(category, keywords) {
    const descriptions = {
        tech: ['高科技场景', '未来世界', '数字化生活', '智能设备', '科技实验室'],
        society: ['城市街景', '人群聚集', '社区活动', '都市生活', '广场场景'],
        science: ['科学实验', '研究现场', '实验室', '数据分析', '科研场景'],
        economy: ['商业中心', '金融市场', '购物场景', '交易现场', '经济活动'],
        animal: ['动物世界', '自然奇观', '萌宠时刻', '野生动物', '动物园'],
        health: ['健康生活', '运动场景', '医疗场景', '养生日常', '健身房'],
        mystery: ['神秘事件', '未解之谜', '离奇现象', '奇幻场景', '超自然'],
        entertainment: ['娱乐现场', '演出舞台', '明星时刻', '文艺活动', '表演现场'],
        history: ['历史遗迹', '考古发现', '古代文明', '文物展示', '历史场景'],
        nature: ['自然奇观', '天气现象', '大自然', '气象场景', '自然美景'],
        achievement: ['成就时刻', '颁奖现场', '庆祝活动', '荣誉时刻', '胜利场景'],
        food: ['美食世界', '餐饮场景', '美味佳肴', '烹饪现场', '食品展示'],
        work: ['职场生活', '办公场景', '工作日常', '商务活动', '职业场景'],
        festival: ['节日庆典', '欢乐时光', '庆祝活动', '派对现场', '狂欢时刻'],
        weather: ['气象奇观', '天气变化', '自然现象', '天空景象', '气候场景']
    };

    const categoryDesc = descriptions[category] || descriptions['mystery'];
    return randomChoice(categoryDesc) + ' · ' + randomChoice(keywords);
}

// 生成荒诞语录
function generateQuote() {
    const quotes = [
        { text: "人生就像一盒巧克力，你永远不知道下一颗是什么味道，但肯定都很贵。", author: "匿名哲学家" },
        { text: "努力不一定成功，但不努力一定很轻松。", author: "佛系青年" },
        { text: "今天你对我爱答不理，明天我...继续努力让你高攀不起。", author: "励志博主" },
        { text: "钱不是万能的，但没钱真的是万万不能的，这话我验证了好多次。", author: "实践家" },
        { text: "别人的人生都是开了挂，我的人生好像开了个玩笑。", author: "路人甲" },
        { text: "世界那么大，我想去看看；钱包那么小，我只能在家看看。", author: "旅行爱好者" },
        { text: "以前觉得富有是拥有很多钱，现在觉得富有是拥有很多觉。", author: "打工人" },
        { text: "不要在意别人的眼光，因为别人根本没在看你，他们在看手机。", author: "社恐达人" },
        { text: "岁月是把杀猪刀，可我太穷了，没刀用。", author: "资深网友" },
        { text: "梦想还是要有的，万一见鬼了呢。", author: "现实主义者" }
    ];
    return randomChoice(quotes);
}

// 生成每日数据统计
function generateStats() {
    const stats = [
        { label: "全球笑声总量", value: "10亿分贝", trend: "↑ 比昨天多" },
        { label: "今日摸鱼指数", value: "98.7%", trend: "↑ 新高" },
        { label: "加班痛苦值", value: "9999+", trend: "↓ 终于下降了" },
        { label: "奶茶成瘾率", value: "100%", trend: "→ 保持稳定" },
        { label: "社恐人口", value: "7.8亿", trend: "↑ 持续增长" },
        { label: "失眠人数", value: "6.6亿", trend: "↑ 凌晨3点数据" },
        { label: "想暴富人数", value: "99.99%", trend: "↑ 接近全员" },
        { label: "实际暴富人数", value: "0.01%", trend: "↓ 还在下降" },
        { label: "手机续航焦虑", value: "85%", trend: "↑ 低于20%就慌" },
        { label: "周一恐惧症", value: "92%", trend: "↑ 创历史新高" },
        { label: "食堂抢饭速度", value: "3.8秒/份", trend: "↑ 又快了0.2秒" },
        { label: "图书馆占座率", value: "99.9%", trend: "→ 永远满座" },
        { label: "DDL前夕觉悟", value: "100%", trend: "↑ 越晚越清醒" },
        { label: "点名时出勤率", value: "100%", trend: "→ 神奇一致" },
        { label: "宿舍夜谈时长", value: "凌晨2点", trend: "↑ 越聊越精神" },
        { label: "外卖依赖度", value: "97%", trend: "↑ 懒得下楼" },
        { label: "游戏段位焦虑", value: "89%", trend: "↑ 队友都是坑" },
        { label: "脱单欲望值", value: "95%", trend: "↓ 努力值只有5%" },
        { label: "考研决心指数", value: "90%", trend: "↓ 打开书就降" },
        { label: "挂科恐惧症", value: "88%", trend: "↑ 考前一周爆发" },
        { label: "论文完成时间", value: "DDL前1天", trend: "→ 永远如此" },
        { label: "早八逃课率", value: "73%", trend: "↑ 冬天更高" },
        { label: "社团活跃度", value: "开学100%", trend: "↓ 期末0%" },
        { label: "WiFi断网崩溃", value: "100%", trend: "→ 瞬间暴躁" },
        { label: "快递收取频率", value: "日均3件", trend: "↑ 双11后更高" },
        { label: "王者荣耀时长", value: "日均4小时", trend: "↑ 作业的3倍" },
        { label: "B站学习人数", value: "500万", trend: "↑ 真的在学吗" },
        { label: "表白成功率", value: "12%", trend: "↓ 不如玩游戏" },
        { label: "减肥计划寿命", value: "平均3天", trend: "↓ 火锅太香了" },
        { label: "四六级信心值", value: "考前80%", trend: "↓ 考后20%" }
    ];

    const selectedStats = [];
    const usedIndices = new Set();
    while (selectedStats.length < 4) {
        const index = Math.floor(Math.random() * stats.length);
        if (!usedIndices.has(index)) {
            usedIndices.add(index);
            selectedStats.push(stats[index]);
        }
    }
    return selectedStats;
}

// 生成新闻文章
function generateArticle(isMain = false, usedCategories = new Set()) {
    // 过滤出未使用过的类别的模板
    const availableTemplates = headlineTemplates.filter(template => !usedCategories.has(template.category));

    // 如果所有类别都用过了，则重置可用模板列表（理论上不会发生，因为我们的类别数量大于新闻数量）
    const templates = availableTemplates.length > 0 ? availableTemplates : headlineTemplates;

    // 随机选择一个新闻模板
    const newsTemplate = randomChoice(templates);

    // 记录已使用的类别
    usedCategories.add(newsTemplate.category);

    // 使用记录模式填充标题，获取填充的值
    const titleResult = fillTemplate(newsTemplate.template, true);
    const title = titleResult.text;
    const titleValues = titleResult.values;
    const category = newsTemplate.category;
    const keywords = newsTemplate.keywords;

    // 根据新闻类别随机选择图片（每个类别有3张图片）
    const imageNumber = Math.floor(Math.random() * 3) + 1;
    const imagePath = `images/${category}-${imageNumber}.jpg`;
    const imageDesc = generateImageDescription(category, keywords);

    // 生成新闻内容，传入类别和标题值
    let content = '';
    const paragraphCount = isMain ? 2 : 1;
    const usedTemplateIndices = new Set(); // 记录已使用的模板索引，避免重复

    for (let i = 0; i < paragraphCount; i++) {
        content += generateAbsurdContent(category, titleValues, usedTemplateIndices);
        if (i < paragraphCount - 1) {
            content += '<br><br>';
        }
    }

    const sources = ['本报记者', '特约记者', '实习记者', '首席记者', '资深记者', '驻地记者', 'AI记者', '匿名记者'];
    const locations = ['北京', '上海', '深圳', '杭州', '成都', '本地', '现场', '第一线'];

    const footer = `- ${randomChoice(sources)} ${randomChoice(['报道', '采访', '调查', '专访'])} | ${randomChoice(locations)} -`;

    return { title, imagePath, content, footer, imageDesc };
}

// 生成完整报纸
function generateNewspaper() {
    const newspaperName = document.getElementById('newspaperName').value || '荒诞日报';
    const newspaperSubtitle = document.getElementById('newspaperSubtitle').value || 'The Absurd Daily - 荒诞每一天，快乐每一天';
    const newspaperDate = document.getElementById('newspaperDate').value;

    // 更新报纸名称、副标题和日期
    document.getElementById('displayName').textContent = newspaperName;
    document.getElementById('displaySubtitle').textContent = newspaperSubtitle;

    if (newspaperDate) {
        const date = new Date(newspaperDate);
        const formattedDate = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 星期${['日','一','二','三','四','五','六'][date.getDay()]}`;
        document.getElementById('displayDate').textContent = formattedDate;
    } else {
        const today = new Date();
        const formattedDate = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日 星期${['日','一','二','三','四','五','六'][today.getDay()]}`;
        document.getElementById('displayDate').textContent = formattedDate;
    }

    // 生成新闻内容
    const newsGrid = document.getElementById('newsGrid');
    newsGrid.innerHTML = '';

    // 创建已使用类别的集合，用于去重
    const usedCategories = new Set();

    // 生成1篇主新闻
    const mainArticle = generateArticle(true, usedCategories);
    const mainNewsHTML = `
        <div class="news-article main-news">
            <h2 class="news-title">${mainArticle.title}</h2>
            <div class="news-image">
                <img src="${mainArticle.imagePath}" alt="${mainArticle.imageDesc}" class="news-photo">
                <div class="image-description">${mainArticle.imageDesc}</div>
            </div>
            <div class="news-content">${mainArticle.content}</div>
            <div class="news-footer">${mainArticle.footer}</div>
        </div>
    `;
    newsGrid.innerHTML += mainNewsHTML;

    // 生成4篇次要新闻（确保最后一行是偶数个，避免留白）
    for (let i = 0; i < 4; i++) {
        const article = generateArticle(false, usedCategories);
        const newsHTML = `
            <div class="news-article">
                <h2 class="news-title">${article.title}</h2>
                <div class="news-image">
                    <img src="${article.imagePath}" alt="${article.imageDesc}" class="news-photo">
                    <div class="image-description">${article.imageDesc}</div>
                </div>
                <div class="news-content">${article.content}</div>
                <div class="news-footer">${article.footer}</div>
            </div>
        `;
        newsGrid.innerHTML += newsHTML;
    }

    // 生成"每日一语"板块
    const quote = generateQuote();
    const quoteHTML = `
        <div class="special-section quote-section">
            <h3 class="section-title">📜 每日一语</h3>
            <div class="quote-content">
                <p class="quote-text">"${quote.text}"</p>
                <p class="quote-author">—— ${quote.author}</p>
            </div>
        </div>
    `;
    newsGrid.innerHTML += quoteHTML;

    // 生成"每日数据"板块
    const stats = generateStats();
    let statsHTML = `
        <div class="special-section stats-section">
            <h3 class="section-title">📊 每日数据</h3>
            <div class="stats-grid">
    `;
    stats.forEach(stat => {
        statsHTML += `
                <div class="stat-item">
                    <div class="stat-label">${stat.label}</div>
                    <div class="stat-value">${stat.value}</div>
                    <div class="stat-trend">${stat.trend}</div>
                </div>
        `;
    });
    statsHTML += `
            </div>
        </div>
    `;
    newsGrid.innerHTML += statsHTML;
}

// 页面加载时初始化日期并生成报纸
window.addEventListener('DOMContentLoaded', function() {
    // 设置日期输入框默认值为今天
    const today = new Date();
    const dateString = today.toISOString().split('T')[0];
    document.getElementById('newspaperDate').value = dateString;

    // 自动生成第一份报纸
    generateNewspaper();
});
