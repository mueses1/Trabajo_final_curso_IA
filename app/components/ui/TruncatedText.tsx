"use client";

import React from "react";

type TruncatedTextProps = {
    text: string;
    wordLimit?: number;
    className?: string;
};

const TruncatedText: React.FC<TruncatedTextProps> = ({ text, wordLimit = 30, className }) => {
    const [expanded, setExpanded] = React.useState(false);

    const words = React.useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
    const isLong = words.length > wordLimit;

    const displayText = !isLong || expanded
        ? text
        : words.slice(0, wordLimit).join(" ") + "...";

    return (
        <p className={className} onMouseLeave={() => setExpanded(false)}>
            {displayText}

            {isLong && !expanded && (
                <span
                    className="ml-1 text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
                    onMouseEnter={() => setExpanded(true)}
                >
                    Leer más
                </span>
            )}
        </p>
    );
};

export default TruncatedText;
