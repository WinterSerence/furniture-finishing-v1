/**
 * 木家具表面涂饰工艺推荐系统 V1.0
 * 核心逻辑文件
 *
 * 本文件包含系统的核心功能：
 * - 页面导航控制
 * - 参数输入处理
 * - 推荐评分算法
 * - 结果展示
 * - 工艺对比
 * - 知识库展示
 *
 * 版权所有 © 2024
 */

// ============================================
// 全局状态管理
// ============================================
const AppState = {
    // 当前页面
    currentPage: 'home',
    // 用户输入参数
    userInput: null,
    // 推荐结果
    recommendationResult: null,
    // 对比选中的工艺
    compareSelections: ['waxOil', 'waterBasedClear', 'puClear']
};

// ============================================
// 工具函数
// ============================================
const Utils = {
    /**
     * 显示提示消息
     * @param {string} message - 消息内容
     * @param {string} type - 消息类型 (success, error, info)
     */
    showToast(message, type = 'info') {
        // 移除已存在的toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        // 创建新toast
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        // 显示toast
        setTimeout(() => toast.classList.add('show'), 10);

        // 3秒后隐藏
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    /**
     * 获取工艺名称
     * @param {string} id - 工艺ID
     * @returns {string} 工艺名称
     */
    getProcessName(id) {
        const process = PROCESS_DATA[id];
        return process ? process.name : id;
    },

    /**
     * 获取木材名称
     * @param {string} id - 木材ID
     * @returns {string} 木材名称
     */
    getWoodName(id) {
        const wood = WOOD_DATA[id];
        return wood ? wood.name : id;
    },

    /**
     * 获取场景名称
     * @param {string} id - 场景ID
     * @returns {string} 场景名称
     */
    getSceneName(id) {
        const scene = SCENE_DATA[id];
        return scene ? scene.name : id;
    },

    /**
     * 获取家具名称
     * @param {string} id - 家具ID
     * @returns {string} 家具名称
     */
    getFurnitureName(id) {
        const furniture = FURNITURE_DATA[id];
        return furniture ? furniture.name : id;
    },

    /**
     * 获取光泽名称
     * @param {string} id - 光泽ID
     * @returns {string} 光泽名称
     */
    getGlossName(id) {
        const glossMap = {
            'matte': '哑光',
            'semiMatte': '半哑',
            'glossy': '亮光'
        };
        return glossMap[id] || id;
    },

    /**
     * 获取颜色需求名称
     * @param {string} id - 颜色需求ID
     * @returns {string} 颜色需求名称
     */
    getColorName(id) {
        const colorMap = {
            'natural': '保留原木色',
            'light': '轻微着色',
            'deep': '深色改色'
        };
        return colorMap[id] || id;
    },

    /**
     * 获取使用强度名称
     * @param {string} id - 使用强度ID
     * @returns {string} 使用强度名称
     */
    getIntensityName(id) {
        const intensityMap = {
            'low': '低',
            'medium': '中',
            'high': '高'
        };
        return intensityMap[id] || id;
    },

    /**
     * 获取环境湿度名称
     * @param {string} id - 环境湿度ID
     * @returns {string} 环境湿度名称
     */
    getHumidityName(id) {
        const humidityMap = {
            'dry': '干燥',
            'normal': '一般',
            'humid': '潮湿'
        };
        return humidityMap[id] || id;
    },

    /**
     * 获取环保等级名称
     * @param {number} level - 环保等级
     * @returns {string} 环保等级名称
     */
    getEcoLevelName(level) {
        const levelMap = {
            1: '低',
            2: '中',
            3: '高'
        };
        return levelMap[level] || '未知';
    },

    /**
     * 获取预算等级名称
     * @param {string} id - 预算等级ID
     * @returns {string} 预算等级名称
     */
    getBudgetName(id) {
        const budgetMap = {
            'economy': '经济型',
            'standard': '标准型',
            'premium': '高配型'
        };
        return budgetMap[id] || id;
    },

    /**
     * 获取施工方式名称
     * @param {string} id - 施工方式ID
     * @returns {string} 施工方式名称
     */
    getMethodName(id) {
        const methodMap = {
            'manual': '手工涂装',
            'factory': '工厂喷涂',
            'any': '不限'
        };
        return methodMap[id] || id;
    },

    /**
     * 获取外观偏好名称
     * @param {string} id - 外观偏好ID
     * @returns {string} 外观偏好名称
     */
    getAppearanceName(id) {
        const appearanceMap = {
            'open': '开放纹理',
            'closed': '封闭平整'
        };
        return appearanceMap[id] || id;
    },

    /**
     * 获取评分等级CSS类名
     * @param {number} score - 评分 (1-5)
     * @returns {string} CSS类名
     */
    getScoreClass(score) {
        if (score >= 4) return 'high';
        if (score >= 3) return 'medium';
        return 'low';
    },

    /**
     * 获取评分百分比
     * @param {number} score - 评分 (1-5)
     * @returns {number} 百分比
     */
    getScorePercent(score) {
        return (score / 5) * 100;
    }
};

// ============================================
// 页面导航控制
// ============================================
const Navigation = {
    /**
     * 初始化导航
     */
    init() {
        // 绑定导航点击事件
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const page = e.currentTarget.dataset.page;
                if (page) {
                    this.goToPage(page);
                }
            });
        });

        // 绑定首页CTA按钮
        const ctaButton = document.querySelector('.home-cta');
        if (ctaButton) {
            ctaButton.addEventListener('click', () => {
                this.goToPage('input');
            });
        }

        // 监听滚动事件
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 10) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    },

    /**
     * 跳转到指定页面
     * @param {string} pageName - 页面名称
     */
    goToPage(pageName) {
        // 更新状态
        AppState.currentPage = pageName;

        // 更新导航激活状态
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === pageName);
        });

        // 切换页面显示
        document.querySelectorAll('.page').forEach(page => {
            page.classList.toggle('active', page.id === `${pageName}Page`);
        });

        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // 页面特定初始化
        this.onPageEnter(pageName);
    },

    /**
     * 页面进入时的初始化
     * @param {string} pageName - 页面名称
     */
    onPageEnter(pageName) {
        switch (pageName) {
            case 'compare':
                ComparePage.init();
                break;
            case 'knowledge':
                KnowledgePage.init();
                break;
            case 'result':
                ResultPage.render();
                break;
        }
    }
};

// ============================================
// 首页功能
// ============================================
const HomePage = {
    /**
     * 初始化首页
     */
    init() {
        // 渲染工艺展示卡片
        this.renderProcessShowcase();
    },

    /**
     * 渲染工艺展示卡片
     */
    renderProcessShowcase() {
        const container = document.querySelector('.process-grid');
        if (!container) return;

        // 选择要展示的工艺（6种代表工艺）
        const showcaseProcesses = ['waxOil', 'waterBasedClear', 'puClear', 'ncLacquer', 'openFinish', 'closedFinish'];

        container.innerHTML = showcaseProcesses.map(id => {
            const process = PROCESS_DATA[id];
            return `
                <div class="process-card">
                    <div class="process-card-header">
                        <div class="process-card-title">${process.name}</div>
                        <div class="process-card-type">${process.type}</div>
                    </div>
                    <div class="process-card-body">
                        <p class="process-card-desc">${process.description.substring(0, 80)}...</p>
                        <div class="process-card-tags">
                            <span class="process-tag">环保等级: ${Utils.getEcoLevelName(process.ecoLevel)}</span>
                            <span class="process-tag">耐磨: ${process.durability.wearResistance}/5</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
};

// ============================================
// 参数输入页功能
// ============================================
const InputPage = {
    /**
     * 初始化输入页
     */
    init() {
        // 绑定表单提交事件
        const form = document.getElementById('inputForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit();
            });
        }

        // 绑定重置按钮
        const resetBtn = document.getElementById('resetBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.resetForm();
            });
        }
    },

    /**
     * 收集表单数据
     * @returns {Object} 表单数据对象
     */
    collectFormData() {
        return {
            wood: document.getElementById('woodSelect').value,
            furniture: document.getElementById('furnitureSelect').value,
            scene: document.getElementById('sceneSelect').value,
            intensity: document.querySelector('input[name="intensity"]:checked')?.value,
            humidity: document.querySelector('input[name="humidity"]:checked')?.value,
            appearance: document.querySelector('input[name="appearance"]:checked')?.value,
            gloss: document.querySelector('input[name="gloss"]:checked')?.value,
            color: document.querySelector('input[name="color"]:checked')?.value,
            eco: document.querySelector('input[name="eco"]:checked')?.value,
            budget: document.querySelector('input[name="budget"]:checked')?.value,
            method: document.querySelector('input[name="method"]:checked')?.value
        };
    },

    /**
     * 验证表单数据
     * @param {Object} data - 表单数据
     * @returns {boolean} 是否有效
     */
    validateForm(data) {
        const requiredFields = ['wood', 'furniture', 'scene', 'intensity', 'humidity', 'appearance', 'gloss', 'color', 'eco', 'budget', 'method'];

        for (const field of requiredFields) {
            if (!data[field]) {
                Utils.showToast(`请完整填写所有选项`, 'error');
                return false;
            }
        }

        return true;
    },

    /**
     * 处理表单提交
     */
    handleSubmit() {
        const formData = this.collectFormData();

        if (!this.validateForm(formData)) {
            return;
        }

        // 保存用户输入
        AppState.userInput = formData;

        // 计算推荐结果
        AppState.recommendationResult = RecommendationEngine.calculate(formData);

        // 跳转到结果页
        Navigation.goToPage('result');
    },

    /**
     * 重置表单
     */
    resetForm() {
        document.getElementById('inputForm').reset();
        Utils.showToast('表单已重置', 'info');
    }
};

// ============================================
// 推荐评分引擎
// ============================================
const RecommendationEngine = {
    /**
     * 计算推荐结果
     * @param {Object} input - 用户输入参数
     * @returns {Object} 推荐结果
     */
    calculate(input) {
        const results = [];

        // 遍历所有工艺进行评分
        for (const [processId, process] of Object.entries(PROCESS_DATA)) {
            const score = this.calculateProcessScore(process, input);
            results.push({
                id: processId,
                name: process.name,
                type: process.type,
                totalScore: score.totalScore,
                scoreBreakdown: score.breakdown,
                process: process
            });
        }

        // 按总分排序
        results.sort((a, b) => b.totalScore - a.totalScore);

        // 分类结果
        return {
            primary: results[0],
            alternatives: [results[1], results[2]],
            notRecommended: results.slice(3).map(r => ({
                id: r.id,
                name: r.name,
                reason: this.getNotRecommendedReason(r, input)
            })),
            allResults: results
        };
    },

    /**
     * 计算单个工艺的评分
     * @param {Object} process - 工艺数据
     * @param {Object} input - 用户输入
     * @returns {Object} 评分结果
     */
    calculateProcessScore(process, input) {
        const rules = SCORING_RULES;
        let totalScore = 0;
        const breakdown = {};

        // 1. 木材匹配评分
        const woodMatch = this.scoreWoodMatch(process, input.wood);
        breakdown.woodMatch = woodMatch * rules.woodMatch.weight / 100;
        totalScore += breakdown.woodMatch;

        // 2. 场景匹配评分
        const sceneMatch = this.scoreSceneMatch(process, input.scene);
        breakdown.sceneMatch = sceneMatch * rules.sceneMatch.weight / 100;
        totalScore += breakdown.sceneMatch;

        // 3. 外观偏好匹配评分
        const appearanceMatch = this.scoreAppearanceMatch(process, input.appearance);
        breakdown.appearanceMatch = appearanceMatch * rules.appearanceMatch.weight / 100;
        totalScore += breakdown.appearanceMatch;

        // 4. 环保要求评分
        const ecoScore = this.scoreEcoRequirement(process, input.eco);
        breakdown.ecoScore = ecoScore * rules.ecoRequirement.weight / 100;
        totalScore += breakdown.ecoScore;

        // 5. 预算匹配评分
        const budgetScore = this.scoreBudgetMatch(process, input.budget);
        breakdown.budgetScore = budgetScore * rules.budgetMatch.weight / 100;
        totalScore += breakdown.budgetScore;

        // 6. 使用强度评分
        const intensityScore = this.scoreUsageIntensity(process, input.intensity);
        breakdown.intensityScore = intensityScore * rules.usageIntensity.weight / 100;
        totalScore += breakdown.intensityScore;

        // 7. 环境湿度评分
        const humidityScore = this.scoreHumidityMatch(process, input.humidity);
        breakdown.humidityScore = humidityScore * rules.humidityMatch.weight / 100;
        totalScore += breakdown.humidityScore;

        // 8. 光泽要求评分
        const glossScore = this.scoreGlossMatch(process, input.gloss);
        breakdown.glossScore = glossScore * rules.glossMatch.weight / 100;
        totalScore += breakdown.glossScore;

        // 9. 颜色需求评分
        const colorScore = this.scoreColorMatch(process, input.color);
        breakdown.colorScore = colorScore * rules.colorMatch.weight / 100;
        totalScore += breakdown.colorScore;

        // 10. 施工方式评分
        const methodScore = this.scoreConstructionMethod(process, input.method);
        breakdown.methodScore = methodScore * 5 / 100;
        totalScore += breakdown.methodScore;

        return {
            totalScore: Math.round(totalScore * 10) / 10,
            breakdown
        };
    },

    /**
     * 评分 - 木材匹配
     */
    scoreWoodMatch(process, woodId) {
        if (process.applicableWoods.includes(woodId)) {
            return SCORING_RULES.woodMatch.matchScore;
        }
        return SCORING_RULES.woodMatch.noMatchScore;
    },

    /**
     * 评分 - 场景匹配
     */
    scoreSceneMatch(process, sceneId) {
        if (process.applicableScenes.includes(sceneId)) {
            return SCORING_RULES.sceneMatch.matchScore;
        }
        return SCORING_RULES.sceneMatch.noMatchScore;
    },

    /**
     * 评分 - 外观偏好
     */
    scoreAppearanceMatch(process, appearanceId) {
        if (process.appearanceFeatures.includes(appearanceId)) {
            return SCORING_RULES.appearanceMatch.matchScore;
        }
        // 如果工艺同时支持开放和封闭，给予部分分数
        if (process.appearanceFeatures.includes('open') && process.appearanceFeatures.includes('closed')) {
            return SCORING_RULES.appearanceMatch.partialMatchScore;
        }
        return SCORING_RULES.appearanceMatch.noMatchScore;
    },

    /**
     * 评分 - 环保要求
     */
    scoreEcoRequirement(process, ecoLevel) {
        const levels = SCORING_RULES.ecoRequirement.levels[ecoLevel];
        return levels[process.ecoLevel] || 0;
    },

    /**
     * 评分 - 预算匹配
     */
    scoreBudgetMatch(process, budgetLevel) {
        const levels = SCORING_RULES.budgetMatch.levels[budgetLevel];
        return levels[process.costLevel] || 0;
    },

    /**
     * 评分 - 使用强度
     */
    scoreUsageIntensity(process, intensityLevel) {
        const levels = SCORING_RULES.usageIntensity.levels[intensityLevel];
        return levels[process.durability.wearResistance] || 0;
    },

    /**
     * 评分 - 环境湿度
     */
    scoreHumidityMatch(process, humidityLevel) {
        const levels = SCORING_RULES.humidityMatch.levels[humidityLevel];
        return levels[process.durability.waterResistance] || 0;
    },

    /**
     * 评分 - 光泽要求
     */
    scoreGlossMatch(process, glossId) {
        if (process.glossOptions.includes(glossId)) {
            return SCORING_RULES.glossMatch.matchScore;
        }
        return SCORING_RULES.glossMatch.noMatchScore;
    },

    /**
     * 评分 - 颜色需求
     */
    scoreColorMatch(process, colorId) {
        if (process.colorOptions.includes(colorId)) {
            return SCORING_RULES.colorMatch.matchScore;
        }
        // 如果工艺支持多种颜色选项，给予部分分数
        if (process.colorOptions.length > 1) {
            return SCORING_RULES.colorMatch.partialMatchScore;
        }
        return SCORING_RULES.colorMatch.noMatchScore;
    },

    /**
     * 评分 - 施工方式
     */
    scoreConstructionMethod(process, methodId) {
        if (methodId === 'any') return 100;
        if (process.constructionMethods.includes(methodId)) return 100;
        return 0;
    },

    /**
     * 获取不推荐原因
     */
    getNotRecommendedReason(result, input) {
        const reasons = [];
        const process = result.process;

        // 检查木材适用性
        if (!process.applicableWoods.includes(input.wood)) {
            reasons.push(`不适用于${Utils.getWoodName(input.wood)}`);
        }

        // 检查场景适用性
        if (!process.applicableScenes.includes(input.scene)) {
            reasons.push(`不建议用于${Utils.getSceneName(input.scene)}`);
        }

        // 检查环保要求
        if (input.eco === 'high' && process.ecoLevel < 3) {
            reasons.push('环保等级不满足要求');
        }

        // 检查施工方式
        if (input.method === 'manual' && !process.constructionMethods.includes('manual')) {
            reasons.push('不支持手工施工');
        }

        // 检查外观偏好
        if (!process.appearanceFeatures.includes(input.appearance)) {
            reasons.push(`不支持${Utils.getAppearanceName(input.appearance)}效果`);
        }

        // 如果没有特定原因，返回综合评分较低
        if (reasons.length === 0) {
            reasons.push('综合匹配度较低');
        }

        return reasons.join('；');
    }
};

// ============================================
// 结果页功能
// ============================================
const ResultPage = {
    /**
     * 渲染结果页
     */
    render() {
        if (!AppState.recommendationResult) {
            document.getElementById('resultContent').innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📋</div>
                    <div class="empty-title">暂无推荐结果</div>
                    <div class="empty-desc">请先填写参数信息</div>
                    <button class="btn btn-primary" onclick="Navigation.goToPage('input')" style="margin-top: 20px;">
                        开始填写参数
                    </button>
                </div>
            `;
            return;
        }

        const result = AppState.recommendationResult;
        const container = document.getElementById('resultContent');

        container.innerHTML = `
            <!-- 输入参数汇总 -->
            ${this.renderInputSummary()}

            <!-- 最优推荐 -->
            <div class="recommendation-section">
                <h3>⭐ 最优推荐方案</h3>
                ${this.renderRecommendationCard(result.primary, true)}
            </div>

            <!-- 备选方案 -->
            <div class="recommendation-section">
                <h3>🔄 备选方案</h3>
                ${result.alternatives.map(alt => this.renderRecommendationCard(alt, false)).join('')}
            </div>

            <!-- 不推荐原因 -->
            <div class="not-recommended">
                <h3>⚠ 不推荐工艺说明</h3>
                <div class="not-recommended-list">
                    ${result.notRecommended.slice(0, 6).map(item => `
                        <div class="not-recommended-item">
                            <h4>${item.name}</h4>
                            <p>${item.reason}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    /**
     * 渲染输入参数汇总
     */
    renderInputSummary() {
        const input = AppState.userInput;
        return `
            <div class="input-summary">
                <div class="summary-title">📋 您的选择参数</div>
                <div class="summary-grid">
                    <div class="summary-item">
                        <span class="summary-label">木材种类</span>
                        <span class="summary-value">${Utils.getWoodName(input.wood)}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">家具类型</span>
                        <span class="summary-value">${Utils.getFurnitureName(input.furniture)}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">使用场景</span>
                        <span class="summary-value">${Utils.getSceneName(input.scene)}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">使用强度</span>
                        <span class="summary-value">${Utils.getIntensityName(input.intensity)}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">环境湿度</span>
                        <span class="summary-value">${Utils.getHumidityName(input.humidity)}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">外观偏好</span>
                        <span class="summary-value">${Utils.getAppearanceName(input.appearance)}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">光泽要求</span>
                        <span class="summary-value">${Utils.getGlossName(input.gloss)}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">颜色需求</span>
                        <span class="summary-value">${Utils.getColorName(input.color)}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">环保要求</span>
                        <span class="summary-value">${Utils.getIntensityName(input.eco)}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">预算等级</span>
                        <span class="summary-value">${Utils.getBudgetName(input.budget)}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">施工方式</span>
                        <span class="summary-value">${Utils.getMethodName(input.method)}</span>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * 渲染推荐卡片
     */
    renderRecommendationCard(result, isPrimary) {
        const process = result.process;
        return `
            <div class="recommendation-card ${isPrimary ? 'primary' : 'secondary'}">
                <div class="recommendation-header">
                    <div class="recommendation-title">
                        <span class="recommendation-name">${process.name}</span>
                        <span class="recommendation-type">${process.type}</span>
                    </div>
                    <div class="recommendation-score">
                        <div class="score-label">推荐指数</div>
                        <div class="score-value">${result.totalScore}</div>
                    </div>
                </div>
                <div class="recommendation-body">
                    <!-- 推荐理由 -->
                    <div class="recommendation-section-item">
                        <div class="recommendation-section-title">💡 推荐理由</div>
                        <p class="recommendation-text">${process.recommendation}</p>
                    </div>

                    <!-- 工艺说明 -->
                    <div class="recommendation-section-item">
                        <div class="recommendation-section-title">📖 工艺说明</div>
                        <p class="recommendation-text">${process.description}</p>
                    </div>

                    <!-- 施工步骤 -->
                    <div class="recommendation-section-item">
                        <div class="recommendation-section-title">🔧 施工步骤</div>
                        <div class="steps-list">
                            ${process.steps.map((step, index) => `
                                <div class="step-item">
                                    <div class="step-number">${index + 1}</div>
                                    <div class="step-content">${step}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- 性能评分 -->
                    <div class="recommendation-section-item">
                        <div class="recommendation-section-title">📊 性能评分</div>
                        <div class="performance-grid">
                            <div class="performance-item">
                                <div class="performance-label">耐磨性</div>
                                <div class="performance-bar">
                                    <div class="performance-fill ${Utils.getScoreClass(process.durability.wearResistance)}"
                                         style="width: ${Utils.getScorePercent(process.durability.wearResistance)}%"></div>
                                </div>
                                <div class="performance-value">${process.durability.wearResistance}/5</div>
                            </div>
                            <div class="performance-item">
                                <div class="performance-label">耐水性</div>
                                <div class="performance-bar">
                                    <div class="performance-fill ${Utils.getScoreClass(process.durability.waterResistance)}"
                                         style="width: ${Utils.getScorePercent(process.durability.waterResistance)}%"></div>
                                </div>
                                <div class="performance-value">${process.durability.waterResistance}/5</div>
                            </div>
                            <div class="performance-item">
                                <div class="performance-label">修复便利性</div>
                                <div class="performance-bar">
                                    <div class="performance-fill ${Utils.getScoreClass(process.durability.repairEase)}"
                                         style="width: ${Utils.getScorePercent(process.durability.repairEase)}%"></div>
                                </div>
                                <div class="performance-value">${process.durability.repairEase}/5</div>
                            </div>
                        </div>
                    </div>

                    <!-- 风险提示 -->
                    <div class="recommendation-section-item">
                        <div class="recommendation-section-title">⚠ 风险提示</div>
                        <div class="risks-list">
                            ${process.risks.map(risk => `
                                <div class="risk-item">
                                    <span class="risk-icon">⚠</span>
                                    <span class="risk-text">${risk}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- 维护建议 -->
                    <div class="recommendation-section-item">
                        <div class="recommendation-section-title">🛡️ 维护建议</div>
                        <div class="maintenance-list">
                            ${process.maintenance.map(item => `
                                <div class="maintenance-item">
                                    <span class="maintenance-icon">✓</span>
                                    <span class="maintenance-text">${item}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * 初始化结果页
     */
    init() {
        // 绑定打印按钮
        const printBtn = document.getElementById('printBtn');
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                this.printResult();
            });
        }

        // 绑定返回按钮
        const backBtn = document.getElementById('backToInputBtn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                Navigation.goToPage('input');
            });
        }

        // 绑定重新推荐按钮
        const restartBtn = document.getElementById('restartBtn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                Navigation.goToPage('input');
            });
        }
    },

    /**
     * 打印结果
     */
    printResult() {
        window.print();
    }
};

// ============================================
// 对比页功能
// ============================================
const ComparePage = {
    /**
     * 初始化对比页
     */
    init() {
        this.bindEvents();
        this.renderCompareTable();
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        const selects = document.querySelectorAll('.compare-select');
        selects.forEach((select, index) => {
            select.addEventListener('change', () => {
                AppState.compareSelections[index] = select.value;
                this.renderCompareTable();
            });
        });
    },

    /**
     * 渲染对比表格
     */
    renderCompareTable() {
        const container = document.getElementById('compareTableContainer');
        if (!container) return;

        const processes = AppState.compareSelections.map(id => PROCESS_DATA[id]).filter(Boolean);

        if (processes.length === 0) {
            container.innerHTML = '<div class="empty-state">请选择要对比的工艺</div>';
            return;
        }

        container.innerHTML = `
            <table class="compare-table">
                <thead>
                    <tr>
                        <th class="property-col">对比项目</th>
                        ${processes.map(p => `<th>${p.name}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="property-col">工艺类型</td>
                        ${processes.map(p => `<td>${p.type}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">环保等级</td>
                        ${processes.map(p => `<td>${Utils.getEcoLevelName(p.ecoLevel)}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">成本等级</td>
                        ${processes.map(p => `<td>${p.costLevel === 1 ? '低' : p.costLevel === 2 ? '中' : '高'}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">耐磨评分</td>
                        ${processes.map(p => `<td>${'★'.repeat(p.durability.wearResistance)}${'☆'.repeat(5 - p.durability.wearResistance)}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">耐水评分</td>
                        ${processes.map(p => `<td>${'★'.repeat(p.durability.waterResistance)}${'☆'.repeat(5 - p.durability.waterResistance)}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">修复便利性</td>
                        ${processes.map(p => `<td>${'★'.repeat(p.durability.repairEase)}${'☆'.repeat(5 - p.durability.repairEase)}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">施工复杂度</td>
                        ${processes.map(p => `<td>${'★'.repeat(p.constructionComplexity)}${'☆'.repeat(5 - p.constructionComplexity)}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">光泽选择</td>
                        ${processes.map(p => `<td>${p.glossOptions.map(g => Utils.getGlossName(g)).join('、')}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">颜色选项</td>
                        ${processes.map(p => `<td>${p.colorOptions.map(c => Utils.getColorName(c)).join('、')}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">施工方式</td>
                        ${processes.map(p => `<td>${p.constructionMethods.map(m => Utils.getMethodName(m)).join('、')}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">适用木材</td>
                        ${processes.map(p => `<td style="font-size: 0.85rem;">${p.applicableWoods.slice(0, 4).map(w => Utils.getWoodName(w)).join('、')}等</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="property-col">适用场景</td>
                        ${processes.map(p => `<td style="font-size: 0.85rem;">${p.applicableScenes.map(s => Utils.getSceneName(s)).join('、')}</td>`).join('')}
                    </tr>
                </tbody>
            </table>
        `;
    }
};

// ============================================
// 知识库页功能
// ============================================
const KnowledgePage = {
    /**
     * 初始化知识库页
     */
    init() {
        this.bindEvents();
        this.showArticle('processIntro');
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        document.querySelectorAll('.knowledge-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const articleId = e.currentTarget.dataset.article;
                this.showArticle(articleId);
            });
        });
    },

    /**
     * 显示文章
     */
    showArticle(articleId) {
        // 更新标签激活状态
        document.querySelectorAll('.knowledge-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.article === articleId);
        });

        // 更新文章显示
        document.querySelectorAll('.knowledge-article').forEach(article => {
            article.classList.toggle('active', article.id === `article-${articleId}`);
        });
    }
};

// ============================================
// 应用初始化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // 初始化导航
    Navigation.init();

    // 初始化各页面
    HomePage.init();
    InputPage.init();
    ResultPage.init();

    // 默认显示首页
    Navigation.goToPage('home');

    console.log('木家具表面涂饰工艺推荐系统 V1.0 已加载完成');
});
