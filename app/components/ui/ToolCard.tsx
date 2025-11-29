"use client";

import React from "react";
import Image from "next/image";
import TruncatedText from "./TruncatedText";

type ToolCardProps = {
    title: string;
    logo: string;
    description: string;
    image: string;
    link: string;
    onImageClick: (img: { src: string; alt: string }) => void;
};

const ToolCard: React.FC<ToolCardProps> = ({
    title,
    logo,
    description,
    image,
    link,
    onImageClick
}) => {
    return (
        <article className="bg-slate-900/70 border border-slate-700 rounded-2xl p-5 flex flex-col transition-transform duration-200 hover:scale-[1.01]">
            <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold text-slate-50">{title}</h3>
                    <Image src={logo} alt={`Logo de ${title}`} width={32} height={32} className="w-8 h-8" />
                </div>

                <TruncatedText text={description} className="text-sm text-slate-300 min-h-[120px]" />

                <div className="bg-slate-950/60 border border-slate-700 rounded-xl overflow-hidden">
                    <Image
                        src={image}
                        alt={`Interfaz de ${title}`}
                        width={600}
                        height={350}
                        className="w-full h-auto object-cover cursor-pointer"
                        onClick={() => onImageClick({ src: image, alt: title })}
                    />
                </div>
            </div>

            <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-full border border-cyan-400/70 bg-cyan-500/20 px-4 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/30 transition-colors"
            >
                Probar {title}
            </a>
        </article>
    );
};

export default ToolCard;
