import ProgressBar from "../components/ProgressBar";

function Home() {
    return(
        <div className="h-full flex flex-col">
            <div className="flex justify-between">
                <div className="flex font-bold gap-6 text-xl">
                    <p className="text-[#6B4E06]">2026 : 12 : 18 </p>
                    <p className="text-[#BF8D0F]">Friday</p>
                </div>
                <p className="italic text-[#63501E]">"Lost time is never found again." - Benjamin Franklin</p>
            </div>
            <div className="flex gap-1">
                <ProgressBar percentage={50}/>
            </div>
            <div className="flex justify-between mb-1">
                <div className="flex gap-2  text-[#5D4200]">
                    <p className="font-bold">Now Ongoing &gt;&gt;&gt;</p>
                    <p className="italic">Revising Advanced Java</p>
                </div>
                <div className="flex gap-2  text-[#5D4200]">
                    <p className="font-bold">Upcoming &gt;&gt;&gt;</p>
                    <p className="italic">Revising OOP</p>
                </div>
                
            </div>
            <div className="bg-[#977f48] h-1/2 rounded-md px-5 pt-3 flex flex-col justify-between">
                <div>
                    <div className="flex gap-3">
                        <p className="underline font-bold text-white text-2xl">Revising Advanced Java</p>
                        <div className="px-5 py-1 bg-amber-950 rounded-sm">
                            <p className="text-green-400">78% have been done.</p>
                        </div>
                    </div>
                    <p className="italic text-lg text-white py-2">topics to cover ,</p>
                    <div className="pl-20 grid grid-rows-5 grid-flow-col auto-cols-[20%]">
                        <div className="flex gap-3 items-center py-1">
                            <div className="size-4 rounded-xs cursor-pointer bg-green-400 shrink-0"></div>
                            <p className="font-medium text-sm text-white line-through truncate" title="Exception Handling Handling Handling">Exception Handling Handling Handling HandlingHandling </p>
                        </div>
                        
                    </div>
                </div>
                <div className="pb-2 flex gap-2">
                    <p className="text-white">Are you going to explore more topics on this lesson now ? if yes</p>
                    <p className="text-blue-900 underline cursor-pointer font-medium">click here</p>
                    <p className="text-white">click here to add the topic.</p>
                </div>
            </div>
            <div className="flex-1 flex flex-col my-4 gap-3">
                <p className="text-[#5D4200] font-bold">Today Tasks</p>
                <div className="flex w-full h-30 gap-2 overflow-x-scroll scrollbar-none snap-x snap-mandatory">
                    <div className="rounded bg-[#B3A47F] w-[calc((100%-24px)/4)] px-2 py-1 flex gap-2 flex-col shrink-0 snap-start">
                        <p className="font-bold text-white text-lg">Revising Advanced Java</p>
                        <div className="flex text-sm gap-2">
                            <p className="italic">from</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>20:30 PM</p></div>
                            <p className="italic">to</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>21:30 PM</p></div>
                        </div>
                        <div className="flex-1 flex items-end">
                            <div className="flex gap-2 justify-between w-full">
                                <div className="flex gap-3 items-end">
                                    <p className="">tasks &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">12</p>
                                </div>
                                <div className="flex gap-3 items-end">
                                    <p className="">completed &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">07</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded bg-[#B3A47F] w-[calc((100%-24px)/4)] px-2 py-1 flex gap-2 flex-col shrink-0 snap-start">
                        <p className="font-bold text-white text-lg">Revising Advanced Java</p>
                        <div className="flex text-sm gap-2">
                            <p className="italic">from</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>20:30 PM</p></div>
                            <p className="italic">to</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>21:30 PM</p></div>
                        </div>
                        <div className="flex-1 flex items-end">
                            <div className="flex gap-2 justify-between w-full">
                                <div className="flex gap-3 items-end">
                                    <p className="">tasks &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">12</p>
                                </div>
                                <div className="flex gap-3 items-end">
                                    <p className="">completed &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">07</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded bg-[#B3A47F] w-[calc((100%-24px)/4)] px-2 py-1 flex gap-2 flex-col shrink-0 snap-start">
                        <p className="font-bold text-white text-lg">Revising Advanced Java</p>
                        <div className="flex text-sm gap-2">
                            <p className="italic">from</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>20:30 PM</p></div>
                            <p className="italic">to</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>21:30 PM</p></div>
                        </div>
                        <div className="flex-1 flex items-end">
                            <div className="flex gap-2 justify-between w-full">
                                <div className="flex gap-3 items-end">
                                    <p className="">tasks &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">12</p>
                                </div>
                                <div className="flex gap-3 items-end">
                                    <p className="">completed &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">07</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded bg-[#B3A47F] w-[calc((100%-24px)/4)] px-2 py-1 flex gap-2 flex-col shrink-0 snap-start">
                        <p className="font-bold text-white text-lg">Revising Advanced Java</p>
                        <div className="flex text-sm gap-2">
                            <p className="italic">from</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>20:30 PM</p></div>
                            <p className="italic">to</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>21:30 PM</p></div>
                        </div>
                        <div className="flex-1 flex items-end">
                            <div className="flex gap-2 justify-between w-full">
                                <div className="flex gap-3 items-end">
                                    <p className="">tasks &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">12</p>
                                </div>
                                <div className="flex gap-3 items-end">
                                    <p className="">completed &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">07</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded bg-[#B3A47F] w-[calc((100%-24px)/4)] px-2 py-1 flex gap-2 flex-col shrink-0 snap-start">
                        <p className="font-bold text-white text-lg">Revising Advanced Java</p>
                        <div className="flex text-sm gap-2">
                            <p className="italic">from</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>20:30 PM</p></div>
                            <p className="italic">to</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>21:30 PM</p></div>
                        </div>
                        <div className="flex-1 flex items-end">
                            <div className="flex gap-2 justify-between w-full">
                                <div className="flex gap-3 items-end">
                                    <p className="">tasks &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">12</p>
                                </div>
                                <div className="flex gap-3 items-end">
                                    <p className="">completed &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">07</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded bg-[#B3A47F] w-[calc((100%-24px)/4)] px-2 py-1 flex gap-2 flex-col shrink-0 snap-start">
                        <p className="font-bold text-white text-lg">Revising Advanced Java</p>
                        <div className="flex text-sm gap-2">
                            <p className="italic">from</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>20:30 PM</p></div>
                            <p className="italic">to</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>21:30 PM</p></div>
                        </div>
                        <div className="flex-1 flex items-end">
                            <div className="flex gap-2 justify-between w-full">
                                <div className="flex gap-3 items-end">
                                    <p className="">tasks &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">12</p>
                                </div>
                                <div className="flex gap-3 items-end">
                                    <p className="">completed &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">07</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded bg-[#B3A47F] w-[calc((100%-24px)/4)] px-2 py-1 flex gap-2 flex-col shrink-0 snap-start">
                        <p className="font-bold text-white text-lg">Revising Advanced Java</p>
                        <div className="flex text-sm gap-2">
                            <p className="italic">from</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>20:30 PM</p></div>
                            <p className="italic">to</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>21:30 PM</p></div>
                        </div>
                        <div className="flex-1 flex items-end">
                            <div className="flex gap-2 justify-between w-full">
                                <div className="flex gap-3 items-end">
                                    <p className="">tasks &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">12</p>
                                </div>
                                <div className="flex gap-3 items-end">
                                    <p className="">completed &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">07</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded bg-[#B3A47F] w-[calc((100%-24px)/4)] px-2 py-1 flex gap-2 flex-col shrink-0 snap-start">
                        <p className="font-bold text-white text-lg">Revising Advanced Java</p>
                        <div className="flex text-sm gap-2">
                            <p className="italic">from</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>20:30 PM</p></div>
                            <p className="italic">to</p>
                            <div className="bg-green-100 px-2 rounded-[2px]"><p>21:30 PM</p></div>
                        </div>
                        <div className="flex-1 flex items-end">
                            <div className="flex gap-2 justify-between w-full">
                                <div className="flex gap-3 items-end">
                                    <p className="">tasks &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">12</p>
                                </div>
                                <div className="flex gap-3 items-end">
                                    <p className="">completed &gt;&gt;&gt; </p>
                                    <p className="text-lg font-bold">07</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home;