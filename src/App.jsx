// src/App.jsx
import Header from './components/Header'; // 引入组件

function App() {
  return (
    // 使用 Tailwind：h-screen(全屏高度) flex flex-col(垂直布局) bg-dark(深色背景)
    <div className="h-screen w-screen flex flex-col bg-[#343541] text-white">

      {/*使用组件 */}
      <Header />

      <main className="flex-1 flex items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-500">这里是聊天区域 (Main)</h1>
      </main>

    </div>
  )
}
export default App