/**
 * 木家具表面涂饰工艺推荐系统 V1.0
 * 工艺知识库数据文件
 *
 * 本文件包含所有涂饰工艺的详细数据，包括：
 * - 工艺基本信息
 * - 适用范围
 * - 性能评分
 * - 施工指导
 * - 维护建议
 *
 * 版权所有 © 2024
 */

// ============================================
// 木材特性数据
// ============================================
const WOOD_DATA = {
    oak: {
        name: '橡木',
        characteristics: '纹理粗犷美观，质地坚硬，耐磨性好，适合开放漆效果',
        hardness: 4,
        stability: 4,
        oilAbsorption: '中等',
        commonUses: '餐桌、书桌、椅子、茶几'
    },
    walnut: {
        name: '胡桃木',
        characteristics: '纹理优雅，色泽温润，稳定性好，高档家具首选',
        hardness: 4,
        stability: 5,
        oilAbsorption: '良好',
        commonUses: '书柜、衣柜、床、高档桌椅'
    },
    beech: {
        name: '榉木',
        characteristics: '纹理均匀，材质坚硬，性价比高，适合多种涂饰',
        hardness: 4,
        stability: 3,
        oilAbsorption: '良好',
        commonUses: '椅子、餐桌、书桌、儿童家具'
    },
    pine: {
        name: '松木',
        characteristics: '纹理清晰自然，质地较软，易加工，需注意树脂处理',
        hardness: 2,
        stability: 3,
        oilAbsorption: '良好',
        commonUses: '儿童家具、衣柜、床'
    },
    birch: {
        name: '桦木',
        characteristics: '纹理细腻均匀，材质中等，表面光滑，适合封闭漆',
        hardness: 3,
        stability: 3,
        oilAbsorption: '中等',
        commonUses: '书柜、衣柜、餐桌'
    },
    cherry: {
        name: '樱桃木',
        characteristics: '纹理细腻优美，色泽温暖，随时间变深，高贵典雅',
        hardness: 3,
        stability: 4,
        oilAbsorption: '良好',
        commonUses: '高档家具、书柜、衣柜、床'
    },
    teak: {
        name: '柚木',
        characteristics: '含天然油脂，耐水耐腐蚀，稳定性极佳，适合户外及潮湿环境',
        hardness: 4,
        stability: 5,
        oilAbsorption: '特殊（含油）',
        commonUses: '户外家具、浴室家具、餐桌'
    }
};

// ============================================
// 工艺知识库数据
// ============================================
const PROCESS_DATA = {
    waxOil: {
        id: 'waxOil',
        name: '木蜡油工艺',
        type: '环保型',
        applicableWoods: ['oak', 'walnut', 'beech', 'pine', 'birch', 'cherry', 'teak'],
        applicableScenes: ['livingRoom', 'bedroom', 'study', 'diningRoom'],
        appearanceFeatures: ['open', 'natural'],
        ecoLevel: 3,
        costLevel: 2,
        durability: {
            wearResistance: 2,
            waterResistance: 2,
            repairEase: 3
        },
        constructionComplexity: 1,
        glossOptions: ['matte', 'semiMatte'],
        colorOptions: ['natural', 'light'],
        constructionMethods: ['manual', 'factory'],
        description: '木蜡油是一种由天然植物油和蜡混合而成的环保涂料，能渗透木材内部，形成透气的保护膜。强调自然质感，触感温润，适合追求环保和自然美感的用户。',
        recommendation: '适合追求自然质感、环保要求高的用户，特别推荐用于橡木、胡桃木等纹理优美的实木家具。',
        steps: [
            '木材表面打磨至180-240目砂纸',
            '清洁表面，去除灰尘和油污',
            '第一遍涂刷木蜡油，顺木纹方向薄涂',
            '干燥4-6小时后，用细砂纸轻轻打磨',
            '第二遍涂刷木蜡油，可加少量色浆调色',
            '干燥24小时后可使用，完全固化需7天',
            '建议每年保养一次，重新涂抹木蜡油'
        ],
        risks: [
            '耐磨性较差，不适合高强度使用场景',
            '防水性能有限，不宜用于经常接触水的家具',
            '需要定期保养，维护成本较高',
            '干燥时间较长，影响施工效率'
        ],
        maintenance: [
            '日常清洁使用微湿软布擦拭',
            '避免使用化学清洁剂',
            '建议每年进行一次保养涂装',
            '出现磨损可局部打磨重新涂刷',
            '保持室内通风，避免阳光直射'
        ],
        performanceDetail: {
            wearResistance: '适合低至中等使用强度，重度使用容易出现磨损痕迹',
            waterResistance: '具有一定防水性，但不宜长时间接触水',
            repairEase: '修复简单，可局部打磨重新涂刷',
            ecoFriendly: '天然成分，无毒无害，适合儿童家具',
            constructionTime: '单件家具约需2-3天完成全部工序'
        }
    },

    waterBasedClear: {
        id: 'waterBasedClear',
        name: '水性清漆工艺',
        type: '环保型',
        applicableWoods: ['oak', 'walnut', 'beech', 'pine', 'birch', 'cherry', 'teak'],
        applicableScenes: ['livingRoom', 'bedroom', 'study', 'diningRoom', 'childrenRoom'],
        appearanceFeatures: ['open', 'closed'],
        ecoLevel: 3,
        costLevel: 2,
        durability: {
            wearResistance: 3,
            waterResistance: 3,
            repairEase: 2
        },
        constructionComplexity: 2,
        glossOptions: ['matte', 'semiMatte', 'glossy'],
        colorOptions: ['natural', 'light'],
        constructionMethods: ['manual', 'factory'],
        description: '水性清漆以水为稀释剂，环保性能优异，透气性好，能保留木材天然纹理。干燥快，施工便捷，是现代环保涂装的主流选择。',
        recommendation: '综合性能均衡，适合大多数家庭家具，特别适合儿童房和对环保要求较高的场景。',
        steps: [
            '木材表面打磨至240-320目砂纸',
            '清洁表面，确保无灰尘、无油污',
            '如有需要，先涂刷水性封闭底漆',
            '第一遍水性清漆，薄涂均匀',
            '干燥2-4小时后轻磨，去除颗粒',
            '第二遍水性清漆，可适当加厚',
            '干燥4-6小时后第三遍涂装（可选）',
            '完全干燥24小时后可使用'
        ],
        risks: [
            '漆膜硬度低于PU漆，耐磨性中等',
            '低温高湿环境下干燥慢，易发白',
            '对木材含水率要求严格',
            '多次涂装才能达到理想效果'
        ],
        maintenance: [
            '日常用柔软干布或微湿布擦拭',
            '避免使用酒精、溶剂等清洁剂',
            '轻微划痕可用细砂纸轻磨后补漆',
            '保持室内适宜温湿度',
            '定期检查漆面状态，及时修补'
        ],
        performanceDetail: {
            wearResistance: '中等耐磨，适合一般家庭使用',
            waterResistance: '具有较好的防水性，可应对日常溅水',
            repairEase: '可修复但需要一定技巧，建议整面重涂',
            ecoFriendly: '水性配方，低VOC排放，环保安全',
            constructionTime: '单件家具约需2-3天完成全部工序'
        }
    },

    waterBasedColor: {
        id: 'waterBasedColor',
        name: '水性色漆工艺',
        type: '环保型',
        applicableWoods: ['oak', 'walnut', 'beech', 'pine', 'birch', 'cherry'],
        applicableScenes: ['livingRoom', 'bedroom', 'study', 'diningRoom', 'childrenRoom', 'office'],
        appearanceFeatures: ['closed'],
        ecoLevel: 3,
        costLevel: 2,
        durability: {
            wearResistance: 3,
            waterResistance: 3,
            repairEase: 2
        },
        constructionComplexity: 3,
        glossOptions: ['matte', 'semiMatte', 'glossy'],
        colorOptions: ['light', 'deep'],
        constructionMethods: ['manual', 'factory'],
        description: '水性色漆可在保留环保特性的同时，实现丰富的色彩效果。完全覆盖木材纹理，适合需要统一色调或改色的家具项目。',
        recommendation: '适合喜欢彩色家具、需要遮盖木材原有颜色或进行家具改色的用户，儿童家具首选。',
        steps: [
            '木材表面打磨至240目砂纸',
            '清洁表面，去除灰尘和油污',
            '涂刷水性封闭底漆，防止变色',
            '干燥后轻磨，去除木毛',
            '第一遍水性色漆，均匀薄涂',
            '干燥2-4小时后轻磨',
            '第二遍水性色漆，确保覆盖均匀',
            '干燥后检查，必要时第三遍补涂',
            '完全干燥24-48小时后使用'
        ],
        risks: [
            '遮盖力强的深色漆可能遮盖纹理',
            '对施工环境要求较高，需防尘',
            '颜色匹配需要专业调色',
            '修补时可能出现色差问题'
        ],
        maintenance: [
            '日常用柔软干布擦拭',
            '避免尖锐物品刮擦',
            '出现划痕及时修补，防止扩大',
            '保持室内适宜温湿度',
            '定期检查漆面完整性'
        ],
        performanceDetail: {
            wearResistance: '中等耐磨，适合一般使用环境',
            waterResistance: '具有较好防水性，适合日常使用',
            repairEase: '修补需注意色差，建议保留原漆备色',
            ecoFriendly: '水性配方，环保安全，适合儿童房',
            constructionTime: '单件家具约需3-4天完成全部工序'
        }
    },

    puClear: {
        id: 'puClear',
        name: 'PU清漆工艺',
        type: '耐用型',
        applicableWoods: ['oak', 'walnut', 'beech', 'pine', 'birch', 'cherry', 'teak'],
        applicableScenes: ['livingRoom', 'bedroom', 'study', 'diningRoom', 'office'],
        appearanceFeatures: ['open', 'closed'],
        ecoLevel: 1,
        costLevel: 3,
        durability: {
            wearResistance: 5,
            waterResistance: 4,
            repairEase: 1
        },
        constructionComplexity: 3,
        glossOptions: ['matte', 'semiMatte', 'glossy'],
        colorOptions: ['natural', 'light'],
        constructionMethods: ['manual', 'factory'],
        description: 'PU漆（聚氨酯漆）是目前家具行业应用最广泛的涂料之一。漆膜硬度高，耐磨耐热，光泽度选择丰富，是追求耐久性的首选工艺。',
        recommendation: '适合追求高耐久性、高光泽效果的用户，特别推荐用于餐桌、书桌等高强度使用家具。',
        steps: [
            '木材表面打磨至240-320目砂纸',
            '清洁表面，确保无灰尘、无油污',
            '涂刷PU封闭底漆，增强附着力',
            '干燥4-6小时后打磨平滑',
            '第一遍PU面漆，均匀涂装',
            '干燥8-12小时后轻磨',
            '第二遍PU面漆，形成完整漆膜',
            '干燥24-48小时达到使用强度',
            '完全固化需7天'
        ],
        risks: [
            '含有有机溶剂，施工需良好通风',
            '环保性能较低，不适合儿童房',
            '漆膜硬脆，不易修复',
            '低温施工可能出现漆膜问题'
        ],
        maintenance: [
            '日常用柔软干布或微湿布擦拭',
            '避免使用硬质清洁工具',
            '漆面损伤难以局部修复，建议整面重做',
            '避免高温物品直接接触',
            '定期打蜡保养可延长使用寿命'
        ],
        performanceDetail: {
            wearResistance: '极高耐磨性，适合高强度使用场景',
            waterResistance: '优秀防水性能，可抵御日常液体接触',
            repairEase: '修复困难，通常需要整面重新喷涂',
            ecoFriendly: '含有机溶剂，环保性能一般',
            constructionTime: '单件家具约需3-5天完成全部工序'
        }
    },

    puColor: {
        id: 'puColor',
        name: 'PU色漆工艺',
        type: '耐用型',
        applicableWoods: ['oak', 'walnut', 'beech', 'pine', 'birch', 'cherry'],
        applicableScenes: ['livingRoom', 'bedroom', 'study', 'diningRoom', 'office'],
        appearanceFeatures: ['closed'],
        ecoLevel: 1,
        costLevel: 3,
        durability: {
            wearResistance: 5,
            waterResistance: 4,
            repairEase: 1
        },
        constructionComplexity: 4,
        glossOptions: ['matte', 'semiMatte', 'glossy'],
        colorOptions: ['light', 'deep'],
        constructionMethods: ['manual', 'factory'],
        description: 'PU色漆结合了PU漆的耐用性和色漆的装饰性，可呈现各种颜色效果，同时保持高耐磨性和高光泽度。适合追求色彩与耐用性兼备的用户。',
        recommendation: '适合需要彩色效果且要求高耐久性的家具，如酒店、办公场所等商业空间家具。',
        steps: [
            '木材表面打磨至240目砂纸',
            '清洁表面，去除灰尘和油污',
            '涂刷PU封闭底漆',
            '干燥后打磨平整',
            '调配所需颜色的PU色漆',
            '第一遍色漆，均匀涂装',
            '干燥8-12小时后检查并轻磨',
            '第二遍色漆，确保颜色均匀',
            '必要时第三遍加强效果',
            '干燥48小时后可使用，完全固化7天'
        ],
        risks: [
            '含有有机溶剂，环保性能较低',
            '对施工环境要求高，需专业设备',
            '颜色调配需要专业技能',
            '修补容易出现色差'
        ],
        maintenance: [
            '日常用柔软干布擦拭',
            '避免尖锐物品刮擦表面',
            '漆面损伤需专业人员修复',
            '避免高温和化学溶剂接触',
            '可定期打蜡保养'
        ],
        performanceDetail: {
            wearResistance: '极高耐磨性，适合商业级使用',
            waterResistance: '优秀防水性能，适合各种环境',
            repairEase: '修复困难，需专业人员和设备',
            ecoFriendly: '含有机溶剂，不适合儿童房和敏感人群',
            constructionTime: '单件家具约需4-6天完成全部工序'
        }
    },

    ncLacquer: {
        id: 'ncLacquer',
        name: 'NC硝基漆工艺',
        type: '经典型',
        applicableWoods: ['oak', 'walnut', 'beech', 'pine', 'birch', 'cherry'],
        applicableScenes: ['livingRoom', 'bedroom', 'study'],
        appearanceFeatures: ['open', 'closed'],
        ecoLevel: 2,
        costLevel: 2,
        durability: {
            wearResistance: 3,
            waterResistance: 2,
            repairEase: 3
        },
        constructionComplexity: 2,
        glossOptions: ['matte', 'semiMatte', 'glossy'],
        colorOptions: ['natural', 'light', 'deep'],
        constructionMethods: ['manual', 'factory'],
        description: 'NC漆（硝基漆）是传统经典涂料，干燥极快，施工方便。漆膜具有独特的温润质感，便于修复翻新，是美式家具和复古风格家具的常用工艺。',
        recommendation: '适合追求经典效果、方便日后翻新维护的用户，美式和复古风格家具首选。',
        steps: [
            '木材表面打磨至240-320目砂纸',
            '清洁表面，去除灰尘和油污',
            '喷涂或刷涂NC封闭底漆',
            '干燥30分钟-1小时后轻磨',
            '喷涂第一遍NC面漆',
            '干燥1-2小时后轻磨',
            '重复喷涂3-5遍，每遍间隔1-2小时',
            '最后一遍干燥24小时后可使用'
        ],
        risks: [
            '漆膜较软，耐磨性一般',
            '耐热性较差，不耐高温',
            '含有溶剂，需注意通风',
            '多遍喷涂才能达到理想效果'
        ],
        maintenance: [
            '日常用柔软干布擦拭',
            '避免高温物品接触',
            '划痕可打磨后局部补漆',
            '修复方便，可多次翻新',
            '定期保养可延长使用寿命'
        ],
        performanceDetail: {
            wearResistance: '中等耐磨，适合中等使用强度',
            waterResistance: '防水性能一般，需避免长时间接触水',
            repairEase: '修复方便，可局部打磨重新喷涂',
            ecoFriendly: '含溶剂但干燥快，气味散发快',
            constructionTime: '单件家具约需2-3天完成全部工序'
        }
    },

    uvCoating: {
        id: 'uvCoating',
        name: 'UV涂饰工艺',
        type: '工业型',
        applicableWoods: ['oak', 'beech', 'birch', 'pine'],
        applicableScenes: ['livingRoom', 'bedroom', 'study', 'diningRoom', 'office'],
        appearanceFeatures: ['closed'],
        ecoLevel: 2,
        costLevel: 3,
        durability: {
            wearResistance: 5,
            waterResistance: 5,
            repairEase: 1
        },
        constructionComplexity: 5,
        glossOptions: ['matte', 'semiMatte', 'glossy'],
        colorOptions: ['natural', 'light'],
        constructionMethods: ['factory'],
        description: 'UV涂饰采用紫外光固化技术，是目前工业化生产中最高效的涂装方式。漆膜硬度极高，耐磨耐刮，固化时间仅需数秒，适合大批量生产。',
        recommendation: '适合工厂批量生产的板式家具，或对耐磨性有极高要求的场合。仅支持工厂施工。',
        steps: [
            '木材表面精磨至320目以上',
            '清洁表面，确保无任何杂质',
            '辊涂或淋涂UV底漆',
            'UV灯照射固化（数秒）',
            '打磨平整',
            '辊涂或淋涂UV面漆',
            'UV灯照射固化',
            '检查漆面质量',
            '打包出厂'
        ],
        risks: [
            '只能工厂施工，不支持现场作业',
            '设备投资大，不适合小批量生产',
            '漆膜硬脆，难以修复',
            '对基材平整度要求极高'
        ],
        maintenance: [
            '日常用柔软干布擦拭',
            '避免尖锐物品刮擦',
            '漆面损伤难以修复',
            '避免高温和强化学溶剂',
            '保持清洁即可，基本无需保养'
        ],
        performanceDetail: {
            wearResistance: '极高耐磨性，工业化最高水平',
            waterResistance: '优异防水性能，几乎不受水分影响',
            repairEase: '修复极其困难，通常需要更换',
            ecoFriendly: '无溶剂排放，固化过程环保',
            constructionTime: '工业生产线效率极高，单件仅需数分钟'
        }
    },

    openFinish: {
        id: 'openFinish',
        name: '开放漆工艺',
        type: '效果型',
        applicableWoods: ['oak', 'walnut', 'beech', 'pine', 'cherry'],
        applicableScenes: ['livingRoom', 'bedroom', 'study'],
        appearanceFeatures: ['open'],
        ecoLevel: 2,
        costLevel: 2,
        durability: {
            wearResistance: 3,
            waterResistance: 3,
            repairEase: 2
        },
        constructionComplexity: 3,
        glossOptions: ['matte', 'semiMatte'],
        colorOptions: ['natural', 'light'],
        constructionMethods: ['manual', 'factory'],
        description: '开放漆是一种保留木材天然纹理的特殊涂装效果，漆膜不填平木孔，呈现自然的凹凸质感。适合纹理优美的实木，营造质朴自然的空间氛围。',
        recommendation: '适合追求自然质感、强调木材纹理美感的用户，特别推荐用于橡木、胡桃木等纹理出众的木材。',
        steps: [
            '木材表面打磨至180-240目砂纸',
            '清洁表面，去除灰尘',
            '涂刷专用开放漆底漆',
            '干燥后轻柔打磨，不要填平木孔',
            '第一遍开放漆面漆',
            '干燥后轻磨',
            '第二遍开放漆面漆',
            '干燥24小时后可使用'
        ],
        risks: [
            '漆膜较薄，防护性能略低',
            '不适合纹理细密的木材',
            '清洁时需注意凹凸纹理',
            '不适合高湿度环境'
        ],
        maintenance: [
            '使用软毛刷清洁纹理凹槽',
            '避免使用湿布直接擦拭',
            '定期使用专业保养剂',
            '出现磨损可局部补漆',
            '保持适宜室内湿度'
        ],
        performanceDetail: {
            wearResistance: '中等耐磨，纹理处较脆弱',
            waterResistance: '防水性能一般，需注意防潮',
            repairEase: '可修复但需注意纹理一致性',
            ecoFriendly: '开放漆多为水性或低溶剂配方',
            constructionTime: '单件家具约需3-4天完成全部工序'
        }
    },

    closedFinish: {
        id: 'closedFinish',
        name: '封闭漆工艺',
        type: '效果型',
        applicableWoods: ['oak', 'walnut', 'beech', 'pine', 'birch', 'cherry', 'teak'],
        applicableScenes: ['livingRoom', 'bedroom', 'study', 'diningRoom', 'childrenRoom', 'office'],
        appearanceFeatures: ['closed'],
        ecoLevel: 2,
        costLevel: 2,
        durability: {
            wearResistance: 4,
            waterResistance: 4,
            repairEase: 2
        },
        constructionComplexity: 3,
        glossOptions: ['matte', 'semiMatte', 'glossy'],
        colorOptions: ['natural', 'light', 'deep'],
        constructionMethods: ['manual', 'factory'],
        description: '封闭漆是将木材表面完全填平的涂装效果，形成光滑平整的漆膜。表面易于清洁，防护性能好，适合各种风格的家具和多种使用场景。',
        recommendation: '适合追求平整光滑效果、便于清洁的用户，特别适合有儿童的家庭和需要经常清洁的家具。',
        steps: [
            '木材表面打磨至240-320目砂纸',
            '清洁表面，去除灰尘',
            '涂刷封闭底漆，填平木孔',
            '干燥后打磨平整',
            '检查并补填未填平处',
            '涂刷第一遍面漆',
            '干燥后打磨',
            '涂刷第二遍面漆',
            '干燥24-48小时后可使用'
        ],
        risks: [
            '漆膜较厚，掩盖木材纹理',
            '施工工序较多，耗时较长',
            '漆膜开裂风险较开放漆高',
            '修复需要整面处理'
        ],
        maintenance: [
            '日常用柔软干布或微湿布擦拭',
            '易于清洁，适合日常使用',
            '避免尖锐物品划伤',
            '定期打蜡保养',
            '保持适宜温湿度'
        ],
        performanceDetail: {
            wearResistance: '良好耐磨性，适合日常使用',
            waterResistance: '良好防水性能，保护基材',
            repairEase: '可修复但需整面处理',
            ecoFriendly: '根据所用漆种而定',
            constructionTime: '单件家具约需3-5天完成全部工序'
        }
    }
};

// ============================================
// 场景数据
// ============================================
const SCENE_DATA = {
    livingRoom: {
        name: '客厅',
        characteristics: '家庭活动中心，人流量大，需考虑耐磨性和美观度',
        humidity: 'general',
        usageIntensity: 'medium'
    },
    bedroom: {
        name: '卧室',
        characteristics: '私密空间，注重环保和舒适感，人流量适中',
        humidity: 'general',
        usageIntensity: 'low'
    },
    diningRoom: {
        name: '餐厅',
        characteristics: '饮食区域，需防水防污，易清洁',
        humidity: 'general',
        usageIntensity: 'high'
    },
    childrenRoom: {
        name: '儿童房',
        characteristics: '儿童活动空间，环保要求最高，需耐划伤',
        humidity: 'general',
        usageIntensity: 'high'
    },
    office: {
        name: '办公室',
        characteristics: '办公环境，注重专业感和耐久性',
        humidity: 'general',
        usageIntensity: 'medium'
    },
    study: {
        name: '书房',
        characteristics: '阅读工作空间，注重静谧感和美观度',
        humidity: 'general',
        usageIntensity: 'medium'
    }
};

// ============================================
// 家具类型数据
// ============================================
const FURNITURE_DATA = {
    diningTable: {
        name: '餐桌',
        characteristics: '高频使用，需耐热耐水耐污',
        usageIntensity: 'high'
    },
    desk: {
        name: '书桌',
        characteristics: '书写工作使用，需耐磨耐划',
        usageIntensity: 'medium'
    },
    bookshelf: {
        name: '书柜',
        characteristics: '展示储物功能，注重美观度',
        usageIntensity: 'low'
    },
    wardrobe: {
        name: '衣柜',
        characteristics: '储物功能为主，需防潮防尘',
        usageIntensity: 'low'
    },
    bed: {
        name: '床',
        characteristics: '睡眠使用，注重环保和舒适感',
        usageIntensity: 'medium'
    },
    chair: {
        name: '椅子',
        characteristics: '坐具，频繁移动摩擦，需耐磨',
        usageIntensity: 'high'
    },
    teaTable: {
        name: '茶几',
        characteristics: '客厅配套，需耐水耐热',
        usageIntensity: 'medium'
    }
};

// ============================================
// 知识库文章数据
// ============================================
const KNOWLEDGE_DATA = {
    processIntro: {
        title: '各类涂饰工艺简介',
        content: `
            <h3>木蜡油工艺</h3>
            <p>木蜡油是一种由天然植物油（如亚麻籽油、向日葵油等）和植物蜡（如巴西棕榈蜡、蜂蜡等）混合而成的环保涂料。它能渗透到木材内部，形成透气的保护膜，既保护木材又保留天然质感。木蜡油施工简单，适合DIY，但需要定期保养。</p>

            <h3>水性漆工艺</h3>
            <p>水性漆以水为稀释剂，环保性能优异，低VOC排放。水性清漆能保留木材纹理，水性色漆可实现丰富的色彩效果。水性漆干燥快，施工方便，是目前家庭装修的主流选择。</p>

            <h3>PU漆工艺</h3>
            <p>PU漆（聚氨酯漆）是目前家具行业应用最广泛的涂料之一。漆膜硬度高，耐磨耐热，光泽度选择丰富。PU漆的缺点是含有有机溶剂，环保性能较低，施工需要良好通风。</p>

            <h3>NC漆工艺</h3>
            <p>NC漆（硝基漆）是传统经典涂料，干燥极快，施工方便。漆膜具有独特的温润质感，便于修复翻新。NC漆是美式家具和复古风格家具的常用工艺。</p>

            <h3>UV漆工艺</h3>
            <p>UV漆采用紫外光固化技术，是目前工业化生产中最高效的涂装方式。漆膜硬度极高，耐磨耐刮，固化时间仅需数秒。UV漆只能工厂施工，不支持现场作业。</p>
        `
    },
    woodCharacteristics: {
        title: '常见木材特性',
        content: `
            <h3>橡木</h3>
            <p>橡木纹理粗犷美观，质地坚硬，耐磨性好。适合开放漆效果，展现天然纹理之美。橡木餐桌、书桌等家具经久耐用。</p>

            <h3>胡桃木</h3>
            <p>胡桃木纹理优雅，色泽温润，稳定性好。是高档家具的首选材料。胡桃木家具适合简约、轻奢风格。</p>

            <h3>榉木</h3>
            <p>榉木纹理均匀，材质坚硬，性价比高。适合多种涂饰工艺，是中档家具的常见选择。</p>

            <h3>松木</h3>
            <p>松木纹理清晰自然，质地较软，易加工。价格实惠，适合儿童家具和经济型家具。需注意树脂处理。</p>

            <h3>桦木</h3>
            <p>桦木纹理细腻均匀，材质中等，表面光滑。适合封闭漆工艺，是板式家具的常用面材。</p>

            <h3>樱桃木</h3>
            <p>樱桃木纹理细腻优美，色泽温暖，随时间推移会逐渐变深。具有高贵典雅的气质，适合高档家具。</p>

            <h3>柚木</h3>
            <p>柚木含天然油脂，耐水耐腐蚀，稳定性极佳。适合户外家具和浴室家具，是高端耐候家具的首选。</p>
        `
    },
    openVsClosed: {
        title: '开放漆与封闭漆区别',
        content: `
            <h3>开放漆</h3>
            <p><strong>特点：</strong>保留木材天然纹理和木孔，呈现自然的凹凸质感。</p>
            <p><strong>效果：</strong>质朴自然，触感温润，能看到真实的木材纹理。</p>
            <p><strong>适用：</strong>纹理优美的实木，如橡木、胡桃木、樱桃木。</p>
            <p><strong>风格：</strong>北欧风、美式乡村风、原木风。</p>

            <h3>封闭漆</h3>
            <p><strong>特点：</strong>完全填平木孔，形成光滑平整的漆膜。</p>
            <p><strong>效果：</strong>平整光滑，易于清洁，现代感强。</p>
            <p><strong>适用：</strong>各种木材，特别适合纹理细密的木材。</p>
            <p><strong>风格：</strong>现代简约风、轻奢风、新中式。</p>

            <h3>如何选择</h3>
            <ul>
                <li>追求自然质感 → 选择开放漆</li>
                <li>追求光滑平整 → 选择封闭漆</li>
                <li>需要易于清洁 → 选择封闭漆</li>
                <li>展现木材纹理 → 选择开放漆</li>
                <li>儿童房家具 → 封闭漆更易清洁</li>
            </ul>
        `
    },
    defectsAndNotes: {
        title: '常见表面缺陷与注意事项',
        content: `
            <h3>常见涂装缺陷</h3>

            <h4>1. 橘皮现象</h4>
            <p>漆膜表面呈现类似橘皮的凹凸不平。原因：涂料粘度过高、喷涂距离不当、温度过低。解决：调整涂料粘度，保持适当喷涂距离。</p>

            <h4>2. 流挂现象</h4>
            <p>漆膜表面出现流淌痕迹。原因：涂料过稀、涂装过厚、温度过低。解决：控制涂料粘度，分多次薄涂。</p>

            <h4>3. 针孔现象</h4>
            <p>漆膜表面出现细小孔洞。原因：涂料搅拌后未静置、涂装过厚、干燥过快。解决：涂料搅拌后静置消泡，控制涂装厚度。</p>

            <h4>4. 发白现象</h4>
            <p>漆膜干燥后呈现白色雾状。原因：环境湿度过高、基材含水率过高。解决：控制施工环境湿度，确保基材干燥。</p>

            <h4>5. 剥落起皮</h4>
            <p>漆膜与基材分离脱落。原因：基材处理不当、含水率过高、底漆面漆不配套。解决：做好基材处理，选择配套产品。</p>

            <h3>施工注意事项</h3>
            <ul>
                <li>施工环境温度：15-25℃为宜</li>
                <li>施工环境湿度：40-70%为宜</li>
                <li>基材含水率：8-12%为宜</li>
                <li>保持施工环境清洁无尘</li>
                <li>严格按照产品说明配比</li>
                <li>每道工序间隔时间要充足</li>
                <li>打磨方向顺木纹</li>
                <li>涂装方向顺木纹</li>
            </ul>
        `
    }
};

// ============================================
// 评分规则配置
// ============================================
const SCORING_RULES = {
    // 木材匹配权重
    woodMatch: {
        weight: 15,
        matchScore: 100,
        partialMatchScore: 50,
        noMatchScore: 0
    },
    // 场景匹配权重
    sceneMatch: {
        weight: 15,
        matchScore: 100,
        partialMatchScore: 50,
        noMatchScore: 0
    },
    // 外观偏好权重
    appearanceMatch: {
        weight: 12,
        matchScore: 100,
        partialMatchScore: 60,
        noMatchScore: 20
    },
    // 环保要求权重
    ecoRequirement: {
        weight: 18,
        levels: {
            high: { 3: 100, 2: 40, 1: 0 },
            medium: { 3: 80, 2: 100, 1: 40 },
            low: { 3: 60, 2: 80, 1: 100 }
        }
    },
    // 预算匹配权重
    budgetMatch: {
        weight: 12,
        levels: {
            economy: { 1: 100, 2: 60, 3: 20 },
            standard: { 1: 70, 2: 100, 3: 70 },
            premium: { 1: 40, 2: 70, 3: 100 }
        }
    },
    // 使用强度匹配权重
    usageIntensity: {
        weight: 10,
        levels: {
            low: { 1: 80, 2: 100, 3: 90, 4: 70, 5: 50 },
            medium: { 1: 60, 2: 80, 3: 100, 4: 90, 5: 70 },
            high: { 1: 30, 2: 50, 3: 70, 4: 90, 5: 100 }
        }
    },
    // 环境湿度匹配权重
    humidityMatch: {
        weight: 8,
        levels: {
            dry: { 1: 90, 2: 100, 3: 80, 4: 70, 5: 60 },
            normal: { 1: 80, 2: 100, 3: 100, 4: 90, 5: 80 },
            humid: { 1: 50, 2: 70, 3: 90, 4: 100, 5: 100 }
        }
    },
    // 光泽要求匹配权重
    glossMatch: {
        weight: 5,
        matchScore: 100,
        partialMatchScore: 60,
        noMatchScore: 30
    },
    // 颜色需求匹配权重
    colorMatch: {
        weight: 5,
        matchScore: 100,
        partialMatchScore: 60,
        noMatchScore: 30
    }
};

// ============================================
// 导出数据（供其他模块使用）
// ============================================
// 由于使用纯前端开发，数据直接挂载到window对象
window.WOOD_DATA = WOOD_DATA;
window.PROCESS_DATA = PROCESS_DATA;
window.SCENE_DATA = SCENE_DATA;
window.FURNITURE_DATA = FURNITURE_DATA;
window.KNOWLEDGE_DATA = KNOWLEDGE_DATA;
window.SCORING_RULES = SCORING_RULES;
