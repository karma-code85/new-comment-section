export default function FormDiv({src, text, score,profile,time }){
    return(
        <div className="p-6 h-40 rounded-lg shadow-lg bg-white flex justify-center h-1/2 w-full gap-6 max-w-2xl">
           
            <div>
                <div className="bg-gray-100 p-2 flex flex-col rounded-lg text-purple-500 font-bold items-center ">
                    <p  className="text-gray-500">+</p>
                    <p>{score}</p>
                    <p className="text-gray-500">-</p>
                </div>

            </div>
            
            <div className="space-y-6 flex-1 ">
                <div className="flex justify-between items-center">
                    <div className="flex gap-4 items-center">
                        <img src={src} alt="profile" className="w-10 h-10 rounded-full" />
                        <p className="font-bold ">{profile}</p>
                        <p className="text-gray-500 text-sm">{time}</p>
                        
                    </div>
                    <div className="flex gap-5">
                        <button className="text-rose-500 flex items-center gap-2">
                        <img src="/images/icon-delete.svg" alt="icon" className="w-5 h-5" />
                        delete</button>
                    <button className="flex items-center gap-2 text-purple"
                     ><img src="/images/icon-reply.svg" alt="icon" className="w-5 h-5" />
                     reply</button>
                     
                </div >
                    </div>
                <p className="text-gray-600 leading-relaxed">{text}</p>
            </div>
        </div>
    )
}