function NoteBook () {
    return (
        <div className="flex flex-col w-[50%] h-screen px-4 gap-8 flex-shrink-0">
            <div className="card-note-book w-full h-[16vh] bg-sky-100 shadow-lg shadow-sky-400 rounded-3xl p-6 flex justify-between items-center">
                <div>
                    <p className="text-black font-bold text-2xl">دفترچه یادداشت</p>
                    <p className="text-gray-500 font-normal">مدیریت یادداشت ها</p>
                </div>
                <input className="w-[30%] h-[8vh] bg-white rounded-2xl p-4 text-green-900 font-medium border-2 border-green-900 shadow-2xl shadow-sky-500" type="text" placeholder="جستجو..."/>
            </div>

            <div className="card-notes w-full flex-grow bg-sky-100 rounded-2xl shadow-2xl shadow-sky-400 p-6 overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <p className="text-black font-medium text-xl">یادداشت ها</p>
                    <button className="w-[120px] h-[7vh] rounded-2xl bg-sky-800 flex items-center justify-center">
                        <span className="text-white font-medium">+ جدید</span>
                    </button>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="card-idea w-full min-h-[21vh] rounded-2xl shadow-lg shadow-sky-400 p-5 bg-sky-200 relative">
                        <div className="w-[15%] h-[5vh] bg-gray-400 rounded-2xl flex items-center justify-center">
                            <p className="text-black text-sm ml-2">ایده</p>
                        </div>
                        <p className="text-black font-medium mt-4">ایده پروژه</p>
                        <p className="text-gray-500 font-normal">React و Tailwind ساخت اپلیکیشن مدیریت یادداشت با</p>
                        <p className="text-gray-500 font-normal mt-2 text-sm">1403/09/12</p>
                        <span className="absolute right-5 top-5">📌</span>
                    </div>

                    <div className="card-edacation w-full min-h-[21vh] rounded-2xl shadow-lg shadow-sky-400 p-5 bg-sky-200 relative">
                        <div className="w-[16%] h-[5vh] bg-gray-400 rounded-2xl flex items-center justify-center">
                            <p className="text-black text-sm ml-2">آموزش</p>
                        </div>
                        <p className="text-black font-medium mt-4">مطالب کلاس</p>
                        <p className="text-gray-500 font-normal">React در State و Props آموزش</p>
                        <p className="text-gray-500 font-normal mt-2 text-sm">1403/09/10</p>
                    </div>

                    <div className="card-work w-full min-h-[21vh] rounded-2xl shadow-lg shadow-sky-400 p-5 bg-sky-200 relative">
                        <div className="w-[12%] h-[5vh] bg-gray-400 rounded-2xl flex items-center justify-center">
                            <p className="text-black text-sm ml-2">کار</p>
                        </div>
                        <p className="text-black font-medium mt-4">لیست کارها</p>
                        <p className="text-gray-500 font-normal">آماده سازی تمرین برای دانشجوها</p>
                        <p className="text-gray-500 font-normal mt-2 text-sm">1403/09/09</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NoteBook;