import { useCallback, useEffect, useRef, useState } from "react";

interface UseDragScrollOptions {
    /** 是否启用，默认 true */
    enabled?: boolean;
    /** 拖拽超过该像素才算作"拖动"，用于区分点击，默认 3 */
    threshold?: number;
    /** 是否启用松手后的惯性滚动，默认 true */
    inertia?: boolean;
    /** 惯性衰减系数 (0~1)，越小停得越快，默认 0.95 */
    friction?: number;
    /** 这些选择器匹配的元素上按下时不触发拖拽（如输入框、按钮） */
    ignoreSelector?: string;
}

export function useDragScroll<T extends HTMLElement = HTMLDivElement>(
    options: UseDragScrollOptions = {}
) {
    const {
        enabled = true,
        threshold = 5,
        inertia = true,
        friction = 0.95,
        ignoreSelector = "input, textarea, select, button, a, [contenteditable='true'], [data-no-drag]",
    } = options;

    const ref = useRef<T | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    // 拖拽过程中的可变状态，放 ref 里避免重复渲染
    const state = useRef({
        pointerDown: false,
        moved: false,
        startX: 0,
        startY: 0,
        scrollLeft: 0,
        scrollTop: 0,
        lastX: 0,
        lastY: 0,
        lastTime: 0,
        vx: 0,
        vy: 0,
        rafId: 0,
        pointerId: -1,
        direction: 0
    });

    const stopInertia = useCallback(() => {
        cancelAnimationFrame(state.current.rafId);
    }, []);

    const startInertia = useCallback(() => {
        const el = ref.current;
        if (!el) return;
        const s = state.current;

        const step = () => {
            s.vx *= friction;
            s.vy *= friction;

            if (Math.abs(s.vx) < 0.1 && Math.abs(s.vy) < 0.1) return;
            
            if (s.direction === 1) {
                el.scrollLeft -= s.vx;
            } else {
                el.scrollTop -= s.vy;
            }
            s.rafId = requestAnimationFrame(step);
        };
        s.rafId = requestAnimationFrame(step);
    }, [friction]);

    useEffect(() => {
        const el = ref.current;
        if (!el || !enabled) return;
        const s = state.current;

        const onPointerDown = (e: PointerEvent) => {
            // 仅响应鼠标左键（触屏本身就能原生滚动，不需要处理）
            if (e.pointerType !== "mouse" || e.button !== 0) return;
            if ((e.target as HTMLElement).closest(ignoreSelector)) return;

            stopInertia();
            s.pointerDown = true;
            s.moved = false;
            s.startX = e.clientX;
            s.startY = e.clientY;
            s.scrollLeft = el.scrollLeft;
            s.scrollTop = el.scrollTop;
            s.lastX = e.clientX;
            s.lastY = e.clientY;
            s.lastTime = performance.now();
            s.vx = 0;
            s.vy = 0;
            s.pointerId = e.pointerId;
        };

        const onPointerMove = (e: PointerEvent) => {
            if (!s.pointerDown || e.pointerId !== s.pointerId) return;

            const dx = e.clientX - s.startX;
            const dy = e.clientY - s.startY;

            if (!s.moved) {
                if (Math.hypot(dx, dy) < threshold) return;
                s.moved = true;
                s.direction = Math.abs(dx) > Math.abs(dy) ? 1 : -1;
                setIsDragging(true);
                // 超过阈值后才捕获指针，避免影响普通点击
                el.setPointerCapture(e.pointerId);
            }

            if (s.direction === 1) {
                el.scrollLeft = s.scrollLeft - dx;
            } else {
                el.scrollTop = s.scrollTop - dy;
            }

            // 计算瞬时速度用于惯性
            const now = performance.now();
            const dt = now - s.lastTime || 16;
            s.vx = ((e.clientX - s.lastX) / dt) * 16;
            s.vy = ((e.clientY - s.lastY) / dt) * 16;
            s.lastX = e.clientX;
            s.lastY = e.clientY;
            s.lastTime = now;
        };

        const endDrag = (e: PointerEvent) => {
            if (!s.pointerDown || e.pointerId !== s.pointerId) return;
            s.pointerDown = false;

            if (s.moved) {
                if (el.hasPointerCapture(e.pointerId)) {
                    el.releasePointerCapture(e.pointerId);
                }
                setIsDragging(false);

                // 松手前停顿过久则不触发惯性
                if (inertia && performance.now() - s.lastTime < 80) {
                    startInertia();
                }
            }
        };

        // 拖动后阻止随之触发的 click（例如拖动结束时误点到链接/卡片）
        const onClickCapture = (e: MouseEvent) => {
            if (s.moved) {
                e.stopPropagation();
                e.preventDefault();
                s.moved = false;
            }
        };

        // 阻止拖拽时浏览器原生的图片/文本拖拽
        const onDragStart = (e: DragEvent) => e.preventDefault();

        el.addEventListener("pointerdown", onPointerDown);
        el.addEventListener("pointermove", onPointerMove);
        el.addEventListener("pointerup", endDrag);
        el.addEventListener("pointercancel", endDrag);
        el.addEventListener("click", onClickCapture, true);
        el.addEventListener("dragstart", onDragStart);

        return () => {
            stopInertia();
            el.removeEventListener("pointerdown", onPointerDown);
            el.removeEventListener("pointermove", onPointerMove);
            el.removeEventListener("pointerup", endDrag);
            el.removeEventListener("pointercancel", endDrag);
            el.removeEventListener("click", onClickCapture, true);
            el.removeEventListener("dragstart", onDragStart);
        };
    }, [enabled, threshold, inertia, ignoreSelector, startInertia, stopInertia]);

    return { ref, isDragging };
}