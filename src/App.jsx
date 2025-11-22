import FormDiv from "./component/Form"
import Send from "./component/Send"

export default function App(){
    return(
        <>
        <div className=" bg-gray-200 flex justify-center items-center flex-col gap-4 ">
            <FormDiv score={12}
            src="/images/Screenshot 2025-10-24 083402.png"
            profile="Marwan Mohamed"
            text="lerome how to you your onw think to achive your craetivety to be big programmer that help all musilm to be proud of what u achialkf ajkfl af;ljaf afj"
            time="2 hours age"
            />
             <FormDiv score={12}
            src="/images/Screenshot 2025-10-24 083402.png"
            profile="Marwan Mohamed"
            text="lerome how to you your onw think to achive your craetivety to be big programmer that help all musilm to be proud of what u achialkf ajkfl af;ljaf afj"
            time="2 hours age"
            />
             <FormDiv score={12}
            src="/images/Screenshot 2025-10-24 083402.png"
            profile="Marwan Mohamed"
            text="lerome how to you your onw think to achive your craetivety to be big programmer that help all musilm to be proud of what u achialkf ajkfl af;ljaf afj"
            time="2 hours age"
            />
            
        <Send 
        src="/images/Screenshot 2025-10-24 083402.png"
        text=""
        />
        </div>
        </>
        
    )
}