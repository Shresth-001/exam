import { questionSet } from "@/app/api/streamApi/question";
import { StreamSend } from "@/app/api/streamApi/streamApi";
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useState } from "react";

interface props{
    stream:string;
    set:string;
}
export const useStream=()=>{
    const [redirectToInstruction,setRedirectToInstruction]= useState<boolean>(false);
    const queryClient=useQueryClient();
    const sendStream=useMutation({
        mutationFn:async(data:props)=>{
            const token=localStorage.getItem('token');
            if(!token){
                throw new Error('token is not found');
            }
            return await StreamSend({...data,token});
            // console.log(response);
        },
        onSuccess:(datafromMutation)=>{
            console.log("success reached onSucess");
            // queryClient.invalidateQueries(['stream']);
            queryClient.setQueryData(['questions'],{questionSet:datafromMutation.data.questionSet});
            console.log(datafromMutation);
            setRedirectToInstruction(true);
        },
        onError:(error)=>{
            console.log(error);
        },
    })
    return {sendStream,redirectToInstruction}
}