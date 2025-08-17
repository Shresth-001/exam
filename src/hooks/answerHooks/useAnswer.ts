import { sendAnswerApi } from "@/app/api/answerApi/answerApi"
import { useMutation } from "@tanstack/react-query"

export const useAnswer=()=>{
    const sendAnswer=useMutation({
        mutationFn:async(answers:Record<number,string>)=>{
            const response=sendAnswerApi(answers)
            return response
        },
        onSuccess:(dataFromMutation)=>{
            console.log(dataFromMutation);
            localStorage.removeItem('examAnswer');
            localStorage.removeItem('token');
        },
        onError:(error)=>{
            console.log(error)
        },
    })
    return sendAnswer
}