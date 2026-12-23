function NavBar() {
    return (
        <div className="h-1/11 border-b border-[#c4b284] flex items-center w-full justify-between shrink-0">
            <div className="flex flex-row items-center gap-3">
                <i class="fa-solid fa-bars-staggered text-[#5D4200] text-xl cursor-pointer"></i>
                <p className="font-bold text-2xl pb-1 text-[#5D4200] cursor-pointer">My Todo</p>
            </div>
            <div className="flex items-center gap-2">
                <p className="text-[#5D4200] font-medium">Senthuran</p>
                <div className="w-12 h-12 bg-green-400 rounded-full overflow-hidden">
                    <img src="src\assets\profile.jpeg" alt="" />
                </div>
            </div>
            
        </div>
    )
}

export default NavBar;