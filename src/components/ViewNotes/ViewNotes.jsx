function ViewNotes () {
    return (
        <div className="flex w-[30%] h-screen px-4 flex-shrink-0">
            <div className="card-view-notes w-full h-full bg-sky-100 shadow-2xl shadow-sky-400 rounded-2xl p-6 flex flex-col">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-gray-500 font-normal">مشاهده یادداشت</p>
                        <h3 className="text-black font-bold text-2xl">test 1</h3>
                        <p className="text-gray-500 font-normal text-sm">دسته بندی <br /> : test | تاریخ : test</p>
                        <p className="text-gray-500 font-normal text-sm"></p>
                    </div>
                    <div className="flex gap-2">
                        <button className="w-[80px] h-[7vh] bg-sky-800 rounded-2xl flex items-center justify-center">
                            <p className="text-white font-medium text-sm">ذخیره</p>
                        </button>
                        <button className="w-[80px] h-[7vh] bg-red-200 rounded-2xl flex items-center justify-center">
                            <p className="text-red-500 font-medium text-sm">حذف</p>
                        </button>
                    </div>
                </div>

                <input className="w-full h-[8vh] bg-white rounded-2xl p-4 border-2 border-green-900 mt-6 text-green-900 font-medium shadow-2xl shadow-sky-500" type="text" />
                <textarea className="w-full flex-grow bg-white rounded-2xl border-2 border-green-900 mt-4 p-4 text-green-900 font-medium shadow-2xl shadow-sky-500" type="text" />
            </div>
        </div>
    )
}

export default ViewNotes;