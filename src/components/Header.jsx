import { useState } from 'react';

const Header = () => {
    const [showModelMenu, setShowModelMenu] = useState(false);
    const [currentModel, setCurrentModel] = useState("zai-org/GLM-4.6");

    const models = [
        "zai-org/GLM-4.6",
        "deepseek-ai/DeepSeek-V3.1-Terminus",
        "moonshotai/Kimi-K2-Thinking",
        "Qwen/Qwen3-VL-235B",
        "baidu/ERNIE-4.5-300B-A47B",
    ];

    // 裁切模型名称字符串，只提取 "/" 后面的部分
    const getModelDisplayName = (name) => {
        if (!name) return "";
        return name.includes('/') ? name.split('/')[1] : name;
    };

    return (
        
        // 中间改为 minmax(0,auto)，允许它被压缩到 0
        <header className="h-[40px] w-full bg-[#202123] border-b border-[#4d4d4f] grid grid-cols-[1fr_minmax(0,auto)_1fr] items-center px-3 text-gray-200 relative select-none z-50">

            {/* --- 左侧区域 --- */}
            {/*  min-w-fit禁止 Grid 压缩这一栏的宽度，保证按钮永远完整显示，直到把中间挤没
            z-20：万一窗口极小（如手机），防止标题层级盖住按钮。
            */}
            <div className="flex items-center gap-[10px] justify-self-start min-w-fit z-20">

                {/* 侧边栏按钮 */}
                <button className="p-1.5 hover:bg-[#2A2B32] rounded-md transition-colors text-gray-300 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21 3C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H21ZM7 5H4V19H7V5ZM20 5H9V19H20V5Z"></path>
                    </svg>
                </button>

                {/* 模型选择组件 */}
                {/* 删掉了 min-w-0，防止它压缩自己 */}
                <div className="relative">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowModelMenu(!showModelMenu);
                        }}
                        // 删除了 max-w-full，添加 max-w-[40vw]
                        // 保险，防止在极小屏幕（比如手机）上左侧太宽把右侧挤出屏幕，
                        // 但在 PC 上 40vw 足够宽，一般不会触发省略号。
                        className="flex items-center gap-1 px-2 py-1 hover:bg-[#2A2B32] rounded-md text-sm font-medium transition-colors max-w-[40vw]"
                    >
                        <span className="truncate">{getModelDisplayName(currentModel)}</span>
                        <svg className={`w-4 h-4 text-gray-400 transition-transform flex-shrink-0 ${showModelMenu ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="currentColor"><path d="M12 16L6 10H18L12 16Z" /></svg>
                    </button>

                    {/* 下拉菜单 */}
                    {showModelMenu && (
                        <>
                            <div className="fixed inset-0 z-40" onClick={() => setShowModelMenu(false)}></div>
                            <div className="absolute top-full left-0 mt-1 w-[320px] bg-[#202123] border border-[#4d4d4f] rounded-md shadow-xl z-50 py-1 scroll-shadows max-h-[400px] overflow-y-auto">
                                {models.map((model) => (
                                    <div
                                        key={model}
                                        className="px-3 py-2.5 text-sm hover:bg-[#2A2B32] cursor-pointer text-gray-100 flex items-center justify-between group"
                                        onClick={() => {
                                            setCurrentModel(model);
                                            setShowModelMenu(false);
                                        }}
                                    >
                                        <span className="truncate">{model}</span>
                                        {currentModel === model && (
                                            <svg className="w-[20px] h-[20px] text-green-500 flex-shrink-0 ml-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 11.917 9.724 16.5 19 7.5" />
                                            </svg>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* --- 中间标题区域 --- */}
            {/* Grid 此时在中间是 minmax(0, auto)。
当中间格子被左右两边的 min-w-fit 挤压变小时，文字变成省略号。
            */}
            <div className="justify-self-center w-full px-2">
                <div className="font-bold text-sm text-gray-300 truncate text-center">
                    新对话 (New Chat) - 这是一个很长很长的标题测试压缩效果
                </div>
            </div>

            {/* --- 右侧区域 --- */}
            {/* min-w-fit，保护右侧按钮不被挤压 */}
            <div className="flex items-center justify-self-end min-w-fit z-20">
                <button className="p-1.5 hover:bg-[#2A2B32] rounded-md transition-colors text-gray-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21 3C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H21ZM15 5H4V19H15V5ZM20 5H17V19H20V5Z"></path>
                    </svg>
                </button>
            </div>
        </header>
    );
};
export default Header;