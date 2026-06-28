"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { getResearchOppData } from "@/services/partnership";

interface OppItem {
    id: number;
    title: string;
    image: string;
}

interface ApiOppData {
    content: {
        id: number;
        title: string;
        sub_title: string;
    };
    items: OppItem[];
}

const ArrowRight = () => (
    <svg width="253" height="173" viewBox="0 0 253 173" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[120px] md:w-[180px] lg:w-[253px] h-auto">

        <defs>
            <linearGradient id="grad1" x1="78.7421" y1="-5.45762" x2="170.283" y2="200.626" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00E6FF"/>
                <stop offset="1" stopColor="#9C8BE9"/>
            </linearGradient>
        </defs>
    </svg>
);

const ArrowDownLeft = () => (
    <svg width="345" height="191" viewBox="0 0 345 191" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[150px] md:w-[250px] lg:w-[345px] h-auto">

        <defs>
            <linearGradient id="grad2" x1="261.619" y1="171.501" x2="88.3863" y2="-53.1424" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00E6FF"/>
                <stop offset="1" stopColor="#9C8BE9"/>
            </linearGradient>
        </defs>
    </svg>
);

const ResearchOpportunities = () => {
    const [data, setData] = useState<ApiOppData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await getResearchOppData();
                if (res?.status) {
                    setData(res.data);
                }
            } catch (error) {
                console.error("Error fetching research opportunities:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="py-20 bg-[#0A0C0F] flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#00D1FF] animate-spin" />
            </div>
        );
    }

    if (!data) return null;

    // Items map for easier access
    const i = data.items;

    return (
        <section className="relative bg-[#0A0C0F] py-40 px-6 overflow-hidden">
            <div className="container mx-auto ">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-32"
                >
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                        Research{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00D1FF] via-[#4AB8FF] to-[#8B8FF9]">
                            Opportunities
                        </span>
                    </h2>
                    <p className="text-[#6B7280] text-sm md:text-base font-medium max-w-2xl mx-auto uppercase tracking-widest">
                        {data.content.sub_title}
                    </p>
                </motion.div>

                {/* ── Journey Container ── */}
                <div className="relative container mx-auto min-h-[800px] md:min-h-[1000px] lg:min-h-[900px]">
                    
                    {/* Item 1: Top Left */}
                    <div className="absolute top-0 left-0 lg:left-[5%] flex flex-col items-center">
                        <OppCircle item={i[0]} delay={0} />
                        {/* Arrow 1 -> 2 */}
                        <div className="hidden lg:block absolute left-[240px] top-[40px] pointer-events-none scale-75 xl:scale-100">
                            <ArrowRight />
                        </div>
                    </div>

                    {/* Item 2: Top Center */}
                    <div className="absolute top-10 md:top-20 left-1/2 -translate-x-1/2 flex flex-col items-center">
                        <OppCircle item={i[1]} delay={0.2} />
                        {/* Arrow 2 -> 3 */}
                        <div className="hidden lg:block absolute left-[250px] top-[40px] pointer-events-none scale-75 xl:scale-100">
                            <ArrowRight />
                        </div>
                    </div>

                    {/* Item 3: Top Right */}
                    <div className="absolute top-40 md:top-60 right-0 lg:right-[5%] flex flex-col items-center">
                        <OppCircle item={i[2]} delay={0.4} />
                        {/* Big Arrow 3 -> 4 (AI Section) */}
                        <div className="hidden lg:block absolute right-0 top-[350px] pointer-events-none rotate-[300deg] scale-110">
                            <ArrowDownLeft />
                        </div>
                    </div>

                    {/* Item 4: Bottom Left (AI & Digital Health) */}
                    <div className="absolute top-[450px] md:top-[600px] lg:top-[550px] left-0 md:left-20 lg:left-[15%] flex flex-col items-center">
                        <OppCircle item={i[3]} delay={0.6} />
                        {/* Arrow 4 -> 5 */}
                        <div className="hidden lg:block absolute left-[280px] top-[140px] pointer-events-none rotate-[-340deg] scale-x-[-1] scale-90">
                            <ArrowRight />
                        </div>
                    </div>

                    {/* Item 5: Bottom Center/Right (CDC Wonder) */}
                    <div className="absolute top-[550px] md:top-[750px] lg:top-[750px] right-60 lg:right-[27%] flex flex-col items-center">
                        <OppCircle item={i[4]} delay={0.8} />
                    </div>

                </div>
            </div>
        </section>
    );
};

const OppCircle = ({ item, delay }: { item: OppItem; delay: number }) => (
    <div className="flex flex-col items-center group">
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay }}
            className="relative w-32 h-32 md:w-44 md:h-44 lg:w-56 lg:h-56 rounded-full overflow-hidden border-2 border-white/10 shadow-3xl shadow-black/80 ring-1 ring-white/5"
        >
            <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
        </motion.div>
        <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.3 }}
            className="mt-6 text-white text-center text-[10px] md:text-sm lg:text-base font-black max-w-[120px] md:max-w-[170px] lg:max-w-[210px] uppercase tracking-tighter leading-tight group-hover:text-[#00D1FF] transition-colors"
        >
            {item.title}
        </motion.p>
    </div>
);

export default ResearchOpportunities;
