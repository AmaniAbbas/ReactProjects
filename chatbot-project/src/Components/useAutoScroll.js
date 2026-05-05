import { useRef, useEffect } from 'react';

/**
 * Scrolls the container to the bottom when `chatMessages` changes.
 * Pass the messages array itself — not `[chatMessages]` — so React can
 * compare the previous and next array by reference and only re-run when
 * the list actually updates.
 */
function useAutoScroll(chatMessages) {
    const containerRef = useRef(null);

    useEffect(() => {
        const containerElem = containerRef.current;
        if (containerElem) {
            containerElem.scrollTop = containerElem.scrollHeight;
        }
    }, [chatMessages]);

    return containerRef;
}

export default useAutoScroll;