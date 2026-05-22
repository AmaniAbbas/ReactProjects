import { useState, useEffect, useRef } from 'react'
import styles from "./select.module.css"

export type SelectOption = {
    label: string
    value: string | number
}

type SingleSelectProps = {
    multiple?: false
    value?: SelectOption
    onChange: (value: SelectOption | undefined) => void
}

type MultipleSelectProps = {
    multiple: true
    value: SelectOption[]
    onChange: (value: SelectOption[]) => void
}

type SelectProps = {
    options: SelectOption[]
} & (SingleSelectProps | MultipleSelectProps)

export function Select({ multiple, value, onChange, options }: SelectProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [highlightedIndex, setHighlightedIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    function clearOptions() {
        multiple ? onChange([]) : onChange(undefined)
    }

    function selectOption(option: SelectOption) {
        if (multiple) {
            if (value.includes(option)) {
                onChange(value.filter(o => o !== option))
            } else {
                onChange([...value, option])
            }
        } else {
            if (option !== value) onChange(option)
        }
    }

    function isOptionSelected(option: SelectOption) {
        return multiple ? value.includes(option) : option === value
    }

    useEffect(() => {
        if (isOpen) setHighlightedIndex(0)
    }, [isOpen])

    function handleKeydown(e: React.KeyboardEvent) {
        const target = e.target as Node
        if (!containerRef.current?.contains(target)) return

        switch (e.code) {
            case "Enter":
                e.preventDefault()
                if (!isOpen) {
                    setIsOpen(true)
                } else {
                    selectOption(options[highlightedIndex])
                    if (!multiple) setIsOpen(false)
                }
                break
            case "Space":
                e.preventDefault()
                if (!isOpen) {
                    setIsOpen(true)
                } else {
                    selectOption(options[highlightedIndex])
                }
                break
            case "ArrowUp":
            case "ArrowDown": {
                e.preventDefault()
                if (!isOpen) {
                    setIsOpen(true)
                    break
                }
                const delta = e.code === "ArrowDown" ? 1 : -1
                const newIndex = highlightedIndex + delta
                if (newIndex >= 0 && newIndex < options.length) {
                    setHighlightedIndex(newIndex)
                }
                break
            }
            case "Escape":
                e.preventDefault()
                setIsOpen(false)
                break
        }
    }

    function handleBlur(e: React.FocusEvent) {
        const next = e.relatedTarget as Node | null
        if (next && containerRef.current?.contains(next)) return
        setIsOpen(false)
    }


    return (
        <div
            ref={containerRef}
            onBlur={handleBlur}
            onKeyDown={handleKeydown}
            onClick={() => setIsOpen(prev => !prev)}
            tabIndex={0}
            className={styles.container}
        >
            <span className={styles.value}>
                {multiple
                    ? value.map(v => (
                        <button
                            type="button"
                            tabIndex={-1}
                            key={v.value}
                            onClick={e => {
                                e.stopPropagation()
                                selectOption(v)
                            }}
                            className={styles["option-badge"]}
                        >
                            {v.label}
                            <span className={styles["remove-btn"]}>&times;</span>
                        </button>
                    ))
                    : value?.label}
            </span>
            <button
                type="button"
                tabIndex={-1}
                onClick={e => {
                    e.stopPropagation()
                    clearOptions()
                }}
                className={styles["clear-btn"]}
            >
                &times;
            </button>
            <div className={styles.divider}></div>
            <div className={styles.caret}></div>
            <ul className={`${styles.options} ${isOpen ? styles.show : ""}`}>
                {options.map((option, index) => (
                    <li
                        onClick={e => {
                            e.stopPropagation()
                            selectOption(option)
                            setIsOpen(false)
                        }}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        key={option.value}
                        className={`${styles.option} ${isOptionSelected(option) ? styles.selected : ""}
                            ${index === highlightedIndex ? styles.highlighted : ""}`}
                    >
                        {option.label}
                    </li>
                ))}
            </ul>
        </div>
    )
}