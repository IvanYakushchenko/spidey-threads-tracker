import React from "react";
import { motion } from "framer-motion";
import spiderSprite from "../assets/images/SpiderMan_web.png";

export default function InteractiveHangingSpider() {
    return (
        /* Anchor slightly above top boundary (-top-2) so the origin point stays hidden behind header */
        <div className="absolute -top-4 left-1/12 -translate-x-1/5 pointer-events-none z-30">
            {/* Drop down and climb up */}
            <motion.div
                initial={{ y: "-100%" }}
                animate={{ y: ["-100%", "0%", "0%", "-100%"] }}
                transition={{
                    duration: 10,
                    times: [0, 0.4, 0.7, 1],
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: "easeInOut",
                }}
                className="flex flex-col items-center origin-top"
            >
                {/* Pendulum swing */}
                <motion.div
                    animate={{ rotate: [-3, 3, -3] }}
                    transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="flex flex-col items-center origin-top"
                >
                    {/* Spider & Web Container (Handles scaleX Flip) */}
                    <motion.div
                        animate={{ scaleX: [1, 1, -1, -1, 1] }}
                        transition={{
                            duration: 4,
                            times: [0, 0.45, 0.5, 0.95, 1],
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="relative flex flex-col items-center"
                        style={{ willChange: "transform" }}
                    >
                        {/* Web Container: Clips top overflow so the thread starts cleanly at the line */}
                        <div className="w-full h-40 overflow-hidden flex justify-center">
                            <div className="w-[2px] h-full bg-white/90 translate-x-[3px]" />
                        </div>

                        {/* Sprite Box */}
                        <div className="w-[74px] h-[108px] overflow-hidden -mt-1 flex items-center justify-center">
                            <div
                                style={{
                                    width: "74px",
                                    height: "125px",
                                    backgroundImage: `url(${spiderSprite})`,
                                    backgroundRepeat: "no-repeat",
                                    backgroundPosition: "0px 0px",
                                    imageRendering: "pixelated",
                                }}
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </div>
    );
}