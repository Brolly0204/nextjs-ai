// app/page.tsx
import { Suspense } from 'react';
import FastComponent from './FastComponent';
import SlowComponent from './SlowComponent';

export default function Page() {
    return (
        <div>

            {/* 2. 中速内容：包裹 Suspense，提供 fallback */}
            <Suspense fallback={<div>Loading feed...</div>}>
                <FastComponent /> {/* 假设这里 fetch 数据较快 */}
            </Suspense>

            {/* 3. 慢速内容：独立流式加载 */}
            <Suspense fallback={<div>Loading comments...</div>}>
                <SlowComponent /> {/* 假设这里数据库查询较慢 */}
            </Suspense>
        </div>
    );
}