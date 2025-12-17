// SlowComponent.tsx (服务端组件)
export default async function SlowComponent() {
    // 这里的 await 不会阻塞整个页面，只会阻塞它所在的 Suspense 边界
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return <div style={{ border: '2px solid pink', margin: '10px 0', padding: '20px' }}>慢组件</div>;
  }