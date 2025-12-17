// app/FastComponent.tsx
// 注意：默认情况下，在 App 目录下的组件就是 Server Component，无需额外标记
// 如果你使用 .js 文件，Next.js 也会根据位置自动判断

export default async function FastComponent() {
    // 模拟一个“快速”的异步数据获取
    // 在真实场景中，这里应该是 fetch(...) 或读取数据库
    await new Promise((resolve) => setTimeout(resolve, 500));
  
    return (
      <div style={{ border: '2px solid green', margin: '10px 0', padding: '20px' }}>
        <h2>✅ 快速组件 (Fast Data)</h2>
        <p>这部分数据加载非常快！</p>
      </div>
    );
  }
  