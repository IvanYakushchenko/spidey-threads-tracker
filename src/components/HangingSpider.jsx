import React from "react";
import { motion } from "framer-motion";
import spiderSprite from "../assets/images/SpiderMan_web.png";

export default function InteractiveHangingSpider() {
    return (
        <div className="absolute top-full left-1/12 -translate-x-1/5 pointer-events-none z-30">
            <motion.div
                initial={{ y: "-100%" }}
                animate={{ y: ["-100%", "0%", "0%", "-100%"] }}
                transition={{
                    duration: 6,
                    times: [0, 0.35, 0.75, 1],
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center origin-top"
            >
                <motion.div
                    animate={{ rotate: [-3, 3, -3] }}
                    transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="flex flex-col items-center origin-top"
                >
                    <div className="w-[2px] h-20 bg-white/90"></div>

                    <div className="w-[74px] h-[108px] overflow-hidden -mt-1 flex items-center justify-center">
                        <motion.div
                            animate={{ scaleX: [1, 1, -1, -1, 1] }}
                            transition={{
                                duration: 4,
                                times: [0, 0.45, 0.5, 0.95, 1],
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            style={{
                                width: "74px",
                                height: "120px",
                                backgroundImage: `url(${spiderSprite})`,
                                backgroundRepeat: "no-repeat",
                                backgroundPosition: "0px 0px",
                                imageRendering: "pixelated",
                                willChange: "transform",
                            }}
                        />
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}