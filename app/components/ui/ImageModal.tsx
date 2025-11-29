"use client";

import React from "react";
import Image from "next/image";

type ImageModalProps = {
    selected: { src: string; alt: string } | null;
    onClose: () => void;
};

const ImageModal: React.FC<ImageModalProps> = ({ selected, onClose }) => {
    if (!selected) return null;

    return (
        <div
            className="fixed inset-0 z-[999] bg-black/70 flex items-center justify-center p-4 cursor-pointer"
            onClick={onClose}
        >
            <div className="max-w-4xl w-full">
                <Image
                    src={selected.src}
                    alt={selected.alt}
                    width={1200}
                    height={800}
                    className="rounded-xl w-full h-auto object-contain shadow-2xl"
                />
            </div>
        </div>
    );
};

export default ImageModal;
